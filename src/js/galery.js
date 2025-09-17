document.addEventListener('DOMContentLoaded', function () {
  const carousel = document.getElementById('carousel');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const slide = document.querySelector('.galery-content__slide');
  const slideWidth = slide.offsetWidth; // image width + gap
  const visibleSlides = Math.floor(document.querySelector('.galery__wrapper').offsetWidth / slideWidth);
  const totalSlides = document.querySelectorAll('.galery-content__slide').length;

  let currentIndex = 0;

  function updateButtons() {
    const maxIndex = totalSlides - visibleSlides;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  function updateCarousel() {
    const maxIndex = totalSlides - visibleSlides;
    currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));
    carousel.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  }

  prevBtn.addEventListener('click', () => {
    currentIndex--;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    currentIndex++;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);

  updateCarousel();
});
