const swiper = new Swiper('.prj', {
  loop: false,
  grabCursor: true,
  spaceBetween: 20,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },

  on: {
    init: function () {
      const isMobileOrTablet = window.innerWidth <= 1024;
      if (isMobileOrTablet) {
        // Enable swipe functionality for mobile/tablet
        this.params.touchEventsTarget = 'div5';
        this.params.touchStartPreventDefault = false;
      } else {
        // this.params.touchEventsTarget = 'none';
        this.params.simulateTouch = true;
        this.params.touchEventsTarget = 'none';
      }
    }
  },

});

window.addEventListener('resize', function () {
  swiper.update();
});