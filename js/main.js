// Основной JavaScript файл для сайта AURA

document.addEventListener('DOMContentLoaded', function() {
    // ==================== Preloader ====================
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('fade-out');
            
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    });

    // ==================== Меню навигации ====================
    const navToggle = document.querySelector('.nav__toggle');
    const navList = document.querySelector('.nav__list');
    const navLinks = document.querySelectorAll('.nav__link');
    const header = document.querySelector('.header');

    // Переключение меню на мобильных
    navToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navList.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Закрытие меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navList.classList.remove('active');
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

    // Активный пункт меню при скролле
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', function() {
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
    });

    // ==================== Фильтры портфолио ====================
    const portfolioFilters = document.querySelectorAll('.portfolio__filter');
    const portfolioItems = document.querySelectorAll('.portfolio__item');
    
    portfolioFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Убираем активный класс со всех фильтров
            portfolioFilters.forEach(f => f.classList.remove('active'));
            
            // Добавляем активный класс к текущему фильтру
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Фильтрация элементов портфолио
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    item.style.display = 'block';
                    
                    // Анимация появления
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==================== Модальные окна услуг ====================
    const serviceButtons = document.querySelectorAll('.service-card__btn');
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.modal__close');
    
    // Открытие модального окна при клике на кнопку услуги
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
    const portfolioButtons = document.querySelectorAll('.portfolio__btn');
    
    portfolioButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const modal = document.getElementById('modalProject');
            const modalContent = modal.querySelector('.portfolio-modal');
            
            // Загрузка данных проекта (здесь можно подключить JSON или API)
            const projectData = getProjectData(projectId);
            
            modalContent.innerHTML = `
                <div class="portfolio-modal__header">
                    <h3 class="portfolio-modal__title">${projectData.title}</h3>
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
            
            // Инициализация слайдера внутри модального окна
            initPortfolioSlider();
        });
    });
    
    // Функция для получения данных проекта (заглушка)
    function getProjectData(id) {
        const projects = {
            1: {
                title: "Лендинг для стартапа",
                category: "Лендинг",
                description: "Создание современного лендинга для IT-стартапа с акцентом на конверсию. Проект включал разработку уникального дизайна, адаптивную верстку и интеграцию с CRM-системой.",
                images: [
                    "images/portfolio/project1.jpg",
                    "images/portfolio/project1-2.jpg",
                    "images/portfolio/project1-3.jpg"
                ],
                technologies: ["HTML5", "CSS3", "JavaScript", "GSAP", "PHP"],
                demoLink: "https://example.com",
                githubLink: "https://github.com"
            },
            2: {
                title: "Корпоративный сайт",
                category: "Корпоративный",
                description: "Разработка корпоративного сайта для крупной компании. Включает систему управления контентом, личный кабинет клиента и интеграцию с 1С.",
                images: [
                    "images/portfolio/project2.jpg",
                    "images/portfolio/project2-2.jpg"
                ],
                technologies: ["Vue.js", "Node.js", "MongoDB", "REST API"],
                demoLink: "https://example.com",
                githubLink: "https://github.com"
            }
        };
        
        return projects[id] || projects[1];
    }
    
    // Закрытие модального окна
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    // Закрытие модального окна при клике вне его
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });
    
    // Закрытие модального окна клавишей ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(modal => {
                modal.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        }
    });

    // ==================== Форма обратной связи ====================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Валидация формы
            if (validateForm()) {
                // Отправка формы через FormSubmit.co
                const formData = new FormData(this);
                
                fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                .then(response => {
                    if (response.ok) {
                        // Показываем сообщение об успехе
                        formSuccess.classList.add('active');
                        contactForm.reset();
                        
                        // Скрываем сообщение через 5 секунд
                        setTimeout(() => {
                            formSuccess.classList.remove('active');
                        }, 5000);
                    } else {
                        alert('Произошла ошибка при отправке формы. Попробуйте еще раз.');
                    }
                })
                .catch(error => {
                    alert('Произошла ошибка при отправке формы. Попробуйте еще раз.');
                    console.error('Form submission error:', error);
                });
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
        
        // Очищаем предыдущую ошибку
        errorElement.textContent = '';
        errorElement.classList.remove('active');
        
        // Проверка на пустое поле
        if (field.hasAttribute('required') && !value) {
            errorElement.textContent = 'Это поле обязательно для заполнения';
            errorElement.classList.add('active');
            return false;
        }
        
        // Проверка email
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

    // ==================== Кнопка "Загрузить еще" в блоге ====================
    const loadMoreBtn = document.getElementById('loadMoreBlog');
    let blogItemsLoaded = 3;
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Здесь обычно загрузка дополнительных статей с сервера
            // Для демонстрации создадим фиктивные элементы
            
            const blogGrid = document.querySelector('.blog__grid');
            const newArticles = [
                {
                    title: "Новая статья 1",
                    date: "20 января 2024",
                    tag: "Разработка",
                    excerpt: "Описание новой статьи..."
                },
                {
                    title: "Новая статья 2",
                    date: "25 января 2024",
                    tag: "Дизайн",
                    excerpt: "Описание еще одной статьи..."
                }
            ];
            
            newArticles.forEach((article, index) => {
                const articleElement = document.createElement('article');
                articleElement.className = 'blog__card';
                articleElement.setAttribute('data-aos', 'fade-up');
                articleElement.setAttribute('data-aos-delay', (index * 100).toString());
                
                articleElement.innerHTML = `
                    <div class="blog__card-image">
                        <img src="images/blog/blog${blogItemsLoaded + index + 1}.jpg" alt="${article.title}" loading="lazy">
                        <span class="blog__card-tag">${article.tag}</span>
                    </div>
                    <div class="blog__card-content">
                        <time class="blog__card-date" datetime="2024-01-${20 + index}">${article.date}</time>
                        <h3 class="blog__card-title">${article.title}</h3>
                        <p class="blog__card-excerpt">${article.excerpt}</p>
                        <a href="#" class="blog__card-link">Читать статью <i class="fas fa-arrow-right"></i></a>
                    </div>
                `;
                
                blogGrid.appendChild(articleElement);
            });
            
            blogItemsLoaded += 2;
            
            // Инициализируем AOS для новых элементов
            AOS.refresh();
            
            // Если загружено достаточно статей, скрываем кнопку
            if (blogItemsLoaded >= 7) {
                loadMoreBtn.style.display = 'none';
            }
        });
    }

    // ==================== Инициализация Яндекс Карт ====================
    function initMap() {
        if (typeof ymaps !== 'undefined') {
            ymaps.ready(function() {
                const map = new ymaps.Map('map', {
                    center: [55.76, 37.64], // Координаты Москвы
                    zoom: 13,
                    controls: ['zoomControl', 'fullscreenControl']
                });
                
                // Кастомный стиль карты
                map.options.set({
                    suppressMapOpenBlock: true
                });
                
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
                
                // Адаптация карты под размер контейнера
                map.container.fitToViewport();
            });
        }
    }
    
    // Загружаем карту после загрузки страницы
    if (document.getElementById('map')) {
        // Если API Яндекс.Карт уже загружено, инициализируем сразу
        if (typeof ymaps !== 'undefined') {
            initMap();
        } else {
            // Иначе ждем загрузки API
            window.addEventListener('yandex-maps-loaded', initMap);
        }
    }

    // ==================== Анимация цифр в процессе ====================
    const processSteps = document.querySelectorAll('.process__step');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepNumber = entry.target.querySelector('.process__step-number');
                if (stepNumber) {
                    stepNumber.style.animation = 'pulse 0.5s ease';
                    
                    setTimeout(() => {
                        stepNumber.style.animation = '';
                    }, 500);
                }
            }
        });
    }, observerOptions);
    
    processSteps.forEach(step => {
        observer.observe(step);
    });

    // ==================== Инициализация библиотек ====================
    // AOS инициализируется в отдельном файле
    // Swiper инициализируется в отдельном файле
});

// Вспомогательные функции
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}