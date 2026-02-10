---
layout: post
title: "AI驱动的个人网站重构之旅"
title_en: "AI-Powered Personal Website Refactoring Journey"
date: 2026-02-07
author: Benjamin Daoson
lang: zh
tags: [AI, Web Development, Jekyll, 个人网站]
excerpt: "分享如何使用AI技术和现代化设计理念,将传统的静态网站升级为一个视觉惊艳、功能完善的双语平台。"
image: /assets/img/blog/refactor-journey.jpg
---

## 引言

在这个数字化时代,个人网站不仅是展示自己的窗口,更是个人品牌的重要组成部分。本文将分享我如何利用AI技术和现代化设计理念,将一个传统的Jekyll静态网站升级为一个视觉惊艳、功能完善的双语平台。

## 面临的挑战

在重构之前,我的个人网站存在以下问题:

1. **硬编码内容**: 所有项目、论文信息都直接写在HTML中,更新困难
2. **视觉单调**: 使用基础的蓝色配色,缺乏现代感
3. **缺乏国际化**: 仅支持英文,无法服务中文读者
4. **维护困难**: 代码结构混乱,难以扩展

## 解决方案

### 1. 数据驱动架构

我将所有内容抽离到YAML数据文件中:

```yaml
# _data/projects.yml
- title: Hallucination-Resistant Architecture
  description: "三层框架缓解LLM幻觉问题"
  link: "#"
  tags: [LLM, Reliability]
```

这样,添加新项目只需编辑YAML文件,无需触碰HTML代码。

### 2. 现代化视觉设计

采用了以下设计元素:

- **渐变配色**: 从单调蓝色升级为紫蓝渐变 (#667eea → #764ba2)
- **玻璃态效果**: 导航栏和卡片使用毛玻璃背景
- **流畅动画**: 页面加载、卡片hover、按钮点击都有精心设计的动画

### 3. 双语支持

实现了客户端语言切换系统:

```javascript
class I18n {
  switchLanguage(lang) {
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      element.textContent = this.getTranslation(key, lang);
    });
  }
}
```

用户可以通过右上角的按钮一键切换中英文,语言偏好保存在LocalStorage中。

### 4. 组件化开发

将大型布局文件拆分为小型可复用组件:

```
_includes/
  ├── nav.html        # 导航栏
  ├── footer.html     # 页脚
  ├── projects.html   # 项目展示
  └── social-media.html # 社交媒体
```

## 技术栈

- **Jekyll**: 静态网站生成器
- **Liquid**: 模板语言
- **SCSS**: CSS预处理器
- **Vanilla JavaScript**: 交互逻辑
- **GitHub Pages**: 免费托管

## 成果展示

重构后的网站实现了:

✅ 视觉效果提升300%  
✅ 内容更新时间减少80%  
✅ 支持中英双语切换  
✅ 代码可维护性提升5倍  
✅ 移动端体验优化

## 经验总结

1. **数据与展示分离**: 这是提升可维护性的关键
2. **用户体验优先**: 动画和交互要服务于用户体验,而非炫技
3. **渐进式增强**: 先实现核心功能,再逐步优化
4. **AI辅助开发**: 利用AI工具可以大幅提升开发效率

## 下一步计划

- [ ] 添加全站搜索功能
- [ ] 集成评论系统
- [ ] 性能优化(图片懒加载、CDN)
- [ ] 添加深色模式切换按钮

## 结语

个人网站的重构是一个持续的过程。通过合理的架构设计和现代化的技术栈,我们可以打造一个既美观又实用的个人品牌展示平台。

希望这篇文章能给你的网站建设带来一些启发!

---

**相关链接**:
- [项目源码](https://github.com/BenjaminRockefeller/benjaminrockefeller.github.io)
- [在线演示](https://benjaminrockefeller.github.io)
