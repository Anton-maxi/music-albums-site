# Словник полів моделі альбому

Словник започатковано в ЛР4 (форми адміністрування), у ЛР8 перенесено з README.md у цей файл і доповнено полями для рендеру каталогу з даних (`js/data.js`). Назви полів однакові у формах, у модулі даних і надалі в JSON з API.

## Поля альбому

| name | Тип даних | Елемент керування | Обмеження | Де показується |
|---|---|---|---|---|
| id | рядок | (не редагується) | унікальний, латиниця й цифри, напр. `a1` | `data-id` картки, параметр `?id=` сторінки деталей |
| title | рядок | input text | required, minlength 1, maxlength 100 | назва картки, `<h1>`, `document.title` |
| artist | рядок | input text + datalist | required, maxlength 80 | картка, характеристики |
| albumCode | рядок | input text | required, pattern [A-Z]{3}-[0-9]{3} | характеристики |
| genre | рядок (перелік) | select | required; rock, electronic, hip-hop, jazz, folk (з ЛР9; поки без альбомів) | бейдж жанру (`data-genre`) |
| releaseYear | ціле число | input number | required, min 1900, max 2026, step 1 | `<time datetime="РРРР">` |
| trackCount | ціле число | input number | required, min 1, max 100, step 1 | кількість треків |
| keyTrack | рядок | input text | maxlength 100 | картка, характеристики |
| addedAt | дата | input date | min 2024-01-01, max 2027-12-31; формат РРРР-ММ-ДД | `<time datetime>` + `formatDate` |
| coverFile | файл / рядок | input file | accept .jpg, .jpeg, .png, .webp, .avif; у даних шлях до повної обкладинки | `src`, `srcset` |
| description | рядок | textarea | maxlength 500 | розгорнутий опис картки, сторінка деталей |
| isOriginal | так/ні | input checkbox | без обмежень | позначка «Оригінал / Перевидання» |

## Нові поля (ЛР8)

| name | Тип даних | Елемент керування | Обмеження | Де показується |
|---|---|---|---|---|
| coverSmall | рядок | (генерується з coverFile) | шлях до копії шириною 300 px | `srcset` (300w) |
| coverWidth | ціле число | (з файлу) | ширина повної обкладинки в пікселях | `srcset` (дескриптор w) |
| imageAlt | рядок | input text | required, maxlength 200; описує вміст обкладинки, а не назву альбому | `alt` |
| price | число | input number | required, min 0, step 0.01; гривні | `<data value>` + `formatPrice` |
| inStock | так/ні | input checkbox | без обмежень | позначка «є / немає в наявності», `data-in-stock` |
| tracks | масив об'єктів | (окрема таблиця) | щонайменше 1 елемент, кількість дорівнює trackCount | таблиця «Трекліст» на сторінці деталей |

## Елемент масиву tracks

| name | Тип даних | Обмеження | Як виводиться |
|---|---|---|---|
| number | ціле число | min 1, послідовно | перша клітинка рядка |
| title | рядок | required, maxlength 100 | `<th scope="row">` |
| duration | ціле число | секунди, min 1 | `<time datetime="PT3M42S">3:42</time>` |
