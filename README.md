# Cafe Park Avenue — Лабораторна робота №11

> **Тема:** Розробка інтерактивних віджетів та обробка Edge Cases  
> **Дисципліна:** Технології веброзробки та дизайну  
> **Виконав:** студент групи **ПП-24** Прилуцький Денис  
> **Бізнес-тематика:** Кав'ярня-кондитерська **«Cafe Park Avenue»** (м. Монастирище, вул. Соборна, 132)  
> **Публічний репозиторій GitHub:** [https://github.com/Eraami0n/Cafe-Park-Avenue](https://github.com/Eraami0n/Cafe-Park-Avenue)  
> **Опублікований живий сайт (Vercel CI/CD):** [https://cafe-park-avenue.vercel.app/](https://cafe-park-avenue.vercel.app/)  
> **Пряме посилання на віджет:** [https://cafe-park-avenue.vercel.app/#coffee-widget](https://cafe-park-avenue.vercel.app/#coffee-widget)  

---

## ☕ Інтерактивний віджет «Конструктор авторського кавового напою» (`#coffee-widget`)

Розроблено автономний ізольований Vanilla JS віджет ([assets/js/widget.js](assets/js/widget.js)) із миттєвим перерахунком вартості й калорійності без перезавантаження сторінки.

### Параметри впливу на результат
1. **Базовий напій (`<select id="coffee-base">`)** — 6 позицій (Еспресо 45 грн – Матча-лате 95 грн).
2. **Кількість порцій (`<input type="number" id="coffee-qty" min="1" max="50">`)** — миттєва валідація на `input`.
3. **Об'єм стаканчика (`<input type="range" id="coffee-size" min="1" max="3">`)** — S (+0 грн), M (+15 грн), L (+30 грн).
4. **Тип молока (`<select id="coffee-milk">`)** — Класичне (+0 грн), Безлактозне (+15 грн), Вівсяне/Мигдалеве (+25 грн), Кокосове (+30 грн).
5. **Додаткові опції (`checkbox`)** — Додатковий шот (+25 грн), Сироп (+20 грн), Збиті вершки (+20 грн), Термостакан (+10 грн).
6. **Ім'я/побажання на стаканчику (`<input type="text" id="coffee-note" maxlength="40">`)** — XSS-безпечне прев'ю виключно через `.textContent`.

### Три рівні захисного програмування (Defensive Programming)
- **Рівень 1 (HTML5):** `type="number"`, `min="1"`, `max="50"`, `step="1"`, `maxlength="40"`, `aria-invalid`, `aria-describedby`, `role="alert"`.
- **Рівень 2 (JS Defensive Guards):** перевірка порожнього поля, `Number.isNaN`, `!Number.isFinite`, від'ємних чисел, нуля, дробових значень, переповнення (`> 50`), whitelist для `<select>`/`<input type="range">`, захист від відсутніх DOM-елементів, блокування подвійного кліку (`isSubmitting`).
- **Рівень 3 (XSS Protection):** жодного `.innerHTML` — усе виведення виконується через `.textContent`.
