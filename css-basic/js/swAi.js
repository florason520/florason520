const swAi = new Swiper(".sw-ai", {
  slidesPerView: "auto",
  centeredSlides: true,
  loop: true,
  spaceBetween: 24,
  pagination: {
    el: ".sw-ai .swiper-pagination",
    type: "bullets",
  },
  navigation: {
    nextEl: ".sw-ai .swiper-button-next",
    prevEl: ".sw-ai .swiper-button-prev",
  },
});