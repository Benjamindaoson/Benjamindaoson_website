// Error Handler System
class ErrorHandler {
    constructor() {
        this.errors = [];
        this.maxErrors = 50;
        this.setupGlobalHandlers();
    }

    setupGlobalHandlers() {
        // Catch runtime errors
        window.addEventListener('error', (e) => {
            this.logError({
                type: 'runtime',
                message: e.message,
                filename: e.filename,
                lineno: e.lineno,
                colno: e.colno,
                stack: e.error?.stack,
                timestamp: new Date().toISOString()
            });
        });

        // Catch unhandled promise rejections
        window.addEventListener('unhandledrejection', (e) => {
            this.logError({
                type: 'promise',
                message: e.reason?.message || e.reason,
                stack: e.reason?.stack,
                timestamp: new Date().toISOString()
            });
        });

        // Catch resource loading errors
        window.addEventListener('error', (e) => {
            if (e.target !== window) {
                this.logError({
                    type: 'resource',
                    message: `Failed to load: ${e.target.src || e.target.href}`,
                    element: e.target.tagName,
                    timestamp: new Date().toISOString()
                });
            }
        }, true);
    }

    logError(error) {
        // Add to local storage for debugging
        this.errors.push(error);
        if (this.errors.length > this.maxErrors) {
            this.errors.shift();
        }

        console.error('[Error Handler]', error);

        // Send to analytics if available
        if (window.plausible) {
            window.plausible('Error', {
                props: {
                    type: error.type,
                    message: error.message?.substring(0, 100)
                }
            });
        }

        // Store in localStorage for debugging
        try {
            localStorage.setItem('app_errors', JSON.stringify(this.errors));
        } catch (e) {
            // Ignore localStorage errors
        }
    }

    /**
     * Safe execution wrapper
     * @param {Function} fn - Function to execute
     * @param {Function} fallback - Fallback function if error occurs
     * @returns {*} Result of fn or fallback
     */
    safeExecute(fn, fallback) {
        try {
            return fn();
        } catch (e) {
            this.logError({
                type: 'caught',
                message: e.message,
                stack: e.stack,
                timestamp: new Date().toISOString()
            });
            return fallback?.();
        }
    }

    /**
     * Safe DOM element getter
     * @param {string} id - Element ID
     * @returns {HTMLElement|null}
     */
    safeGetElement(id) {
        const element = document.getElementById(id);
        if (!element) {
            this.logError({
                type: 'dom',
                message: `Element not found: ${id}`,
                timestamp: new Date().toISOString()
            });
        }
        return element;
    }

    /**
     * Get all logged errors
     * @returns {Array}
     */
    getErrors() {
        return this.errors;
    }

    /**
     * Clear all errors
     */
    clearErrors() {
        this.errors = [];
        try {
            localStorage.removeItem('app_errors');
        } catch (e) {
            // Ignore
        }
    }
}

// Initialize global error handler
window.errorHandler = new ErrorHandler();

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ErrorHandler;
}
