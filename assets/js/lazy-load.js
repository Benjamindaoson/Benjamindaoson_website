// Lazy Loading System
class LazyLoader {
    constructor(options = {}) {
        this.options = {
            rootMargin: options.rootMargin || '50px',
            threshold: options.threshold || 0.01,
            loadingClass: options.loadingClass || 'lazy-loading',
            loadedClass: options.loadedClass || 'lazy-loaded',
            errorClass: options.errorClass || 'lazy-error'
        };

        this.observer = null;
        this.init();
    }

    init() {
        // Check for browser support
        if (!('IntersectionObserver' in window)) {
            this.loadAllImages();
            return;
        }

        // Create intersection observer
        this.observer = new IntersectionObserver(
            this.handleIntersection.bind(this),
            {
                rootMargin: this.options.rootMargin,
                threshold: this.options.threshold
            }
        );

        // Observe all lazy images
        this.observeImages();

        // Re-observe on dynamic content
        this.setupMutationObserver();
    }

    observeImages() {
        const images = document.querySelectorAll('img[data-src], img[loading="lazy"]');
        images.forEach(img => {
            // Add loading class
            img.classList.add(this.options.loadingClass);

            // Observe the image
            this.observer.observe(img);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                this.loadImage(entry.target);
                this.observer.unobserve(entry.target);
            }
        });
    }

    loadImage(img) {
        const src = img.dataset.src || img.src;
        const srcset = img.dataset.srcset;

        // Create a new image to preload
        const tempImg = new Image();

        tempImg.onload = () => {
            // Set the actual source
            if (srcset) {
                img.srcset = srcset;
            }
            if (src) {
                img.src = src;
            }

            // Update classes
            img.classList.remove(this.options.loadingClass);
            img.classList.add(this.options.loadedClass);

            // Remove data attributes
            delete img.dataset.src;
            delete img.dataset.srcset;

            // Trigger custom event
            img.dispatchEvent(new CustomEvent('lazyloaded', {
                detail: { src }
            }));
        };

        tempImg.onerror = () => {
            img.classList.remove(this.options.loadingClass);
            img.classList.add(this.options.errorClass);

            // Log error
            if (window.errorHandler) {
                window.errorHandler.logError({
                    type: 'lazy-load',
                    message: `Failed to load image: ${src}`,
                    timestamp: new Date().toISOString()
                });
            }
        };

        // Start loading
        if (srcset) {
            tempImg.srcset = srcset;
        }
        tempImg.src = src;
    }

    loadAllImages() {
        // Fallback for browsers without IntersectionObserver
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
            if (img.dataset.src) {
                img.src = img.dataset.src;
                delete img.dataset.src;
            }
            if (img.dataset.srcset) {
                img.srcset = img.dataset.srcset;
                delete img.dataset.srcset;
            }
        });
    }

    setupMutationObserver() {
        // Watch for dynamically added images
        const mutationObserver = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeName === 'IMG' && node.dataset.src) {
                        this.observer.observe(node);
                    } else if (node.querySelectorAll) {
                        const images = node.querySelectorAll('img[data-src]');
                        images.forEach(img => this.observer.observe(img));
                    }
                });
            });
        });

        mutationObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
    }

    /**
     * Manually trigger loading for specific images
     * @param {string} selector - CSS selector
     */
    loadImages(selector) {
        const images = document.querySelectorAll(selector);
        images.forEach(img => {
            if (img.dataset.src) {
                this.loadImage(img);
            }
        });
    }
}

// Auto-initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.lazyLoader = new LazyLoader();
    });
} else {
    window.lazyLoader = new LazyLoader();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LazyLoader;
}
