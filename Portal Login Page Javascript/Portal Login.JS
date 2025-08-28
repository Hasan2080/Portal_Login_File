let slideIndex = 0;
const slides = document.querySelector('.slides');
const slideCount = document.querySelectorAll('.slide').length;

function showSlides() {
  slides.style.transform = `translateX(${-slideIndex * 100}%)`;
}

function plusSlides(n) {
  slideIndex += n;
  if (slideIndex >= slideCount) {
    slideIndex = 0;
  }
  if (slideIndex < 0) {
    slideIndex = slideCount - 1;
  }
  showSlides();
}