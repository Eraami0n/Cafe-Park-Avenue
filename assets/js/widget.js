/**
 * Cafe Park Avenue — Лабораторна робота №11
 * Тема: Розробка інтерактивних віджетів та обробка Edge Cases
 * Модуль: Конструктор авторського кавового напою (#coffee-widget)
 * Архітектура: Ізольований Vanilla JS модуль (IIFE, нуль глобальних змінних)
 * Захисне програмування (Defensive Programming):
 *   Рівень 1 — HTML5 обмеження (min, max, step, maxlength, required, aria-*)
 *   Рівень 2 — JS-гварди (NaN, Infinity, <= 0, > 50, дробові, порожні поля, whitelist select, DOM null-check, double-click lock)
 *   Рівень 3 — XSS-захист (виведення виключно через .textContent, заборона .innerHTML)
 */

'use strict';

(function initCoffeeWidgetModule() {
    // ========================================================
    // 1. БІЗНЕС-ПРАВИЛА ТА ТАБЛИЦЯ ТАРИФІВ (WHITELIST)
    // ========================================================
    const MIN_QTY = 1;
    const MAX_QTY = 50;
    const MAX_NOTE_LEN = 40;

    const BASE_DRINKS = Object.freeze({
        espresso:   { label: 'Еспресо',      price: 45, kcal: 10 },
        americano:  { label: 'Американо',    price: 55, kcal: 15 },
        cappuccino: { label: 'Капучино',     price: 70, kcal: 120 },
        latte:      { label: 'Лате',         price: 75, kcal: 165 },
        raf:        { label: 'Раф-кава',     price: 90, kcal: 240 },
        matcha:     { label: 'Матча-лате',   price: 95, kcal: 145 }
    });

    const CUP_SIZES = Object.freeze({
        1: { code: 'S', ml: 200, price: 0,  kcal: 0 },
        2: { code: 'M', ml: 300, price: 15, kcal: 45 },
        3: { code: 'L', ml: 400, price: 30, kcal: 90 }
    });

    const MILK_TYPES = Object.freeze({
        classic:     { label: 'Класичне фермерське', price: 0,  kcal: 0 },
        lactosefree: { label: 'Безлактозне',         price: 15, kcal: -10 },
        oat:         { label: 'Вівсяне / Мигдалеве', price: 25, kcal: -20 },
        coconut:     { label: 'Кокосове',            price: 30, kcal: 15 }
    });

    const EXTRAS_CATALOG = Object.freeze({
        shot:  { label: 'Додатковий шот еспресо', price: 25, kcal: 10 },
        syrup: { label: 'Крафтовий сироп',        price: 20, kcal: 65 },
        cream: { label: 'Збиті вершки',           price: 20, kcal: 85 },
        cup:   { label: 'Термостакан із собою',   price: 10, kcal: 0 }
    });

    // ========================================================
    // 2. ЧИСТА ФУНКЦІЯ ВАЛІДАЦІЇ КІЛЬКОСТІ (DEFENSIVE GUARDS)
    // ========================================================
    function validateQuantity(rawValue) {
        const trimmed = String(rawValue ?? '').trim();

        if (trimmed === '') {
            return {
                valid: false,
                value: null,
                error: 'Введіть кількість порцій (ціле число від 1 до 50).'
            };
        }

        // Захист від спецсимволів, літер та експоненційного запису (наприклад "1e5", "abc")
        if (!/^-?\d+([.,]\d+)?$/.test(trimmed)) {
            return {
                valid: false,
                value: null,
                error: 'Дозволено вводити лише цифри (наприклад, 1, 2 або 5).'
            };
        }

        const normalized = trimmed.replace(',', '.');
        const num = Number(normalized);

        if (Number.isNaN(num) || !Number.isFinite(num)) {
            return {
                valid: false,
                value: null,
                error: 'Некоректне числове значення. Введіть число від 1 до 50.'
            };
        }

        if (num < 0) {
            return {
                valid: false,
                value: null,
                error: 'Кількість порцій не може бути від’ємною. Введіть число від 1 до 50.'
            };
        }

        if (num === 0) {
            return {
                valid: false,
                value: null,
                error: 'Мінімальне замовлення — 1 порція.'
            };
        }

        if (!Number.isInteger(num)) {
            return {
                valid: false,
                value: null,
                error: 'Введіть ціле число порцій (дробові значення, як-от 2.5, не підтримуються).'
            };
        }

        if (num > MAX_QTY) {
            return {
                valid: false,
                value: null,
                error: `Максимальна кількість для онлайн-розрахунку — ${MAX_QTY} порцій. Для більшого кейтерингу скористайтеся формою зворотного зв’язку.`
            };
        }

        return { valid: true, value: num, error: '' };
    }

    // ========================================================
    // 3. ЧИСТА ФУНКЦІЯ ОБЧИСЛЕННЯ ВАРТОСТІ ТА КАЛОРІЙНОСТІ
    // ========================================================
    function calculateDrink(params) {
        // Whitelist-захист від підміни значень select/range у DevTools
        const base = Object.prototype.hasOwnProperty.call(BASE_DRINKS, params.baseKey)
            ? BASE_DRINKS[params.baseKey]
            : BASE_DRINKS.cappuccino;

        const sizeInt = parseInt(params.sizeKey, 10);
        const size = Object.prototype.hasOwnProperty.call(CUP_SIZES, sizeInt)
            ? CUP_SIZES[sizeInt]
            : CUP_SIZES[2];

        const milk = Object.prototype.hasOwnProperty.call(MILK_TYPES, params.milkKey)
            ? MILK_TYPES[params.milkKey]
            : MILK_TYPES.classic;

        let extrasPrice = 0;
        let extrasKcal = 0;
        const activeExtras = [];

        Object.keys(EXTRAS_CATALOG).forEach((key) => {
            if (params.extras && params.extras[key] === true) {
                extrasPrice += EXTRAS_CATALOG[key].price;
                extrasKcal += EXTRAS_CATALOG[key].kcal;
                activeExtras.push(EXTRAS_CATALOG[key].label);
            }
        });

        const unitPrice = base.price + size.price + milk.price + extrasPrice;
        const unitKcal = Math.max(0, base.kcal + size.kcal + milk.kcal + extrasKcal);
        const totalPrice = unitPrice * params.qty;

        // Додатковий Fail-Safe гвард результату
        if (!Number.isFinite(totalPrice) || Number.isNaN(totalPrice) || totalPrice < 0) {
            return null;
        }

        return {
            base,
            size,
            milk,
            activeExtras,
            unitPrice,
            unitKcal,
            totalPrice,
            qty: params.qty
        };
    }

    // ========================================================
    // 4. ІНІЦІАЛІЗАЦІЯ DOM ТА ПРИВ'ЯЗКА ПОДІЙ (ISOLATED INSTANCE)
    // ========================================================
    function mountCoffeeWidget(root) {
        if (!root) return;

        // Безпечний пошук усіх DOM-елементів всередині конкретного контейнера
        const qtyInput = root.querySelector('#coffee-qty');
        const baseSelect = root.querySelector('#coffee-base');
        const sizeRange = root.querySelector('#coffee-size');
        const sizeDisplay = root.querySelector('#coffee-size-display');
        const milkSelect = root.querySelector('#coffee-milk');
        const noteInput = root.querySelector('#coffee-note');

        const optShot = root.querySelector('#coffee-opt-shot');
        const optSyrup = root.querySelector('#coffee-opt-syrup');
        const optCream = root.querySelector('#coffee-opt-cream');
        const optCup = root.querySelector('#coffee-opt-cup');

        const qtyErrorEl = root.querySelector('#coffee-qty-error');
        const noteCounterEl = root.querySelector('#coffee-note-counter');
        const totalPriceEl = root.querySelector('#coffee-total-price');
        const unitPriceEl = root.querySelector('#coffee-unit-price');
        const kcalEl = root.querySelector('#coffee-kcal');
        const summaryDrinkEl = root.querySelector('#coffee-summary-drink');
        const summaryExtrasEl = root.querySelector('#coffee-summary-extras');
        const cupPreviewEl = root.querySelector('#coffee-cup-preview');
        const statusBannerEl = root.querySelector('#coffee-status-banner');

        const orderBtn = root.querySelector('#coffee-order-btn');
        const resetBtn = root.querySelector('#coffee-reset-btn');

        // Fail-Safe: якщо критичні елементи видалені з DOM, не падаємо з TypeError
        if (!qtyInput || !baseSelect || !sizeRange || !milkSelect || !totalPriceEl) {
            return;
        }

        let isSubmitting = false;

        function setQtyErrorState(errorMessage) {
            const hasError = Boolean(errorMessage);
            qtyInput.setAttribute('aria-invalid', hasError ? 'true' : 'false');

            if (hasError) {
                qtyInput.classList.remove('border-[#d8cfc2]', 'focus:border-brand-forest', 'focus:ring-brand-forest/20');
                qtyInput.classList.add('border-red-500', 'ring-2', 'ring-red-200', 'bg-red-50/40');
                if (qtyErrorEl) {
                    qtyErrorEl.textContent = errorMessage;
                    qtyErrorEl.classList.remove('hidden');
                }
            } else {
                qtyInput.classList.remove('border-red-500', 'ring-2', 'ring-red-200', 'bg-red-50/40');
                qtyInput.classList.add('border-[#d8cfc2]', 'focus:border-brand-forest', 'focus:ring-brand-forest/20');
                if (qtyErrorEl) {
                    qtyErrorEl.textContent = '';
                    qtyErrorEl.classList.add('hidden');
                }
            }
        }

        function updateOrderButtonState(isValid) {
            if (!orderBtn) return;
            const shouldDisable = !isValid || isSubmitting;
            orderBtn.disabled = shouldDisable;
            orderBtn.setAttribute('aria-disabled', shouldDisable ? 'true' : 'false');
            if (shouldDisable) {
                orderBtn.classList.add('opacity-50', 'cursor-not-allowed');
            } else {
                orderBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            }
        }

        function updateWidget() {
            // 1. Оновлення підпису повзунка об'єму
            const sizeInt = parseInt(sizeRange.value, 10);
            const activeSize = Object.prototype.hasOwnProperty.call(CUP_SIZES, sizeInt)
                ? CUP_SIZES[sizeInt]
                : CUP_SIZES[2];
            if (sizeDisplay) {
                sizeDisplay.textContent = `${activeSize.code} (${activeSize.ml} мл, +${activeSize.price} грн)`;
            }

            // 2. Оновлення безпечного прев'ю підпису на стаканчику (XSS-захист через .textContent)
            if (noteInput) {
                const safeNote = noteInput.value.slice(0, MAX_NOTE_LEN);
                if (noteInput.value.length > MAX_NOTE_LEN) {
                    noteInput.value = safeNote;
                }
                if (noteCounterEl) {
                    noteCounterEl.textContent = `${safeNote.length} / ${MAX_NOTE_LEN}`;
                }
                if (cupPreviewEl) {
                    const trimmedNote = safeNote.trim();
                    cupPreviewEl.textContent = trimmedNote !== ''
                        ? trimmedNote
                        : 'Для особливого настрою';
                }
            }

            // 3. Валідація кількості порцій
            const qtyCheck = validateQuantity(qtyInput.value);
            if (!qtyCheck.valid) {
                setQtyErrorState(qtyCheck.error);
                totalPriceEl.textContent = '— грн';
                if (unitPriceEl) unitPriceEl.textContent = 'Перевірте кількість порцій';
                if (kcalEl) kcalEl.textContent = '— ккал';
                updateOrderButtonState(false);
                return;
            }

            setQtyErrorState('');

            // 4. Розрахунок за чистою бізнес-функцією
            const result = calculateDrink({
                baseKey: baseSelect.value,
                sizeKey: sizeRange.value,
                milkKey: milkSelect.value,
                qty: qtyCheck.value,
                extras: {
                    shot:  Boolean(optShot && optShot.checked),
                    syrup: Boolean(optSyrup && optSyrup.checked),
                    cream: Boolean(optCream && optCream.checked),
                    cup:   Boolean(optCup && optCup.checked)
                }
            });

            if (!result) {
                totalPriceEl.textContent = '— грн';
                updateOrderButtonState(false);
                return;
            }

            // 5. Безпечний рендеринг результатів (тільки .textContent)
            totalPriceEl.textContent = `${result.totalPrice.toLocaleString('uk-UA')} грн`;
            if (unitPriceEl) {
                unitPriceEl.textContent = `${result.unitPrice} грн × ${result.qty} шт.`;
            }
            if (kcalEl) {
                kcalEl.textContent = `~${result.unitKcal} ккал / порція`;
            }
            if (summaryDrinkEl) {
                summaryDrinkEl.textContent = `${result.base.label} ${result.size.code} (${result.size.ml} мл) • ${result.milk.label}`;
            }
            if (summaryExtrasEl) {
                summaryExtrasEl.textContent = result.activeExtras.length > 0
                    ? result.activeExtras.join(', ')
                    : 'Без додаткових опцій';
            }

            updateOrderButtonState(true);
        }

        // Прив'язка слухачів подій (миттєвий перерахунок на input та change)
        qtyInput.addEventListener('input', updateWidget);
        qtyInput.addEventListener('blur', updateWidget);
        baseSelect.addEventListener('change', updateWidget);
        sizeRange.addEventListener('input', updateWidget);
        sizeRange.addEventListener('change', updateWidget);
        milkSelect.addEventListener('change', updateWidget);

        if (noteInput) {
            noteInput.addEventListener('input', updateWidget);
        }

        [optShot, optSyrup, optCream, optCup].forEach((cb) => {
            if (cb) cb.addEventListener('change', updateWidget);
        });

        // Кнопка скидання параметрів
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                qtyInput.value = '1';
                baseSelect.value = 'cappuccino';
                sizeRange.value = '2';
                milkSelect.value = 'classic';
                if (noteInput) noteInput.value = '';
                [optShot, optSyrup, optCream, optCup].forEach((cb) => {
                    if (cb) cb.checked = false;
                });
                if (statusBannerEl) {
                    statusBannerEl.classList.add('hidden');
                    statusBannerEl.textContent = '';
                }
                updateWidget();
            });
        }

        // Захист від подвійного кліку (Double-Click / Race Condition Guard)
        if (orderBtn) {
            orderBtn.addEventListener('click', () => {
                if (isSubmitting) return;

                const qtyCheck = validateQuantity(qtyInput.value);
                if (!qtyCheck.valid) {
                    setQtyErrorState(qtyCheck.error);
                    qtyInput.focus();
                    return;
                }

                isSubmitting = true;
                updateOrderButtonState(false);

                const originalText = orderBtn.textContent;
                orderBtn.textContent = 'Оформлення...';

                const result = calculateDrink({
                    baseKey: baseSelect.value,
                    sizeKey: sizeRange.value,
                    milkKey: milkSelect.value,
                    qty: qtyCheck.value,
                    extras: {
                        shot:  Boolean(optShot && optShot.checked),
                        syrup: Boolean(optSyrup && optSyrup.checked),
                        cream: Boolean(optCream && optCream.checked),
                        cup:   Boolean(optCup && optCup.checked)
                    }
                });

                window.setTimeout(() => {
                    if (statusBannerEl && result) {
                        const noteText = noteInput && noteInput.value.trim()
                            ? ` Підпис на стаканчику: «${noteInput.value.trim()}».`
                            : '';
                        statusBannerEl.textContent =
                            `Замовлення прийнято: ${result.base.label} ${result.size.code} (${result.qty} шт.) на суму ${result.totalPrice.toLocaleString('uk-UA')} грн.${noteText} Чекаємо вас у Cafe Park Avenue!`;
                        statusBannerEl.classList.remove('hidden');
                    }
                    isSubmitting = false;
                    orderBtn.textContent = originalText;
                    updateWidget();
                }, 450);
            });
        }

        // Початкова ініціалізація значень при завантаженні
        updateWidget();
    }

    document.addEventListener('DOMContentLoaded', () => {
        const widgets = document.querySelectorAll('[data-coffee-widget]');
        widgets.forEach(mountCoffeeWidget);
    });
})();

