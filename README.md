# Cafe Park Avenue — Лабораторна робота №12 (Фінальний реліз MVP)

[![CI/CD Production Deploy](https://github.com/Eraami0n/Cafe-Park-Avenue/actions/workflows/deploy.yml/badge.svg)](https://github.com/Eraami0n/Cafe-Park-Avenue/actions/workflows/deploy.yml)

> **Тема:** Аудит, оптимізація продуктивності та автоматизація релізу (CI/CD)  
> **Дисципліна:** Технології веброзробки та дизайну  
> **Виконав:** студент групи **ПП-24** Прилуцький Денис  
> **Бізнес-тематика:** Кав'ярня-кондитерська **«Cafe Park Avenue»** (м. Монастирище, вул. Соборна, 132)  
> **Публічний репозиторій GitHub:** [https://github.com/Eraami0n/Cafe-Park-Avenue](https://github.com/Eraami0n/Cafe-Park-Avenue)  
> **GitHub Actions CI/CD:** [https://github.com/Eraami0n/Cafe-Park-Avenue/actions](https://github.com/Eraami0n/Cafe-Park-Avenue/actions)  
> **Опублікований живий сайт (Vercel CI/CD):** [https://cafe-park-avenue.vercel.app/](https://cafe-park-avenue.vercel.app/)  

---

## ⚡ Виконані оптимізації (ЛР №12)
- **WebP-оптимізація зображень:** усі 20 графічних активів конвертовано у WebP (загальна вага зменшилася з **10,87 МБ до 0,81 МБ**, економія **92,5%**; головне LCP-зображення `hero-cake-large.webp` зменшено з **815 КБ до 24 КБ**).
- **Прискорення LCP та FCP:** додано `<link rel="preload" as="image" fetchpriority="high">` для Hero-зображення, `preconnect` для `cdn.jsdelivr.net`, асинхронне підключення некритичних стилів (`Swiper`, `Fancybox`, Google Fonts) та атрибут `defer` для всіх скриптів.
- **Стабільність макета (CLS) та Accessibility (WCAG AA):** додано явні `width`/`height` на зображення, усунуто дубльований `id="promo-video"`, посилено контраст заголовка (`text-amber-700`, 4.8:1).
- **Технічне SEO:** додано `<link rel="canonical">`, `robots.txt` та `sitemap.xml`.
- **CI/CD GitHub Actions:** створено `.github/workflows/deploy.yml` із двома джобами (`quality-audit` — перевірка синтаксису JS, SEO, WebP, XSS-захисту; `deploy` — реліз і верифікація живого домену Vercel).
