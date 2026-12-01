/**
 * Cafe Park Avenue — Лабораторна робота №11
 * Тема: Розробка інтерактивних віджетів та обробка Edge Cases
 * Модуль: Інтерактивний конструктор авторського торта (#cake-builder)
 * Архітектура: Ізольований Vanilla JS модуль (IIFE, нуль глобальних змінних)
 * Захисне програмування (Defensive Programming):
 *   Рівень 1 — HTML5 обмеження (min="1" max="20" step="1" maxlength="80" required, aria-*)
 *   Рівень 2 — JS-гварди (порожнє поле, NaN, Infinity, 0, від'ємні, > 20, дробові, whitelist, DOM null-check)
 *   Рівень 3 — XSS-захист (виведення виключно через .textContent, заборона .innerHTML)
 */

'use strict';

(function initCakeBuilderLiveModule() {
    const MIN_QTY = 1;
    const MAX_QTY = 20;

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

    // ========================================================
    // ЧИСТА ФУНКЦІЯ ВАЛІДАЦІЇ КІЛЬКОСТІ ТОРТІВ (DEFENSIVE GUARDS)
    // ========================================================
    function validateCakeQuantity(rawValue) {
        const trimmed = String(rawValue ?? '').trim();

        if (trimmed === '') {
            return { valid: false, value: null, error: 'Введіть кількість тортів (ціле число від 1 до 20).' };
        }

        if (!/^-?\d+([.,]\d+)?$/.test(trimmed)) {
            return { valid: false, value: null, error: 'Дозволено вводити лише цифри (наприклад, 1 або 2).' };
        }

        const num = Number(trimmed.replace(',', '.'));

        if (Number.isNaN(num) || !Number.isFinite(num)) {
            return { valid: false, value: null, error: 'Некоректне числове значення. Введіть число від 1 до 20.' };
        }

        if (num < 0) {
            return { valid: false, value: null, error: 'Кількість тортів не може бути від’ємною.' };
        }

        if (num === 0) {
            return { valid: false, value: null, error: 'Мінімальне замовлення — 1 торт.' };
        }

        if (!Number.isInteger(num)) {
            return { valid: false, value: null, error: 'Введіть ціле число тортів (дробові значення не підтримуються).' };
        }

        if (num > MAX_QTY) {
            return { valid: false, value: null, error: `Максимум для онлайн-розрахунку — ${MAX_QTY} тортів.` };
        }

        return { valid: true, value: num, error: '' };
    }

    // ========================================================
    // ЧИСТА ФУНКЦІЯ ОБЧИСЛЕННЯ ВАРТОСТІ ТОРТА (WHITELIST + FAIL-SAFE)
    // ========================================================
    function calculateCake(baseKey, creamKey, weightKey, decorKeys, qty) {
        const baseLabel = Object.prototype.hasOwnProperty.call(CAKE_BASES, baseKey)
            ? CAKE_BASES[baseKey] : CAKE_BASES.vanilla;
        const creamLabel = Object.prototype.hasOwnProperty.call(CAKE_CREAMS, creamKey)
            ? CAKE_CREAMS[creamKey] : CAKE_CREAMS['mascarpone-berries'];
        const weightInfo = Object.prototype.hasOwnProperty.call(CAKE_WEIGHTS, weightKey)
            ? CAKE_WEIGHTS[weightKey] : CAKE_WEIGHTS['1.5kg'];

        let decorPrice = 0;
        const decorLabels = [];
        (decorKeys || []).forEach((key) => {
            if (Object.prototype.hasOwnProperty.call(CAKE_DECORS, key)) {
                const item = CAKE_DECORS[key];
                decorPrice += item.price;
                decorLabels.push(`${item.label} (+${item.price} ₴)`);
            }
        });

        const unitPrice = weightInfo.price + decorPrice;
        const totalPrice = unitPrice * qty;

        if (!Number.isFinite(totalPrice) || Number.isNaN(totalPrice) || totalPrice < 0) {
            return null;
        }

        return { baseLabel, creamLabel, weightInfo, decorLabels, unitPrice, totalPrice, qty };
    }

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('cakeBuilderForm');
        const configEl = document.getElementById('cakeLiveConfig');
        const totalEl = document.getElementById('cakeLiveTotal');
        const unitEl = document.getElementById('cakeLiveUnit');
        const decorEl = document.getElementById('cakeLiveDecor');
        const textPreviewEl = document.getElementById('cakeLiveTextPreview');
        const cakeTextInput = document.getElementById('cake_text');
        const qtyInput = document.getElementById('cake_qty');
        const qtyErrorEl = document.getElementById('cakeQtyError');
        const submitBtn = document.getElementById('submitCakeBtn');

        // Fail-Safe: відсутність елементів у DOM не викликає TypeError
        if (!form || !configEl || !totalEl || !decorEl || !qtyInput) return;

        function setQtyError(msg) {
            const hasErr = Boolean(msg);
            qtyInput.setAttribute('aria-invalid', hasErr ? 'true' : 'false');
            if (hasErr) {
                qtyInput.classList.remove('border-gray-300', 'focus:border-brand-forest');
                qtyInput.classList.add('border-red-500', 'ring-2', 'ring-red-200', 'bg-red-50/40');
                if (qtyErrorEl) {
                    qtyErrorEl.textContent = msg;
                    qtyErrorEl.classList.remove('hidden');
                }
            } else {
                qtyInput.classList.remove('border-red-500', 'ring-2', 'ring-red-200', 'bg-red-50/40');
                qtyInput.classList.add('border-gray-300', 'focus:border-brand-forest');
                if (qtyErrorEl) {
                    qtyErrorEl.textContent = '';
                    qtyErrorEl.classList.add('hidden');
                }
            }
            if (submitBtn) {
                submitBtn.disabled = hasErr;
                submitBtn.setAttribute('aria-disabled', hasErr ? 'true' : 'false');
                submitBtn.classList.toggle('opacity-50', hasErr);
                submitBtn.classList.toggle('cursor-not-allowed', hasErr);
            }
        }

        function updateCakeSummary() {
            const baseInput = form.querySelector('input[name="cake_base"]:checked');
            const creamInput = form.querySelector('input[name="cake_cream"]:checked');
            const weightInput = form.querySelector('input[name="cake_weight"]:checked');
            const decorInputs = form.querySelectorAll('input[name="cake_decor"]:checked');

            const baseKey = baseInput ? baseInput.value : 'vanilla';
            const creamKey = creamInput ? creamInput.value : 'mascarpone-berries';
            const weightKey = weightInput ? weightInput.value : '1.5kg';
            const decorKeys = Array.from(decorInputs).map((cb) => cb.value);

            // Безпечне прев'ю напису виключно через .textContent (XSS-захист)
            if (textPreviewEl && cakeTextInput) {
                const trimmed = cakeTextInput.value.trim();
                textPreviewEl.textContent = trimmed !== '' ? `«${trimmed}»` : 'Без напису';
            }

            // Валідація кількості тортів (Edge Cases)
            const qtyCheck = validateCakeQuantity(qtyInput.value);
            if (!qtyCheck.valid) {
                setQtyError(qtyCheck.error);
                totalEl.textContent = '— ₴';
                if (unitEl) unitEl.textContent = 'Перевірте кількість тортів';
                return;
            }

            setQtyError('');

            const res = calculateCake(baseKey, creamKey, weightKey, decorKeys, qtyCheck.value);
            if (!res) {
                totalEl.textContent = '— ₴';
                return;
            }

            configEl.textContent = `${res.baseLabel} • ${res.creamLabel} • ${res.weightInfo.label}`;
            totalEl.textContent = `${res.totalPrice.toLocaleString('uk-UA')} ₴`;
            if (unitEl) {
                unitEl.textContent = `${res.unitPrice.toLocaleString('uk-UA')} ₴ × ${res.qty} шт.`;
            }
            decorEl.textContent = res.decorLabels.length > 0
                ? res.decorLabels.join(', ')
                : 'Без додаткового декору';
        }

        form.addEventListener('change', updateCakeSummary);
        form.addEventListener('input', updateCakeSummary);
        form.addEventListener('reset', () => {
            window.setTimeout(updateCakeSummary, 0);
        });

        // Додатковий захист при сабміті, якщо кількість невалідна
        form.addEventListener('submit', (e) => {
            const qtyCheck = validateCakeQuantity(qtyInput.value);
            if (!qtyCheck.valid) {
                e.preventDefault();
                e.stopImmediatePropagation();
                setQtyError(qtyCheck.error);
                qtyInput.focus();
            }
        }, true);

        updateCakeSummary();
    });
})();
