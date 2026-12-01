/**
 * Cafe Park Avenue — Лабораторна робота №10
 * Тема: Інтеграція динамічних медіакомпонентів та JS-бібліотек
 * Бізнес-тематика: Кав'ярня-кондитерська «Cafe Park Avenue» (м. Монастирище)
 * Виконав: Прилуцький Денис (група ПП-24)
 * Репозиторій: https://github.com/Eraami0n/Cafe-Park-Avenue
 *
 * Інтегровані бібліотеки (Vanilla JS через jsDelivr CDN):
 * 1. Typed.js v2.0.12 — динамічна друкована анімація рекламних слоганів у Hero
 * 2. Fancybox v5 (@fancyapps/ui@5.0) — інтерактивна модальна медіагалерея десертів із зумом
 * 3. Swiper.js v11 — адаптивний тач-слайдер відгуків гостей з автопрокруткою та брейкпоінтами
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // ========================================================
    // 1. TYPED.JS (ДИНАМІЧНИЙ ДРУК СЛОГАНІВ У СЕКЦІЇ HERO)
    // ========================================================
    const typedTarget = document.getElementById('typed-hero-text');

    if (typedTarget && typeof Typed !== 'undefined') {
        try {
            new Typed('#typed-hero-text', {
                strings: [
                    'Авторські торти на замовлення',
                    'Свіжообсмажена specialty кава',
                    'Ніжні французькі круасани',
                    'Еклерна колекція ручної роботи',
                    'Затишна атмосфера у серці парку',
                    'Незрівнянні десерти з натуральних ягід'
                ],
                typeSpeed: 55,         // швидкість друку символу (мс)
                backSpeed: 30,         // швидкість видалення символу (мс)
                backDelay: 2200,       // пауза перед стиранням тексту (мс)
                startDelay: 400,       // початкова затримка перед стартом (мс)
                loop: true,            // нескінченне зациклення
                loopCount: Infinity,
                showCursor: true,      // показ миготливого курсора
                cursorChar: '|',
                autoInsertCss: true
            });
        } catch (err) {
            console.error('[Typed.js] Помилка ініціалізації:', err);
        }
    }

    // ========================================================
    // 2. FANCYBOX V5 (МОДАЛЬНА МЕДІАГАЛЕРЕЯ ДЕСЕРТІВ ТА КАВИ)
    // ========================================================
    if (typeof Fancybox !== 'undefined') {
        try {
            Fancybox.bind('[data-fancybox]', {
                groupAll: false,
                animated: true,
                dragToClose: true,
                showClass: 'f-fadeIn',
                hideClass: 'f-fadeOut',
                Thumbs: {
                    autoStart: true,
                    type: 'classic',
                    minScreenHeight: 480
                },
                Toolbar: {
                    display: {
                        left: ['infobar'],
                        middle: [
                            'zoomIn',
                            'zoomOut',
                            'toggle1to1',
                            'rotateCCW',
                            'rotateCW',
                            'flipX',
                            'flipY'
                        ],
                        right: ['slideshow', 'thumbs', 'fullscreen', 'close']
                    }
                },
                Images: {
                    zoom: true,
                    wheel: 'zoom',
                    initialSize: 'fit'
                },
                l10n: {
                    CLOSE: 'Закрити (Esc)',
                    NEXT: 'Наступне зображення',
                    PREV: 'Попереднє зображення',
                    MODAL: 'Ви можете закрити це модальне вікно натиснувши Esc',
                    ERROR: 'Не вдалося завантажити зображення',
                    IMAGE_ERROR: 'Зображення не знайдено',
                    ELEMENT_NOT_FOUND: 'HTML-елемент не знайдено',
                    AJAX_NOT_FOUND: 'Помилка завантаження ресурсу',
                    AJAX_FORBIDDEN: 'Доступ заборонено',
                    IFRAME_ERROR: 'Помилка завантаження фрейму',
                    TOGGLE_ZOOM: 'Збільшити / зменшити',
                    TOGGLE_THUMBS: 'Мініатюри',
                    TOGGLE_SLIDESHOW: 'Слайдшоу',
                    TOGGLE_FULLSCREEN: 'На весь екран',
                    DOWNLOAD: 'Завантажити'
                }
            });
        } catch (err) {
            console.error('[Fancybox] Помилка ініціалізації:', err);
        }
    }

    // ========================================================
    // 3. SWIPER.JS V11 (ТАЧ-СЛАЙДЕР ВІДГУКІВ ГОСТЕЙ З GOOGLE MAPS)
    // ========================================================
    const swiperContainer = document.querySelector('.reviews-swiper');

    if (swiperContainer && typeof Swiper !== 'undefined') {
        try {
            new Swiper('.reviews-swiper', {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                speed: 650,
                grabCursor: true,
                watchSlidesProgress: true,

                autoplay: {
                    delay: 3800,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                },

                pagination: {
                    el: '.reviews-swiper-pagination',
                    clickable: true,
                    dynamicBullets: true
                },

                navigation: {
                    nextEl: '.reviews-swiper-next',
                    prevEl: '.reviews-swiper-prev'
                },

                keyboard: {
                    enabled: true,
                    onlyInViewport: true
                },

                breakpoints: {
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 24
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30
                    }
                }
            });
        } catch (err) {
            console.error('[Swiper.js] Помилка ініціалізації:', err);
        }
    }
});