// ========================================================
// ЖИВИЙ КАЛЬКУЛЯТОР ДЛЯ КОНСТРУКТОРА ТОРТА (#cakeBuilderForm)
// Ізольований модуль без глобальних змінних та з XSS-захистом (.textContent)
// ========================================================
(function initCakeBuilderLiveModule() {
    const CAKE_BASES = Object.freeze({
        vanilla:      'Ванільний бісквіт',
        chocolate:    'Шоколадний Callebaut',
        carrot:       'Морквяно-горіховий',
        'red-velvet': 'Червоний оксамит'
    });

    const CAKE_CREAMS = Object.freeze({
        'mascarpone-berries':  'Маскарпоне & Ягоди',
        'salted-caramel':      'Карамель & Фундук',
        'pistachio-raspberry': 'Фісташка & Малина'
    });

    const CAKE_WEIGHTS = Object.freeze({
        '1.5kg': { label: '1.5 кг (6–8 осіб)',     price: 1100 },
        '2.5kg': { label: '2.5 кг (12–15 гостей)', price: 1750 },
        '4.0kg': { label: '4.0 кг (20–25 гостей)', price: 2800 }
    });

    const CAKE_DECORS = Object.freeze({
        berries:  { label: 'Свіжі ягоди',            price: 180 },
        macarons: { label: 'Французькі макарони',    price: 140 },
        gold:     { label: 'Харчове золото',         price: 90 },
        candles:  { label: 'Набір святкових свічок', price: 50 }
    });

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('cakeBuilderForm');
        const configEl = document.getElementById('cakeLiveConfig');
        const totalEl = document.getElementById('cakeLiveTotal');
        const decorEl = document.getElementById('cakeLiveDecor');
        const textPreviewEl = document.getElementById('cakeLiveTextPreview');
        const cakeTextInput = document.getElementById('cake_text');

        if (!form || !configEl || !totalEl || !decorEl) return;

        function updateCakeSummary() {
            const baseInput = form.querySelector('input[name="cake_base"]:checked');
            const creamInput = form.querySelector('input[name="cake_cream"]:checked');
            const weightInput = form.querySelector('input[name="cake_weight"]:checked');
            const decorInputs = form.querySelectorAll('input[name="cake_decor"]:checked');

            const baseKey = baseInput ? baseInput.value : 'vanilla';
            const creamKey = creamInput ? creamInput.value : 'mascarpone-berries';
            const weightKey = weightInput ? weightInput.value : '1.5kg';

            const baseLabel = Object.prototype.hasOwnProperty.call(CAKE_BASES, baseKey)
                ? CAKE_BASES[baseKey] : CAKE_BASES.vanilla;
            const creamLabel = Object.prototype.hasOwnProperty.call(CAKE_CREAMS, creamKey)
                ? CAKE_CREAMS[creamKey] : CAKE_CREAMS['mascarpone-berries'];
            const weightInfo = Object.prototype.hasOwnProperty.call(CAKE_WEIGHTS, weightKey)
                ? CAKE_WEIGHTS[weightKey] : CAKE_WEIGHTS['1.5kg'];

            let decorPrice = 0;
            const decorLabels = [];
            decorInputs.forEach((cb) => {
                if (Object.prototype.hasOwnProperty.call(CAKE_DECORS, cb.value)) {
                    const item = CAKE_DECORS[cb.value];
                    decorPrice += item.price;
                    decorLabels.push(`${item.label} (+${item.price} ₴)`);
                }
            });

            const totalPrice = weightInfo.price + decorPrice;

            // Безпечний рендеринг виключно через .textContent (XSS-захист)
            configEl.textContent = `${baseLabel} • ${creamLabel} • ${weightInfo.label}`;
            totalEl.textContent = `${totalPrice.toLocaleString('uk-UA')} ₴`;
            decorEl.textContent = decorLabels.length > 0 ? decorLabels.join(', ') : 'Без додаткового декору';

            if (textPreviewEl && cakeTextInput) {
                const trimmed = cakeTextInput.value.trim();
                textPreviewEl.textContent = trimmed !== '' ? `«${trimmed}»` : 'Без напису';
            }
        }

        form.addEventListener('change', updateCakeSummary);
        form.addEventListener('input', updateCakeSummary);
        form.addEventListener('reset', () => {
            window.setTimeout(updateCakeSummary, 0);
        });

        updateCakeSummary();
    });
})();
