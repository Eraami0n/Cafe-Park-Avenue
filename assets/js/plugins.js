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
 * 4. Панель моніторингу ЛР №10 та емулятор Git / DevOps CI/CD пайплайну
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c[Park Avenue] Лабораторна робота №10: Ініціалізація динамічних плагінів...', 'color: #054a29; font-weight: bold; font-size: 13px;');

    // ========================================================
    // 1. TYPED.JS (ДИНАМІЧНИЙ ДРУК СЛОГАНІВ У СЕКЦІЇ HERO)
    // ========================================================
    const typedTarget = document.getElementById('typed-hero-text');
    let typedInstance = null;

    if (typedTarget && typeof Typed !== 'undefined') {
        try {
            typedInstance = new Typed('#typed-hero-text', {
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
                autoInsertCss: true,
                onStringTyped: (arrayPos, self) => {
                    updateTypedTelemetry(self.strings[arrayPos]);
                }
            });
            console.log('[Typed.js] Успішно ініціалізовано для #typed-hero-text');
        } catch (err) {
            console.error('[Typed.js] Помилка ініціалізації:', err);
        }
    }

    // ========================================================
    // 2. FANCYBOX V5 (МОДАЛЬНА МЕДІАГАЛЕРЕЯ ДЕСЕРТІВ ТА КАВИ)
    // ========================================================
    let fancyboxBoundCount = 0;

    if (typeof Fancybox !== 'undefined') {
        try {
            // Налаштування поведінки за замовчуванням для всіх альбомів
            Fancybox.bind('[data-fancybox]', {
                groupAll: false,
                animated: true,
                dragToClose: true,
                showClass: 'f-fadeIn',
                hideClass: 'f-fadeOut',
                // Модуль мініатюр
                Thumbs: {
                    autoStart: true,
                    type: 'classic',
                    minScreenHeight: 480
                },
                // Панель інструментів (Zoom, Fullscreen, Slideshow, Close)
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
                // Робота із зображеннями та зумом
                Images: {
                    zoom: true,
                    wheel: 'zoom',
                    initialSize: 'fit'
                },
                // Локалізація інтерфейсу українською мовою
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
                },
                on: {
                    ready: () => {
                        updateFancyboxTelemetry(true);
                    },
                    close: () => {
                        updateFancyboxTelemetry(false);
                    }
                }
            });

            fancyboxBoundCount = document.querySelectorAll('[data-fancybox]').length;
            console.log(`[Fancybox v5] Успішно прив'язано до ${fancyboxBoundCount} медіа-елементів`);
        } catch (err) {
            console.error('[Fancybox] Помилка ініціалізації:', err);
        }
    }

    // ========================================================
    // 3. SWIPER.JS V11 (ТАЧ-СЛАЙДЕР ВІДГУКІВ ГОСТЕЙ З GOOGLE MAPS)
    // ========================================================
    let reviewsSwiper = null;
    const swiperContainer = document.querySelector('.reviews-swiper');

    if (swiperContainer && typeof Swiper !== 'undefined') {
        try {
            reviewsSwiper = new Swiper('.reviews-swiper', {
                // Основні параметри каруселі
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                speed: 650,
                grabCursor: true,
                watchSlidesProgress: true,

                // Автоматичне перегортання з паузою при наведенні курсора
                autoplay: {
                    delay: 3800,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                },

                // Індикатори-пагінація
                pagination: {
                    el: '.reviews-swiper-pagination',
                    clickable: true,
                    dynamicBullets: true
                },

                // Стрілки керування вперед / назад
                navigation: {
                    nextEl: '.reviews-swiper-next',
                    prevEl: '.reviews-swiper-prev'
                },

                // Клавіатурне керування доступністю (a11y)
                keyboard: {
                    enabled: true,
                    onlyInViewport: true
                },

                // Адаптивні контрольні точки (Mobile-First Breakpoints)
                breakpoints: {
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 24
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 30
                    }
                },

                // Колбеки живого моніторингу
                on: {
                    init: function () {
                        updateSwiperTelemetry(this);
                    },
                    slideChange: function () {
                        updateSwiperTelemetry(this);
                    }
                }
            });
            console.log('[Swiper.js v11] Успішно ініціалізовано для .reviews-swiper');
        } catch (err) {
            console.error('[Swiper.js] Помилка ініціалізації:', err);
        }
    }

    // ========================================================
    // 4. ІНТЕРАКТИВНА ПАНЕЛЬ МОНІТОРИНГУ ТА СИМУЛЯТОР CI/CD
    // ========================================================
    initLab10Monitoring(typedInstance, reviewsSwiper, fancyboxBoundCount);
});

// ========================================================
// ДОПОМІЖНІ ФУНКЦІЇ ТЕЛЕМЕТРІЇ ТА ДЕМО-СИМУЛЯТОРА
// ========================================================

function updateTypedTelemetry(currentText) {
    const el = document.getElementById('telemetry-typed-text');
    if (el) {
        el.textContent = `"${currentText}"`;
    }
}

