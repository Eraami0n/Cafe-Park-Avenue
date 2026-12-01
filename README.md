# Cafe Park Avenue — Лабораторна робота №11

> **Тема:** Розробка інтерактивних віджетів та обробка Edge Cases  
> **Дисципліна:** Технології веброзробки та дизайну  
> **Виконав:** студент групи **ПП-24** Прилуцький Денис  
> **Бізнес-тематика:** Кав'ярня-кондитерська **«Cafe Park Avenue»** (м. Монастирище, вул. Соборна, 132)  
> **Публічний репозиторій GitHub:** [https://github.com/Eraami0n/Cafe-Park-Avenue](https://github.com/Eraami0n/Cafe-Park-Avenue)  
> **Опублікований живий сайт (Vercel CI/CD):** [https://cafe-park-avenue.vercel.app/](https://cafe-park-avenue.vercel.app/)  
> **Пряме посилання на віджет:** [https://cafe-park-avenue.vercel.app/#cake-builder](https://cafe-park-avenue.vercel.app/#cake-builder)  

---

## 🎂 Інтерактивний віджет «Конструктор авторського торта» (`#cake-builder`)

Реалізовано автономний ізольований Vanilla JS віджет ([assets/js/widget.js](assets/js/widget.js)) із миттєвим перерахунком вартості, конфігурації та прев'ю напису в реальному часі без перезавантаження сторінки.

### Параметри впливу на результат
1. **Основа бісквіта (`radio`, `cake_base`)** — Ванільний, Шоколадний Callebaut, Морквяно-горіховий, Червоний оксамит.
2. **Крем та начинка (`radio`, `cake_cream`)** — Маскарпоне & Ягоди, Карамель & Фундук, Фісташка & Малина.
3. **Вага та розмір (`radio`, `cake_weight`)** — 1.5 кг (1 100 ₴), 2.5 кг (1 750 ₴), 4.0 кг (2 800 ₴).
4. **Декор та оздоблення (`checkbox`, `cake_decor`)** — Свіжі ягоди (+180 ₴), Французькі макарони (+140 ₴), Харчове золото (+90 ₴), Свічки (+50 ₴).
5. **Кількість тортів (`<input type="number" id="cake_qty" min="1" max="20">`)** — миттєва валідація на `input` із захистом від усіх числових Edge Cases.
6. **Напис на шоколадній табличці (`<input type="text" id="cake_text">`)** — живе XSS-безпечне прев'ю виключно через `.textContent`.

### Три рівні захисного програмування (Defensive Programming)
- **Рівень 1 (HTML5):** `type="number"`, `min="1"`, `max="20"`, `step="1"`, `maxlength="80"`, `aria-invalid`, `aria-describedby`, `role="alert"`.
- **Рівень 2 (JS Defensive Guards):** перевірка порожнього поля, `Number.isNaN`, `!Number.isFinite`, `0`, від'ємних чисел, дробових значень, переповнення (`> 20`), whitelist для опцій, null-check для DOM-елементів.
- **Рівень 3 (XSS Protection):** жодного `.innerHTML` — усе виведення виконується через `.textContent`.
