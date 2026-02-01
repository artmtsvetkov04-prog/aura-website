// Инициализация анимаций при скролле
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,           // Анимация только один раз
        mirror: false,        // Не анимировать при скролле назад
        offset: 100           // Смещение триггера (px)
    });
});