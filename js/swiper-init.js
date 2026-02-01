// Инициализация слайдера в модальном окне
function initPortfolioSlider() {
    const portfolioSlider = document.querySelector('.portfolio-modal__slider');
    
    if (portfolioSlider) {
        new Swiper(portfolioSlider, {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            speed: 600,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            }
        });
    }
}

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Можно добавить другие слайдеры
});