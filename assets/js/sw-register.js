// Service Worker Registration
(function () {
    'use strict'

    // 检查浏览器支持
    if (!('serviceWorker' in navigator)) {
        console.log('[SW] Service Worker not supported')
        return
    }

    // 页面加载完成后注册
    window.addEventListener('load', () => {
        registerServiceWorker()
    })

    async function registerServiceWorker() {
        try {
            const registration = await navigator.serviceWorker.register('/sw.js', {
                scope: '/'
            })

            console.log('[SW] Registration successful:', registration.scope)

            // 监听更新
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing
                console.log('[SW] New version found')

                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        // 有新版本可用
                        showUpdateNotification()
                    }
                })
            })

            // 定期检查更新
            setInterval(() => {
                registration.update()
            }, 60 * 60 * 1000) // 每小时检查一次

        } catch (error) {
            console.error('[SW] Registration failed:', error)
        }
    }

    function showUpdateNotification() {
        // 创建更新提示
        const notification = document.createElement('div')
        notification.className = 'sw-update-notification'
        notification.innerHTML = `
      <div class="sw-update-content">
        <p>网站有新版本可用</p>
        <button onclick="window.location.reload()">立即更新</button>
        <button onclick="this.parentElement.parentElement.remove()">稍后</button>
      </div>
    `
        document.body.appendChild(notification)

        // 添加样式
        if (!document.getElementById('sw-update-styles')) {
            const style = document.createElement('style')
            style.id = 'sw-update-styles'
            style.textContent = `
        .sw-update-notification {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 20px;
          box-shadow: var(--shadow-lg);
          z-index: 10000;
          animation: slideIn 0.3s ease;
        }
        
        .sw-update-content p {
          margin: 0 0 12px 0;
          font-weight: 600;
        }
        
        .sw-update-content button {
          margin-right: 8px;
          padding: 8px 16px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s;
        }
        
        .sw-update-content button:first-of-type {
          background: var(--primary-gradient);
          color: white;
        }
        
        .sw-update-content button:last-of-type {
          background: var(--bg-card);
          color: var(--text-primary);
        }
        
        @keyframes slideIn {
          from {
            transform: translateX(400px);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `
            document.head.appendChild(style)
        }
    }

    // 监听控制器变化
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        console.log('[SW] Controller changed, reloading...')
        window.location.reload()
    })

})()
