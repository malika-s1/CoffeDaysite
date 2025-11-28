// Навигация и мобильное меню
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация всех элементов
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinksItems = document.querySelectorAll('.nav-link');
    const bookTableBtn = document.getElementById('bookTableBtn');
    const viewMenuBtn = document.getElementById('viewMenuBtn');
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');
    const bookingForm = document.getElementById('bookingForm');
    const bookingSuccess = document.getElementById('bookingSuccess');
    const successMessage = document.getElementById('successMessage');
    const timeThemeBtn = document.getElementById('timeThemeBtn');
    const moodThemeBtn = document.getElementById('moodThemeBtn');
    const darkThemeBtn = document.getElementById('darkThemeBtn');
    const timeDropdown = document.querySelector('.time-themes .theme-dropdown');
    const moodDropdown = document.querySelector('.mood-themes .theme-dropdown');
    const timeOptions = document.querySelectorAll('[data-time]');
    const moodOptions = document.querySelectorAll('[data-mood]');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');
    const reviews = document.querySelectorAll('.review');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    const contactForm = document.getElementById('contactForm');

    // Мобильное меню
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Закрытие меню при клике на ссылку
    if (navLinksItems.length > 0) {
        navLinksItems.forEach(link => {
            link.addEventListener('click', function() {
                if (hamburger) hamburger.classList.remove('active');
                if (navLinks) navLinks.classList.remove('active');
                
                // Обновление активной ссылки
                navLinksItems.forEach(item => item.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }

    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Активная навигация при скролле
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Функция определения времени суток
    function getTimeOfDay() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 11) return 'morning';
        if (hour >= 11 && hour < 17) return 'day';
        if (hour >= 17 && hour < 23) return 'evening';
        return 'night';
    }

    // Элементы для динамического изменения
    const dynamicElements = {
        heroBg: document.querySelector('.hero-bg-image'),
        coffeeIcon: document.querySelector('.logo i'),
        features: document.querySelectorAll('.feature i'),
        galleryImages: document.querySelectorAll('.gallery-item img')
    };

    // Шрифты для разных тем настроения
    const moodFonts = {
        positive: {
            title: "'Comic Neue', cursive",
            body: "'Nunito', sans-serif",
            accent: "'Dancing Script', cursive"
        },
        neutral: {
            title: "'Playfair Display', serif",
            body: "'Inter', sans-serif",
            accent: "'Lora', serif"
        },
        melancholy: {
            title: "'Cormorant Garamond', serif",
            body: "'Source Serif Pro', serif",
            accent: "'Cinzel', serif"
        }
    };

    // Изображения для разных тем времени
    const timeImages = {
        morning: {
            hero: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1498804103079-a6351b050096?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
                'https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
                'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=1964&q=80',
                'https://images.unsplash.com/photo-1493857671505-72967e2e2760?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80'
            ]
        },
        day: {
            hero: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2078&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1445116572660-236099ec97a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2071&q=80',
                'https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=1964&q=80',
                'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2078&q=80'
            ]
        },
        evening: {
            hero: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=2047&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
                'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
                'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80'
            ]
        },
        night: {
            hero: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
            gallery: [
                'https://images.unsplash.com/photo-1514066558159-fc8c737ef259?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80',
                'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1481833761820-0509d3217039?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
                'https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2068&q=80'
            ]
        }
    };

    // Специальные меню для разных времен суток
    const timeMenus = {
        morning: {
            title: "Утреннее меню",
            subtitle: "Идеально для начала дня",
            specials: [
                {
                    name: "Энерджи Латте",
                    description: "Двойной эспрессо с кокосовым молоком и сиропом клена",
                    price: "320 ₽",
                    badge: "Утренний хит"
                },
                {
                    name: "Овсяная каша с ягодами",
                    description: "С миндалем, медом и сезонными ягодами",
                    price: "280 ₽",
                    badge: "Полезно"
                },
                {
                    name: "Сэндвич с авокадо",
                    description: "На цельнозерновом хлебе с яйцом пашот",
                    price: "350 ₽",
                    badge: "Популярное"
                }
            ]
        },
        day: {
            title: "Дневное меню",
            subtitle: "Для продуктивного дня",
            specials: [
                {
                    name: "Айс Лав Латте",
                    description: "Охлажденный латте с ванильным сиропом и льдом",
                    price: "290 ₽",
                    badge: "Освежающий"
                },
                {
                    name: "Салат Цезарь",
                    description: "С куриной грудкой и пармезаном",
                    price: "420 ₽",
                    badge: "Сытный"
                },
                {
                    name: "Круассан с лососем",
                    description: "С крем-сыром и укропом",
                    price: "380 ₽",
                    badge: "Гурме"
                }
            ]
        },
        evening: {
            title: "Вечернее меню",
            subtitle: "Для расслабления после работы",
            specials: [
                {
                    name: "Вечерний Капучино",
                    description: "С корицей и темным шоколадом",
                    price: "270 ₽",
                    badge: "Уютный"
                },
                {
                    name: "Сырная тарелка",
                    description: "Подборка европейских сыров с орехами и медом",
                    price: "550 ₽",
                    badge: "Делюкс"
                },
                {
                    name: "Теплый салат",
                    description: "С овощами гриль и бальзамиком",
                    price: "390 ₽",
                    badge: "Теплый"
                }
            ]
        },
        night: {
            title: "Ночное меню",
            subtitle: "Для ночных посиделок",
            specials: [
                {
                    name: "Ночной Американо",
                    description: "Двойной американо с кардамоном",
                    price: "220 ₽",
                    badge: "Бодрящий"
                },
                {
                    name: "Шоколадный фондан",
                    description: "С ванильным мороженым",
                    price: "320 ₽",
                    badge: "Десерт"
                },
                {
                    name: "Сырные палочки",
                    description: "Хрустящие с томатным соусом",
                    price: "280 ₽",
                    badge: "Закуска"
                }
            ]
        }
    };

    // Иконки для разных тем настроения
    const moodIcons = {
        positive: {
            coffee: 'fa-mug-hot',
            feature1: 'fa-sun',
            feature2: 'fa-heart',
            feature3: 'fa-award'
        },
        neutral: {
            coffee: 'fa-coffee',
            feature1: 'fa-coffee',
            feature2: 'fa-heart',
            feature3: 'fa-award'
        },
        melancholy: {
            coffee: 'fa-moon',
            feature1: 'fa-cloud',
            feature2: 'fa-heart',
            feature3: 'fa-award'
        }
    };

    // Функция обновления шрифтов
    function updateFonts(theme) {
        const fontData = moodFonts[theme];
        
        if (!fontData) return;
        
        // Применяем шрифты ко всем элементам
        document.documentElement.style.setProperty('--font-title', fontData.title);
        document.documentElement.style.setProperty('--font-body', fontData.body);
        document.documentElement.style.setProperty('--font-accent', fontData.accent);
        
        // Принудительное обновление стилей
        document.body.style.fontFamily = fontData.body;
        
        // Обновляем конкретные элементы
        const titles = document.querySelectorAll('h1, h2, h3, .hero-title, .section-title');
        titles.forEach(title => {
            title.style.fontFamily = fontData.title;
        });
        
        const accents = document.querySelectorAll('.logo, .nav-link, .btn');
        accents.forEach(accent => {
            accent.style.fontFamily = fontData.accent;
        });
    }

    // Функция обновления специального меню
    function updateTimeMenu(theme) {
        const menuData = timeMenus[theme];
        const specialMenu = document.getElementById('specialMenu');
        
        if (!specialMenu || !menuData) return;
        
        // Обновляем заголовок и подзаголовок
        const title = specialMenu.querySelector('.special-title');
        const subtitle = specialMenu.querySelector('.special-subtitle');
        
        if (title) title.textContent = menuData.title;
        if (subtitle) subtitle.textContent = menuData.subtitle;
        
        // Обновляем специальные предложения
        const itemsContainer = specialMenu.querySelector('.special-items');
        if (itemsContainer) {
            itemsContainer.innerHTML = '';
            
            menuData.specials.forEach(item => {
                const menuItem = document.createElement('div');
                menuItem.className = 'special-item';
                menuItem.innerHTML = `
                    <div class="special-badge">${item.badge}</div>
                    <div class="special-item-content">
                        <div class="special-item-info">
                            <h4>${item.name}</h4>
                            <p>${item.description}</p>
                        </div>
                        <span class="special-price">${item.price}</span>
                    </div>
                `;
                itemsContainer.appendChild(menuItem);
            });
        }
    }

    // Функция обновления элементов при смене темы времени
    function updateTimeElements(theme) {
        const timeData = timeImages[theme];
        
        if (!timeData) return;
        
        // Обновление фонового изображения героя
        if (dynamicElements.heroBg && timeData.hero) {
            dynamicElements.heroBg.style.opacity = '0';
            setTimeout(() => {
                dynamicElements.heroBg.src = timeData.hero;
                dynamicElements.heroBg.style.opacity = '1';
            }, 300);
        }
        
        // Обновление изображений галереи
        if (dynamicElements.galleryImages && timeData.gallery) {
            dynamicElements.galleryImages.forEach((img, index) => {
                if (timeData.gallery[index]) {
                    img.style.opacity = '0';
                    setTimeout(() => {
                        img.src = timeData.gallery[index];
                        img.style.opacity = '1';
                    }, 300 + (index * 100));
                }
            });
        }
        
        // Обновление текста приветствия
        const timeGreetings = {
            morning: 'Доброе утро! Начните день с идеальной чашки кофе',
            day: 'Добрый день! Отличное время для кофе-брейка',
            evening: 'Добрый вечер! Расслабьтесь после тяжелого дня',
            night: 'Доброй ночи! Уютная атмосфера для ночных посиделок'
        };
        
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && timeGreetings[theme]) {
            heroTitle.textContent = timeGreetings[theme];
        }
        
        // Обновление специального меню
        updateTimeMenu(theme);
    }

    // Функция обновления элементов при смене темы настроения
    function updateMoodElements(theme) {
        const moodData = moodIcons[theme];
        
        if (!moodData) return;
        
        // Обновление иконки кофе в логотипе
        if (dynamicElements.coffeeIcon && moodData.coffee) {
            dynamicElements.coffeeIcon.className = `fas ${moodData.coffee}`;
        }
        
        // Обновление иконок features
        if (dynamicElements.features && moodData.feature1) {
            const featureIcons = [moodData.feature1, moodData.feature2, moodData.feature3];
            dynamicElements.features.forEach((icon, index) => {
                if (featureIcons[index]) {
                    icon.className = `fas ${featureIcons[index]}`;
                }
            });
        }
        
        // Обновление анимаций
        const animatedElements = document.querySelectorAll('.feature, .menu-item, .gallery-item');
        animatedElements.forEach(el => {
            if (theme === 'positive') {
                el.style.animation = 'bounce 2s infinite';
            } else if (theme === 'melancholy') {
                el.style.animation = 'fadeIn 3s ease-in-out';
            } else {
                el.style.animation = 'none';
            }
        });
        
        // Обновление шрифтов
        updateFonts(theme);
    }

    // Функция установки темы времени
    function setTimeTheme(theme = 'auto') {
        const timeTheme = theme === 'auto' ? getTimeOfDay() : theme;
        document.body.setAttribute('data-time-theme', timeTheme);
        localStorage.setItem('timeTheme', theme);
        
        // Обновление индикатора
        const currentTimeTheme = document.getElementById('currentTimeTheme');
        const timeIcon = document.getElementById('timeIcon');
        
        if (theme === 'auto') {
            if (currentTimeTheme) currentTimeTheme.textContent = 'Авто';
        } else {
            const themeNames = {
                'morning': 'Утро',
                'day': 'День', 
                'evening': 'Вечер',
                'night': 'Ночь'
            };
            if (currentTimeTheme) currentTimeTheme.textContent = themeNames[theme] || theme;
        }
        
        // Обновление иконки
        const timeIcons = {
            'morning': 'fa-sun',
            'day': 'fa-sun',
            'evening': 'fa-moon',
            'night': 'fa-moon',
            'auto': 'fa-clock'
        };
        
        if (timeIcon) timeIcon.className = `fas ${timeIcons[timeTheme] || 'fa-clock'}`;
        
        // Обновление активной кнопки в выпадающем списке
        if (timeOptions.length > 0) {
            timeOptions.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.time === theme);
            });
        }
        
        // Обновление элементов интерфейса
        updateTimeElements(timeTheme);
    }

    // Функция установки темы настроения
    function setMoodTheme(theme = 'neutral') {
        document.body.setAttribute('data-mood-theme', theme);
        localStorage.setItem('moodTheme', theme);
        
        // Обновление индикатора
        const currentMoodTheme = document.getElementById('currentMoodTheme');
        const moodIcon = document.getElementById('moodIcon');
        const moodSubtitle = document.getElementById('moodSubtitle');
        
        const themeNames = {
            'positive': 'Позитив',
            'neutral': 'Нейтрально',
            'melancholy': 'Меланхолия'
        };
        
        const themeIcons = {
            'positive': 'fa-smile',
            'neutral': 'fa-meh',
            'melancholy': 'fa-frown'
        };
        
        const themeSubtitles = {
            'positive': 'Зарядитесь позитивной энергией с нашим кофе',
            'neutral': 'Место, где рождаются лучшие кофейные традиции',
            'melancholy': 'Уютное пространство для спокойных размышлений'
        };
        
        if (currentMoodTheme) currentMoodTheme.textContent = themeNames[theme] || theme;
        if (moodIcon) moodIcon.className = `fas ${themeIcons[theme] || 'fa-meh'}`;
        if (moodSubtitle) moodSubtitle.textContent = themeSubtitles[theme] || 'Место, где рождаются лучшие кофейные традиции';
        
        // Обновление активной кнопки в выпадающем списке
        if (moodOptions.length > 0) {
            moodOptions.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.mood === theme);
            });
        }
        
        // Обновление элементов интерфейса
        updateMoodElements(theme);
    }

    // Переключение темы времени
    if (timeThemeBtn && timeDropdown) {
        timeThemeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            timeDropdown.style.display = timeDropdown.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    if (timeOptions.length > 0) {
        timeOptions.forEach(option => {
            option.addEventListener('click', function() {
                setTimeTheme(this.dataset.time);
                if (timeDropdown) timeDropdown.style.display = 'none';
            });
        });
    }

    // Переключение темы настроения
    if (moodThemeBtn && moodDropdown) {
        moodThemeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            moodDropdown.style.display = moodDropdown.style.display === 'flex' ? 'none' : 'flex';
        });
    }

    if (moodOptions.length > 0) {
        moodOptions.forEach(option => {
            option.addEventListener('click', function() {
                setMoodTheme(this.dataset.mood);
                if (moodDropdown) moodDropdown.style.display = 'none';
            });
        });
    }

    // Темная тема
    if (darkThemeBtn) {
        const darkThemeIcon = darkThemeBtn.querySelector('i');
        
        function toggleDarkTheme() {
            const isDark = document.body.getAttribute('data-dark-theme') === 'true';
            
            if (isDark) {
                document.body.setAttribute('data-dark-theme', 'false');
                if (darkThemeIcon) {
                    darkThemeIcon.classList.remove('fa-sun');
                    darkThemeIcon.classList.add('fa-moon');
                }
                localStorage.setItem('darkTheme', 'false');
            } else {
                document.body.setAttribute('data-dark-theme', 'true');
                if (darkThemeIcon) {
                    darkThemeIcon.classList.remove('fa-moon');
                    darkThemeIcon.classList.add('fa-sun');
                }
                localStorage.setItem('darkTheme', 'true');
            }
        }
        
        darkThemeBtn.addEventListener('click', toggleDarkTheme);
    }

    // Загрузка сохраненных тем
    function loadThemes() {
        const savedTimeTheme = localStorage.getItem('timeTheme') || 'auto';
        const savedMoodTheme = localStorage.getItem('moodTheme') || 'neutral';
        const savedDarkTheme = localStorage.getItem('darkTheme') || 'false';
        
        setTimeTheme(savedTimeTheme);
        setMoodTheme(savedMoodTheme);
        
        if (savedDarkTheme === 'true') {
            document.body.setAttribute('data-dark-theme', 'true');
            const darkThemeIcon = darkThemeBtn ? darkThemeBtn.querySelector('i') : null;
            if (darkThemeIcon) {
                darkThemeIcon.classList.remove('fa-moon');
                darkThemeIcon.classList.add('fa-sun');
            }
        }
    }

    loadThemes();

    // Автоматическое обновление темы времени (только для авто режима)
    setInterval(() => {
        const currentTimeTheme = localStorage.getItem('timeTheme');
        if (currentTimeTheme === 'auto') {
            setTimeTheme('auto');
        }
    }, 60000); // Каждую минуту

    // Меню категории
    if (categoryBtns.length > 0 && menuCategories.length > 0) {
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const category = this.getAttribute('data-category');
                
                // Обновление активной кнопки
                categoryBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Показать выбранную категорию
                menuCategories.forEach(cat => {
                    cat.classList.remove('active');
                    if (cat.id === category) {
                        cat.classList.add('active');
                    }
                });
            });
        });
    }

    // Слайдер отзывов
    let currentReview = 0;
    let slideInterval;

    function showReview(index) {
        if (reviews.length === 0) return;
        
        // Скрываем все отзывы
        reviews.forEach(review => {
            review.classList.remove('active');
            review.style.display = 'none';
        });
        
        // Показываем текущий отзыв
        if (reviews[index]) {
            reviews[index].classList.add('active');
            reviews[index].style.display = 'block';
            currentReview = index;
        }
    }

    // Инициализация слайдера
    function initSlider() {
        if (reviews.length > 0) {
            showReview(0);
            
            // Обработчики для кнопок слайдера
            if (prevBtn) {
                prevBtn.addEventListener('click', function() {
                    let newIndex = currentReview - 1;
                    if (newIndex < 0) newIndex = reviews.length - 1;
                    showReview(newIndex);
                    resetAutoSlide();
                });
            }
            
            if (nextBtn) {
                nextBtn.addEventListener('click', function() {
                    let newIndex = currentReview + 1;
                    if (newIndex >= reviews.length) newIndex = 0;
                    showReview(newIndex);
                    resetAutoSlide();
                });
            }
            
            // Автопрокрутка отзывов
            startAutoSlide();
        }
    }

    function startAutoSlide() {
        slideInterval = setInterval(() => {
            if (reviews.length > 0) {
                let newIndex = currentReview + 1;
                if (newIndex >= reviews.length) newIndex = 0;
                showReview(newIndex);
            }
        }, 5000);
    }

    function resetAutoSlide() {
        if (slideInterval) {
            clearInterval(slideInterval);
            startAutoSlide();
        }
    }

    // Инициализируем слайдер при загрузке
    initSlider();

    // Обработка формы контактов
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            this.reset();
        });
    }

    // Анимация при скролле
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами для анимации
    document.querySelectorAll('.feature, .menu-item, .gallery-item, .contact-item, .special-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Кнопки в герое
    if (bookTableBtn) {
        bookTableBtn.addEventListener('click', function() {
            if (bookingModal) {
                bookingModal.style.display = 'block';
                document.body.classList.add('modal-open');
                
                // Прокручиваем модальное окно вверх при открытии
                setTimeout(() => {
                    bookingModal.scrollTop = 0;
                }, 100);
            }
        });
    }

    if (viewMenuBtn) {
        viewMenuBtn.addEventListener('click', function() {
            // Переход к меню
            document.querySelector('#menu').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Закрытие выпадающих меню при клике вне их
    document.addEventListener('click', function(e) {
        if (timeDropdown && !e.target.closest('.time-themes')) {
            timeDropdown.style.display = 'none';
        }
        if (moodDropdown && !e.target.closest('.mood-themes')) {
            moodDropdown.style.display = 'none';
        }
    });

    // Модальное окно бронирования
    if (closeModal && bookingModal) {
        closeModal.addEventListener('click', function() {
            bookingModal.style.display = 'none';
            document.body.classList.remove('modal-open');
        });
    }

    if (bookingModal) {
        bookingModal.addEventListener('click', function(e) {
            if (e.target === bookingModal) {
                bookingModal.style.display = 'none';
                document.body.classList.remove('modal-open');
            }
        });
    }

    // Закрытие по ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && bookingModal && bookingModal.style.display === 'block') {
            bookingModal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
    });

    // Обработка формы бронирования
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Собираем данные формы
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                date: document.getElementById('date').value,
                time: document.getElementById('time').value,
                guests: document.getElementById('guests').value,
                specialRequests: document.getElementById('specialRequests').value
            };
            
            // Валидация
            if (!formData.name || !formData.phone || !formData.date || !formData.time || !formData.guests) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }
            
            // Валидация телефона (простая проверка)
            const phoneRegex = /^[\+]?[7-8]?[0-9\s\-\(\)]{10,}$/;
            if (!phoneRegex.test(formData.phone.replace(/\s/g, ''))) {
                alert('Пожалуйста, введите корректный номер телефона');
                return;
            }
            
            // Здесь можно отправить данные на сервер
            console.log('Данные бронирования:', formData);
            
            // Показываем уведомление об успехе
            showBookingSuccess(formData);
            
            // Закрываем модальное окно
            setTimeout(() => {
                if (bookingModal) {
                    bookingModal.style.display = 'none';
                    document.body.classList.remove('modal-open');
                    bookingForm.reset();
                    
                    // Сбрасываем дату на завтра
                    const dateInput = document.getElementById('date');
                    if (dateInput) {
                        const tomorrow = new Date();
                        tomorrow.setDate(tomorrow.getDate() + 1);
                        dateInput.value = tomorrow.toISOString().split('T')[0];
                    }
                    
                    // Сбрасываем время
                    const timeInput = document.getElementById('time');
                    if (timeInput) {
                        const now = new Date();
                        let hours = now.getHours() + 2;
                        if (hours < 8) hours = 8;
                        if (hours >= 23) hours = 20;
                        timeInput.value = `${hours.toString().padStart(2, '0')}:00`;
                    }
                }
            }, 2000);
        });
    }

    // Функция показа уведомления об успешном бронировании
    function showBookingSuccess(data) {
        if (successMessage && bookingSuccess) {
            const formattedDate = formatDate(data.date);
            successMessage.textContent = `Ждем вас ${formattedDate} в ${data.time}`;
            bookingSuccess.classList.add('show');
            
            // Убираем уведомление через 5 секунд
            setTimeout(() => {
                bookingSuccess.classList.remove('show');
            }, 5000);
        }
    }

    // Функция форматирования даты
    function formatDate(dateString) {
        const date = new Date(dateString);
        const options = { day: 'numeric', month: 'long', weekday: 'long' };
        return date.toLocaleDateString('ru-RU', options);
    }

    // Устанавливаем минимальную дату как сегодня
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        
        // Устанавливаем разумную дату по умолчанию (сегодня + 1 день)
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        dateInput.value = tomorrow.toISOString().split('T')[0];
    }

    // Устанавливаем разумное время по умолчанию
    const timeInput = document.getElementById('time');
    if (timeInput) {
        // Устанавливаем время на 2 часа вперед от текущего, но не раньше 8 утра и не позже 23 вечера
        const now = new Date();
        let hours = now.getHours() + 2;
        if (hours < 8) hours = 8;
        if (hours >= 23) hours = 20;
        
        timeInput.value = `${hours.toString().padStart(2, '0')}:00`;
    }
});