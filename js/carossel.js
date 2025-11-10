const swiper = new Swiper('.swiper', {
  grabCursor: true,
  slidesPerView: 1,
  spaceBetween: 10, 
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    480: { slidesPerView: 2, spaceBetween: 12 },
    818: { slidesPerView: 3, spaceBetween: 12 },
    1064: { slidesPerView: 4, spaceBetween: 15 },
    1259: { slidesPerView: 5, spaceBetween: 15 },
  },
});