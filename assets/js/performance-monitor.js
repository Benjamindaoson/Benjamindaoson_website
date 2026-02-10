// Web Vitals Performance Monitoring
(function () {
    'use strict'

    // 性能指标收集器
    class PerformanceMonitor {
        constructor() {
            this.metrics = {}
            this.init()
        }

        init() {
            // 等待页面加载完成
            if (document.readyState === 'complete') {
                this.collectMetrics()
            } else {
                window.addEventListener('load', () => this.collectMetrics())
            }
        }

        collectMetrics() {
            // 收集Navigation Timing
            this.collectNavigationTiming()

            // 收集Paint Timing
            this.collectPaintTiming()

            // 收集Resource Timing
            this.collectResourceTiming()

            // 监听CLS (Cumulative Layout Shift)
            this.observeCLS()

            // 监听FID (First Input Delay)
            this.observeFID()

            // 监听LCP (Largest Contentful Paint)
            this.observeLCP()

            // 5秒后发送数据
            setTimeout(() => this.sendMetrics(), 5000)
        }

        collectNavigationTiming() {
            const nav = performance.getEntriesByType('navigation')[0]
            if (!nav) return

            this.metrics.dns = Math.round(nav.domainLookupEnd - nav.domainLookupStart)
            this.metrics.tcp = Math.round(nav.connectEnd - nav.connectStart)
            this.metrics.ttfb = Math.round(nav.responseStart - nav.requestStart)
            this.metrics.download = Math.round(nav.responseEnd - nav.responseStart)
            this.metrics.domInteractive = Math.round(nav.domInteractive)
            this.metrics.domComplete = Math.round(nav.domComplete)
            this.metrics.loadComplete = Math.round(nav.loadEventEnd - nav.fetchStart)
        }

        collectPaintTiming() {
            const paintEntries = performance.getEntriesByType('paint')

            paintEntries.forEach(entry => {
                if (entry.name === 'first-paint') {
                    this.metrics.fp = Math.round(entry.startTime)
                }
                if (entry.name === 'first-contentful-paint') {
                    this.metrics.fcp = Math.round(entry.startTime)
                }
            })
        }

        collectResourceTiming() {
            const resources = performance.getEntriesByType('resource')

            const stats = {
                css: { count: 0, size: 0, time: 0 },
                js: { count: 0, size: 0, time: 0 },
                img: { count: 0, size: 0, time: 0 },
                font: { count: 0, size: 0, time: 0 }
            }

            resources.forEach(resource => {
                const type = this.getResourceType(resource.name)
                if (stats[type]) {
                    stats[type].count++
                    stats[type].size += resource.transferSize || 0
                    stats[type].time += resource.duration
                }
            })

            this.metrics.resources = stats
        }

        getResourceType(url) {
            if (url.match(/\.css/)) return 'css'
            if (url.match(/\.js/)) return 'js'
            if (url.match(/\.(jpg|jpeg|png|gif|webp|avif|svg)/)) return 'img'
            if (url.match(/\.(woff|woff2|ttf|otf)/)) return 'font'
            return 'other'
        }

        observeCLS() {
            let clsValue = 0
            let clsEntries = []

            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value
                        clsEntries.push(entry)
                    }
                }
            })

            observer.observe({ type: 'layout-shift', buffered: true })

            // 保存到metrics
            setTimeout(() => {
                this.metrics.cls = Math.round(clsValue * 1000) / 1000
            }, 4000)
        }

        observeFID() {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    this.metrics.fid = Math.round(entry.processingStart - entry.startTime)
                }
            })

            observer.observe({ type: 'first-input', buffered: true })
        }

        observeLCP() {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries()
                const lastEntry = entries[entries.length - 1]
                this.metrics.lcp = Math.round(lastEntry.renderTime || lastEntry.loadTime)
            })

            observer.observe({ type: 'largest-contentful-paint', buffered: true })
        }

        sendMetrics() {
            console.group('📊 Performance Metrics')
            console.log('TTFB:', this.metrics.ttfb, 'ms')
            console.log('FCP:', this.metrics.fcp, 'ms')
            console.log('LCP:', this.metrics.lcp, 'ms')
            console.log('FID:', this.metrics.fid, 'ms')
            console.log('CLS:', this.metrics.cls)
            console.log('Load Complete:', this.metrics.loadComplete, 'ms')
            console.groupEnd()

            // 发送到分析服务
            if (window.plausible) {
                window.plausible('Performance', {
                    props: {
                        ttfb: this.metrics.ttfb,
                        fcp: this.metrics.fcp,
                        lcp: this.metrics.lcp,
                        cls: this.metrics.cls
                    }
                })
            }

            // 存储到localStorage用于调试
            try {
                localStorage.setItem('performance_metrics', JSON.stringify({
                    timestamp: new Date().toISOString(),
                    url: window.location.href,
                    metrics: this.metrics
                }))
            } catch (e) {
                // Ignore localStorage errors
            }
        }

        // 获取性能评分
        getScore() {
            const scores = {
                lcp: this.scoreLCP(this.metrics.lcp),
                fid: this.scoreFID(this.metrics.fid),
                cls: this.scoreCLS(this.metrics.cls),
                fcp: this.scoreFCP(this.metrics.fcp),
                ttfb: this.scoreTTFB(this.metrics.ttfb)
            }

            const average = Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length

            return {
                overall: Math.round(average),
                details: scores
            }
        }

        scoreLCP(value) {
            if (value <= 2500) return 100
            if (value <= 4000) return 50
            return 0
        }

        scoreFID(value) {
            if (value <= 100) return 100
            if (value <= 300) return 50
            return 0
        }

        scoreCLS(value) {
            if (value <= 0.1) return 100
            if (value <= 0.25) return 50
            return 0
        }

        scoreFCP(value) {
            if (value <= 1800) return 100
            if (value <= 3000) return 50
            return 0
        }

        scoreTTFB(value) {
            if (value <= 800) return 100
            if (value <= 1800) return 50
            return 0
        }
    }

    // 初始化
    window.performanceMonitor = new PerformanceMonitor()

    // 暴露到控制台
    window.getPerformanceScore = () => {
        const score = window.performanceMonitor.getScore()
        console.log('Performance Score:', score.overall, '/100')
        console.table(score.details)
        return score
    }

})()
