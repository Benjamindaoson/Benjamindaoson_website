document.addEventListener('DOMContentLoaded', function () {
  // 获取所有导航链接
  const navLinks = document.querySelectorAll('.nav-link[data-target]');
  const mainWrapper = document.getElementById('main-wrapper');

  // Click event
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      // Get target page ID
      const targetId = this.getAttribute('data-target');

      // Update navigation active state
      document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
      });
      this.parentNode.classList.add('active');

      // Hide all content sections
      document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
      });

      // Show target content section with error handling
      const targetSection = window.errorHandler ?
        window.errorHandler.safeGetElement(targetId) :
        document.getElementById(targetId);

      if (targetSection) {
        targetSection.classList.add('active');
      }

      // Determine whether to show left sidebar based on target page
      if (targetId === 'about') {
        mainWrapper.classList.remove('subpage');
      } else {
        mainWrapper.classList.add('subpage');
      }
    });
  });

  // 初始化页面状态
  const currentPage = window.location.hash.substring(1);
  if (currentPage && currentPage !== 'about') {
    // 如果URL中有hash参数且不是about页面
    const targetSection = document.getElementById(currentPage);
    if (targetSection) {
      document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
      });
      targetSection.classList.add('active');

      // 更新导航状态
      document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
      });
      const activeLink = document.querySelector(`.nav-link[data-target="${currentPage}"]`);
      if (activeLink) {
        activeLink.parentNode.classList.add('active');
      }

      // 添加子页类
      mainWrapper.classList.add('subpage');
    }
  } else {
    // 默认显示about页面
    mainWrapper.classList.remove('subpage');
  }
});