function updateSwiperTelemetry(swiper) {
    const slideIdxEl = document.getElementById('telemetry-swiper-slide');
    const stateEl = document.getElementById('telemetry-swiper-state');
    if (slideIdxEl && swiper) {
        const total = swiper.slides ? (swiper.slides.length - (swiper.loopedSlides ? swiper.loopedSlides * 2 : 0)) : 6;
        slideIdxEl.textContent = `${swiper.realIndex + 1} / ${Math.max(total, 6)}`;
    }
    if (stateEl && swiper && swiper.autoplay) {
        stateEl.textContent = swiper.autoplay.running ? 'Автоплей (активний)' : 'Пауза (hover/touch)';
    }
}

function updateFancyboxTelemetry(isOpen) {
    const el = document.getElementById('telemetry-fancybox-state');
    if (el) {
        el.textContent = isOpen ? 'Відкрито модальне вікно' : 'Очікування кліку';
        el.className = isOpen ? 'text-green-600 font-bold' : 'text-amber-600 font-bold';
    }
}

/**
 * Ініціалізація віджета тестування плагінів та терміналу Git / CI/CD
 */
function initLab10Monitoring(typed, swiper, fancyboxCount) {
    // Встановлюємо початкові дані телеметрії
    const boundEl = document.getElementById('telemetry-fancybox-count');
    if (boundEl) boundEl.textContent = `${fancyboxCount} елементів`;

    // Кнопка примусового відкриття першої галереї
    const openGalleryBtn = document.getElementById('btn-open-gallery-demo');
    if (openGalleryBtn && typeof Fancybox !== 'undefined') {
        openGalleryBtn.addEventListener('click', () => {
            Fancybox.show([
                {
                    src: 'assets/images/chocolate-cake.jpg',
                    caption: 'Фірмовий шоколадно-трюфельний торт Park Avenue з велюровим покриттям'
                },
                {
                    src: 'assets/images/kinder-bueno-cake.jpg',
                    caption: 'Святковий торт Kinder Bueno з хрусткими вафлями та горіховим праліне'
                },
                {
                    src: 'assets/images/saint-honore.jpg',
                    caption: 'Французький торт Saint-Honore із шу та карамелізованим кремом'
                },
                {
                    src: 'assets/images/caramel-croissant.jpg',
                    caption: 'Французький хрусткий круасан із солоною карамеллю'
                }
            ]);
        });
    }

    // Керування паузою/відтворенням Swiper
    const toggleAutoplayBtn = document.getElementById('btn-toggle-swiper-autoplay');
    if (toggleAutoplayBtn && swiper) {
        toggleAutoplayBtn.addEventListener('click', () => {
            if (swiper.autoplay.running) {
                swiper.autoplay.stop();
                toggleAutoplayBtn.innerHTML = '<span>▶ Відновити автоплей</span>';
                toggleAutoplayBtn.classList.remove('bg-amber-100', 'text-amber-800');
                toggleAutoplayBtn.classList.add('bg-green-100', 'text-green-800');
            } else {
                swiper.autoplay.start();
                toggleAutoplayBtn.innerHTML = '<span>⏸ Зупинити автоплей</span>';
                toggleAutoplayBtn.classList.remove('bg-green-100', 'text-green-800');
                toggleAutoplayBtn.classList.add('bg-amber-100', 'text-amber-800');
            }
            updateSwiperTelemetry(swiper);
        });
    }

    // ========================================================
    // ЕМУЛЯТОР ТЕРМІНАЛУ GIT & DEVOPS CI/CD (VERCEL PIPELINE)
    // ========================================================
    const termInput = document.getElementById('git-terminal-input');
    const termOutput = document.getElementById('git-terminal-output');
    const termForm = document.getElementById('git-terminal-form');

    if (!termInput || !termOutput || !termForm) return;

    let gitStage = 0; // 0: initial, 1: added, 2: committed, 3: pushed

    function appendTermLine(text, cssClass = 'text-stone-300') {
        const div = document.createElement('div');
        div.className = `leading-relaxed font-mono text-xs sm:text-sm ${cssClass}`;
        div.innerHTML = text;
        termOutput.appendChild(div);
        termOutput.scrollTop = termOutput.scrollHeight;
    }

    termForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawCmd = termInput.value.trim();
        if (!rawCmd) return;

        appendTermLine(`<span class="text-emerald-400">student@park-avenue:~/cafe-park-avenue$</span> ${escapeHtml(rawCmd)}`, 'text-stone-200 font-bold');
        termInput.value = '';

        const cmd = rawCmd.toLowerCase();

        if (cmd === 'clear') {
            termOutput.innerHTML = '';
            return;
        }

        if (cmd === 'help') {
            appendTermLine(`Доступні команди терміналу ЛР №10:`);
            appendTermLine(`  <span class="text-amber-300">git status</span>          — статус гілки та змінених файлів`);
            appendTermLine(`  <span class="text-amber-300">git add .</span>           — індексація змін (HTML, JS, CSS)`);
            appendTermLine(`  <span class="text-amber-300">git commit -m "..."</span> — створення коміту за стандартом`);
            appendTermLine(`  <span class="text-amber-300">git push origin main</span>— надсилання до GitHub та запуск Vercel CI/CD`);
            appendTermLine(`  <span class="text-amber-300">cicd status</span>         — перевірка Edge Network Vercel`);
            appendTermLine(`  <span class="text-amber-300">clear</span>               — очистити екран терміналу`);
            return;
        }

        if (cmd === 'git status') {
            if (gitStage === 0) {
                appendTermLine(`On branch main\nYour branch is up to date with 'origin/main'.\n\nChanges not staged for commit:`);
                appendTermLine(`  <span class="text-rose-400">modified:   index.html (додано Typed.js, Swiper, Fancybox)</span>`);
                appendTermLine(`  <span class="text-rose-400">modified:   assets/js/plugins.js (об'єкти конфігурації)</span>`);
                appendTermLine(`  <span class="text-rose-400">modified:   README.md (документація ЛР №10)</span>`);
                appendTermLine(`\nno changes added to commit (use "git add ." to update)`);
            } else if (gitStage === 1) {
                appendTermLine(`On branch main\nChanges to be committed:`);
                appendTermLine(`  <span class="text-emerald-400">modified:   index.html</span>`);
                appendTermLine(`  <span class="text-emerald-400">modified:   assets/js/plugins.js</span>`);
                appendTermLine(`  <span class="text-emerald-400">modified:   README.md</span>`);
            } else {
                appendTermLine(`On branch main\nYour branch is up to date with 'origin/main'.\nnothing to commit, working tree clean`, 'text-emerald-300');
            }
            return;
        }

        if (cmd.startsWith('git add')) {
            gitStage = 1;
            appendTermLine(`[OK] Всі змінені файли успішно індексовано у staged area (git add .)`, 'text-emerald-400');
            return;
        }

        if (cmd.startsWith('git commit')) {
            if (gitStage < 1) {
                appendTermLine(`Помилка: нічого не додано для коміту. Спочатку виконайте "git add ."`, 'text-rose-400');
                return;
            }
            gitStage = 2;
            const match = rawCmd.match(/-m\s+["'](.+?)["']/i);
            const msg = match ? match[1] : 'feat: інтегровано Swiper.js, Fancybox та Typed.js через CDN';
            appendTermLine(`[main e10a7b4] ${escapeHtml(msg)}`, 'text-stone-300 font-bold');
            appendTermLine(` 3 files changed, 280 insertions(+), 35 deletions(-)`);
            appendTermLine(` create mode 100644 assets/js/plugins.js`);
            return;
        }

        if (cmd.startsWith('git push')) {
            if (gitStage < 2) {
                appendTermLine(`Попередження: виконано синхронізацію з origin/main (everything up-to-date).`, 'text-amber-300');
            }
            appendTermLine(`Enumerating objects: 9, done.`);
            appendTermLine(`Counting objects: 100% (9/9), done.`);
            appendTermLine(`Delta compression using up to 16 threads`);
            appendTermLine(`Compressing objects: 100% (6/6), done.`);
            appendTermLine(`Writing objects: 100% (6/6), 4.12 KiB | 4.12 MiB/s, done.`);
            appendTermLine(`Total 6 (delta 3), reused 0 (delta 0), pack-reused 0`);
            appendTermLine(`To https://github.com/Eraami0n/Cafe-Park-Avenue.git`);
            appendTermLine(`   3f73ded..e10a7b4  main -> main`);
            appendTermLine(`\n<span class="text-sky-400 font-bold">⚡ [Vercel CI/CD Pipeline]:</span> Зафіксовано git push у гілку main!`);
            appendTermLine(`   → Крок 1/3: Cloning repository Eraami0n/Cafe-Park-Avenue... Done (0.4s)`);
            appendTermLine(`   → Крок 2/3: Checking HTML5 semantics & CDN bundle integrity... Passed`);
            appendTermLine(`   → Крок 3/3: Deploying outputs to global Edge Network... Done (1.2s)`);
            appendTermLine(`🚀 <span class="text-emerald-400 font-bold">Production deployment Ready:</span> <a href="https://cafe-park-avenue.vercel.app/" target="_blank" class="text-amber-300 underline font-bold">https://cafe-park-avenue.vercel.app/</a>`, 'text-emerald-300');
            gitStage = 0;
            return;
        }

        if (cmd === 'cicd status') {
            appendTermLine(`[Vercel Edge Network Status]:`);
            appendTermLine(`  Environment: Production (Edge CDN)`);
            appendTermLine(`  Domains: cafe-park-avenue.vercel.app (Active, SSL Let's Encrypt)`);
            appendTermLine(`  Regions: fra1 (Frankfurt), cdg1 (Paris), waw1 (Warsaw)`);
            appendTermLine(`  Status: 100% Operational | Latency: 22ms | HTTP/3 QUIC: Enabled`);
            return;
        }

        appendTermLine(`bash: ${escapeHtml(rawCmd)}: command not found. Введіть <span class="text-amber-300">help</span> для списку команд.`, 'text-rose-400');
    });
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;');
}
