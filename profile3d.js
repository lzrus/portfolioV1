(() => {
  'use strict';

  // Effet 3D CSS pur - fonctionne parfaitement avec file:// et évite les problèmes CORS
  function initCSS3D() {
    const containers = document.querySelectorAll('.hero-visual');
    containers.forEach(container => {
      const img = container.querySelector('img');
      if (!img) return;

      // Ajouter les styles CSS 3D
      img.style.transition = 'transform 0.1s ease-out';
      img.style.transformStyle = 'preserve-3d';
      img.style.willChange = 'transform';

      let currentRotationX = 0;
      let currentRotationY = 0;
      let targetRotationX = 0;
      let targetRotationY = 0;
      let isDragging = false;

      // Gestion de la souris
      const handleMouseMove = (e) => {
        if (isDragging) return;
        
        const rect = img.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - centerX) / rect.width;
        const deltaY = (e.clientY - centerY) / rect.height;

        targetRotationY = deltaX * 15;
        targetRotationX = -deltaY * 15;
      };

      const handleMouseEnter = () => {
        img.style.cursor = 'grab';
      };

      const handleMouseLeave = () => {
        targetRotationX = 0;
        targetRotationY = 0;
        img.style.cursor = 'default';
      };

      const handleMouseDown = (e) => {
        isDragging = true;
        img.style.cursor = 'grabbing';
      };

      const handleMouseUp = () => {
        isDragging = false;
        img.style.cursor = 'grab';
      };

      const handleDrag = (e) => {
        if (!isDragging) return;
        
        const rect = img.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - centerX) / rect.width;
        const deltaY = (e.clientY - centerY) / rect.height;

        targetRotationY = deltaX * 30;
        targetRotationX = -deltaY * 30;
      };

      // Gestion du touch pour mobile
      let touchStartX = 0;
      let touchStartY = 0;

      const handleTouchStart = (e) => {
        const touch = e.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;
        isDragging = true;
      };

      const handleTouchMove = (e) => {
        if (!isDragging) return;
        e.preventDefault();
        
        const touch = e.touches[0];
        const rect = img.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (touch.clientX - centerX) / rect.width;
        const deltaY = (touch.clientY - centerY) / rect.height;

        targetRotationY = deltaX * 30;
        targetRotationX = -deltaY * 30;
      };

      const handleTouchEnd = () => {
        isDragging = false;
        setTimeout(() => {
          targetRotationX = 0;
          targetRotationY = 0;
        }, 100);
      };

      // Ajouter les écouteurs
      img.addEventListener('mousemove', handleMouseMove);
      img.addEventListener('mouseenter', handleMouseEnter);
      img.addEventListener('mouseleave', handleMouseLeave);
      img.addEventListener('mousedown', handleMouseDown);
      img.addEventListener('mouseup', handleMouseUp);
      img.addEventListener('mousemove', handleDrag);
      
      // Touch events
      img.addEventListener('touchstart', handleTouchStart);
      img.addEventListener('touchmove', handleTouchMove);
      img.addEventListener('touchend', handleTouchEnd);

      // Animation fluide
      const animate = () => {
        currentRotationX += (targetRotationX - currentRotationX) * 0.1;
        currentRotationY += (targetRotationY - currentRotationY) * 0.1;

        img.style.transform = `perspective(1000px) rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg) scale3d(1.02, 1.02, 1.02)`;

        requestAnimationFrame(animate);
      };
      animate();
    });
  }

  // Initialiser quand le DOM est prêt
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCSS3D);
  } else {
    initCSS3D();
  }
})();
