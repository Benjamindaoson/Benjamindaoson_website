// ==================== 国际化 (i18n) 语言切换系统 ====================

class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'zh';
        this.translations = {};
        this.init();
    }

    async init() {
        // 加载翻译数据
        await this.loadTranslations();
        // 应用当前语言
        this.applyLanguage(this.currentLang);
        // 绑定切换按钮
        this.bindSwitcher();
    }

    async loadTranslations() {
        try {
            // 从 Jekyll 数据文件加载翻译
            // 注意: 这些数据会在构建时嵌入到页面中
            this.translations = {
                zh: window.i18nData?.zh || {},
                en: window.i18nData?.en || {}
            };
        } catch (error) {
            console.error('Failed to load translations:', error);
        }
    }

    applyLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);

        // 更新所有带有 data-i18n 属性的元素
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key, lang);
            if (translation) {
                element.textContent = translation;
            }
        });

        // 更新语言切换按钮状态
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // 更新 HTML lang 属性
        document.documentElement.lang = lang;
    }

    getTranslation(key, lang = this.currentLang) {
        const keys = key.split('.');
        let value = this.translations[lang];

        for (const k of keys) {
            if (value && typeof value === 'object') {
                value = value[k];
            } else {
                return key; // 返回 key 作为后备
            }
        }

        return value || key;
    }

    switchLanguage(lang) {
        if (lang !== this.currentLang) {
            this.applyLanguage(lang);

            // 添加切换动画
            document.body.style.opacity = '0.8';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 200);
        }
    }

    bindSwitcher() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const lang = btn.dataset.lang;
                this.switchLanguage(lang);
            });
        });
    }
}

// 在 DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    window.i18n = new I18n();
});
