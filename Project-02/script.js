const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");


const sliderWrapper = document.querySelector(".slider-wrapper");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");



menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});



menuCloseButton.addEventListener("click", () => menuOpenButton.click());

const scrollStep = () =>
    sliderWrapper.querySelector(".category").offsetWidth + 24; // lebar kartu + gap

const updateButtons = () => {
    prevBtn.disabled = sliderWrapper.scrollLeft <= 0;
    nextBtn.disabled =
        sliderWrapper.scrollLeft + sliderWrapper.clientWidth >= sliderWrapper.scrollWidth - 1;
};

prevBtn.addEventListener("click", () =>
    sliderWrapper.scrollBy({
        left: -scrollStep() * 2,
        behavior: "smooth"
    }));

nextBtn.addEventListener("click", () =>
    sliderWrapper.scrollBy({
        left: scrollStep() * 2,
        behavior: "smooth"
    }));

sliderWrapper.addEventListener("scroll", updateButtons);
window.addEventListener("resize", updateButtons);
updateButtons();



const swiper = new Swiper('.swiper-preview', {
    loop: true,
    spaceBetween: 20,
    slidesPerView: 1,

    autoplay: {
        delay: 2000,
        disableOnInteraction: false,
    },

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

    breakpoints: {
        576: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        768: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 4,
            spaceBetween: 20,
        },
        1200: {
            slidesPerView: 6,
            spaceBetween: 10,
        }
    }
});