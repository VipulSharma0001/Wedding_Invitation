// ===== Countdown Script =====
document.addEventListener('DOMContentLoaded', function() {
  const weddingDate = new Date('Feb 24, 2026 00:00:00').getTime();

  setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
      countdownEl.innerHTML = days + ' Days ' + hours + ' Hours ' + minutes + ' Minutes ' + seconds + ' Seconds ';

      if (distance < 0) {
        countdownEl.innerHTML = 'Wedding Day is Here ';
      }
    }
  }, 1000);

  // ===== Auto Slider - Infinite Carousel =====
  let index = 0;
  const totalImages = 4;
  const slideContainer = document.getElementById('slideContainer');

  if (slideContainer) {
    // Clone the first image and append to end for infinite scroll
    const firstImage = slideContainer.querySelector('img:first-child');
    if (firstImage) {
      const clonedImage = firstImage.cloneNode(true);
      slideContainer.appendChild(clonedImage);
    }

    function autoSlide() {
      index++;
      slideContainer.style.transition = 'transform 0.8s ease-in-out';
      slideContainer.style.transform = 'translateX(' + (-index * 100) + '%)';

      // Reset to start without animation when reaching the cloned image
      if (index === totalImages) {
        setTimeout(() => {
          slideContainer.style.transition = 'none';
          index = 0;
          slideContainer.style.transform = 'translateX(0)';
        }, 800);
      }
    }

    setInterval(autoSlide, 3000);
  }
});