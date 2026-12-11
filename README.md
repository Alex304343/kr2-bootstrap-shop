# Верстак — интернет-магазин столов 
bootstrap версия

## Контрольная работа №2

Тема: "CSS-фреймворки: разработка интерфейса на Bootstrap или альтернативном CSS-фреймворке".

Дисциплина: "Фронтенд и бэкенд разработка", 3 семестр, 2026/2027 уч. год.

Студент: **Прищепа Александр Андреевич, ЭФБО-02-25**


GitHub Pages **https://alex304343.github.io/kr2-bootstrap-shop/**

## Описание проекта

Отдельная реализация магазина столов "Верстак" на Bootstrap. Предметная область, тексты, товары и изображения те же, что в КР №1, но вся вёрстка заново собрана на сетке и компонентах Bootstrap, а стили вынесены в `css/custom.css`.

## Используемый фреймворк

Bootstrap 5.3.8.

## Подключение Bootstrap

Bootstrap подключён **локально**, без CDN. Файлы фреймворка лежат в папке `vendor/bootstrap/`.

Используются:

- `vendor/bootstrap/css/bootstrap.min.css`;
- `vendor/bootstrap/js/bootstrap.bundle.min.js`.

Порядок подключения в `<head>`: сначала Bootstrap, затем `css/custom.css`, чтобы собственные стили могли переопределять стили фреймворка. Скрипт `bootstrap.bundle.min.js` подключён в конце `<body>`: он нужен для раскрывающегося меню, модального окна.

## Структура проекта

```
kr2-bootstrap-shop/
├── index.html
├── catalog.html
├── product.html
├── order.html
├── delivery.html
├── contacts.html
├── css/
│   └── custom.css
├── js/
│   └── main.js
├── images/
├── vendor/
│   └── bootstrap/
│       ├── css/bootstrap.min.css
│       └── js/bootstrap.bundle.min.js
├── README.md
└── .gitignore
```

## Страницы

| Страница | Что на ней |
|---|---|
| `index.html` | navbar, hero, преимущества (`#advantages`), популярные столы (`#popular`), отзывы (`#reviews`), вопросы-аккордеон (`#faq`) |
| `catalog.html` | сетка карточек с бейджами, блок фильтров на Bootstrap-формах |
| `product.html` | карусель фото, цена, badge, кнопки, вкладки с таблицами, модальное окно быстрой заявки |
| `order.html` | форма заявки на Bootstrap-компонентах, alert-сообщения |
| `delivery.html` | таблица условий доставки (дополнительная страница) |
| `contacts.html` | контакты и форма обратной связи (дополнительная страница) |

## Реализованные компоненты Bootstrap

- сетка: `container`, `row`, `col-12`, `col-md-*`, `col-lg-*`, `col-xl-4`, отступы `g-4`, `g-5`;
- `navbar` с кнопкой `navbar-toggler` и `collapse` (мобильное меню);
- `card` (товары, отзывы, фильтры, боковые блоки);
- `btn` и варианты: `btn-primary`, `btn-outline-primary`, `btn-warning`, `btn-lg`, отключённая кнопка;
- `badge`: "Хит", "Скидка", "Новинка";
- `alert`: `alert-info` на странице заявки и `alert-success` после отправки форм;
- `modal`: быстрая заявка на странице товара (`data-bs-toggle="modal"`, `data-bs-target="#quickModal"`);
- `form-control`, `form-select`, `input-group`, `form-check`, `form-label`;
- `accordion`: вопросы и ответы на главной;
- `carousel`: фотографии стола на странице товара;
- `nav-tabs` и `tab-content`: характеристики и комплектации;
- `breadcrumb`, `table` с `table-responsive`.

## Файл custom.css

Подключается после Bootstrap. В нём:

- цвета через  Bootstrap;
- шрифт заголовков;
- цвета кнопок, фокус полей, шапка таблиц, активные пункты меню и вкладок;
- hero-блок "чертёж";
- рамка и тень карточек товаров при наведении;
- sticky-блок фильтров на широких экранах.

## Самостоятельные доработки

- Bootstrap подключён локально.
- Дополнительные страницы: доставка и контакты.
- Дополнительные компоненты: accordion, carousel, tabs, breadcrumb.
- Cтиль задан через переменные Bootstrap, а не копированием компонентов.
- Адаптивность: карточки перестраиваются с трёх колонок на две и на одну.

