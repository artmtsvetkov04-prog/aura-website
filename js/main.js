// Главный JavaScript файл с комментариями

// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {

    // ===== ПРЕЛОАДЕР =====
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        // Скрываем прелоадер через 1 секунду после загрузки
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => preloader.style.display = 'none', 500);
            }, 1000);
        });
    }

    // ===== ФИКСИРОВАННОЕ МЕНЮ =====
    const header = document.querySelector('.header');
    const navToggle = document.querySelector('.nav__toggle');
    const navList = document.querySelector('.nav__list');
    const navLinks = document.querySelectorAll('.nav__link');

    // Переключение меню на мобильных
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navList.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }

    // Закрытие меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navToggle) navToggle.classList.remove('active');
            if (navList) navList.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Изменение хедера при скролле
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ===== ФИЛЬТРЫ ПОРТФОЛИО =====
    const portfolioFilters = document.querySelectorAll('.portfolio__filter');
    const portfolioItems = document.querySelectorAll('.portfolio__item');

    if (portfolioFilters.length && portfolioItems.length) {
        portfolioFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Убираем активный класс со всех фильтров
                portfolioFilters.forEach(f => f.classList.remove('active'));
                
                // Добавляем активный класс текущему
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                // Фильтруем элементы
                portfolioItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filterValue === 'all' || filterValue === category) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => item.style.display = 'none', 300);
                    }
                });
            });
        });
    }

    // ===== МОДАЛЬНЫЕ ОКНА =====
    const serviceButtons = document.querySelectorAll('.service-card__btn');
    const portfolioButtons = document.querySelectorAll('.portfolio__btn');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal__close');

    // Открытие модального окна услуг
    serviceButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(`modal${modalId.charAt(0).toUpperCase() + modalId.slice(1)}`);
            
            if (modal) {
                modal.classList.add('active');
                document.body.classList.add('no-scroll');
            }
        });
    });

    // Открытие модального окна портфолио
    portfolioButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const modal = document.getElementById('modalProject');
            const modalContent = modal.querySelector('.portfolio-modal');
            
            // Данные проекта (в реальном проекте загружаются с сервера)
            const projectData = getProjectData(projectId);
            
            modalContent.innerHTML = `
                <div class="portfolio-modal__header">
                    <h3>${projectData.title}</h3>
                    <span class="portfolio-modal__category">${projectData.category}</span>
                </div>
                
                <div class="portfolio-modal__slider swiper">
                    <div class="swiper-wrapper">
                        ${projectData.images.map(img => `
                            <div class="swiper-slide">
                                <img src="${img}" alt="${projectData.title}" loading="lazy">
                            </div>
                        `).join('')}
                    </div>
                    <div class="swiper-button-next"></div>
                    <div class="swiper-button-prev"></div>
                    <div class="swiper-pagination"></div>
                </div>
                
                <div class="portfolio-modal__content">
                    <div class="portfolio-modal__description">
                        <h4>Описание проекта</h4>
                        <p>${projectData.description}</p>
                    </div>
                    
                    <div class="portfolio-modal__technologies">
                        <h4>Технологии</h4>
                        <div class="portfolio-modal__tech-list">
                            ${projectData.technologies.map(tech => `
                                <span class="portfolio-modal__tech-item">${tech}</span>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="portfolio-modal__links">
                        <a href="${projectData.demoLink}" class="btn btn--primary" target="_blank">Демо сайта</a>
                        <a href="${projectData.githubLink}" class="btn btn--outline" target="_blank">GitHub</a>
                    </div>
                </div>
            `;
            
            modal.classList.add('active');
            document.body.classList.add('no-scroll');
            
            // Инициализируем слайдер
            initPortfolioSlider();
        });
    });

    // Функция-заглушка для данных проекта
    function getProjectData(id) {
        const projects = {
            1: {
                title: "Лендинг для стартапа",
                category: "Лендинг",
                description: "Создание современного лендинга для IT-стартапа с акцентом на конверсию.",
                images: ["images/portfolio/project1.jpg"],
                technologies: ["HTML5", "CSS3", "JavaScript"],
                demoLink: "https://example.com",
                githubLink: "https://github.com"
            }
        };
        return projects[id] || projects[1];
    }

    // Закрытие модальных окон
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });

    // Закрытие по клику вне окна
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });

    // Закрытие по клавише ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                modal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        }
    });

    // ===== ФОРМА ОБРАТНОЙ СВЯЗИ =====
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                // Здесь отправка формы (FormSubmit.co)
                // Для теста просто покажем сообщение
                formSuccess.classList.add('active');
                contactForm.reset();
                
                setTimeout(() => {
                    formSuccess.classList.remove('active');
                }, 5000);
            }
        });
        
        // Валидация в реальном времени
        const formInputs = contactForm.querySelectorAll('.form__input');
        
        formInputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('input', clearError);
        });
    }

    function validateForm() {
        let isValid = true;
        const formInputs = contactForm.querySelectorAll('.form__input');
        
        formInputs.forEach(input => {
            if (!validateField({ target: input })) {
                isValid = false;
            }
        });
        
        return isValid;
    }

    function validateField(e) {
        const field = e.target;
        const value = field.value.trim();
        const errorElement = field.parentElement.querySelector('.form__error');
        
        errorElement.textContent = '';
        errorElement.classList.remove('active');
        
        if (field.hasAttribute('required') && !value) {
            errorElement.textContent = 'Это поле обязательно';
            errorElement.classList.add('active');
            return false;
        }
        
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errorElement.textContent = 'Введите корректный email';
                errorElement.classList.add('active');
                return false;
            }
        }
        
        return true;
    }

    function clearError(e) {
        const errorElement = e.target.parentElement.querySelector('.form__error');
        errorElement.textContent = '';
        errorElement.classList.remove('active');
    }

    // ===== КНОПКА "ЗАГРУЗИТЬ ЕЩЕ" В БЛОГЕ =====
    const loadMoreBtn = document.getElementById('loadMoreBlog');
    let blogItemsLoaded = 3;
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // В реальном проекте здесь загрузка с сервера
            // Для демо просто скроем кнопку
            this.style.display = 'none';
            alert('В реальном проекте здесь загружаются новые статьи с сервера');
        });
    }
// ===== ИНИЦИАЛИЗАЦИЯ ЯНДЕКС.КАРТ =====
function initMap() {
    if (typeof ymaps !== 'undefined') {
        ymaps.ready(function() {
            const map = new ymaps.Map('map', {
                center: [55.76, 37.64], // Координаты Москвы
                zoom: 13,
                controls: ['zoomControl', 'fullscreenControl']
            });
            
            // Кастомный стиль для темной темы
            map.options.set('suppressMapOpenBlock', true);
            
            // Создание метки
            const placemark = new ymaps.Placemark([55.76, 37.64], {
                hintContent: 'AURA Agency',
                balloonContent: 'Москва, ул. Примерная, 123'
            }, {
                iconLayout: 'default#image',
                iconImageHref: 'images/icons/map-marker.svg',
                iconImageSize: [40, 40],
                iconImageOffset: [-20, -40]
            });
            
            map.geoObjects.add(placemark);
            
            // Адаптация под размер контейнера
            map.container.fitToViewport();
        });
    }
}

// Если API Яндекс.Карт уже загружено
if (document.getElementById('map')) {
    if (typeof ymaps !== 'undefined') {
        initMap();
    } else {
        // Ждем события загрузки
        window.addEventListener('yandex-maps-loaded', initMap);
    }
}

// ===== АКТИВНЫЙ ПУНКТ МЕНЮ ПРИ СКРОЛЛЕ =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (correspondingLink) {
                navLinks.forEach(link => link.classList.remove('active'));
                correspondingLink.classList.add('active');
            }
        }
    });
}

// Вызываем при скролле
window.addEventListener('scroll', updateActiveNavLink);
});
