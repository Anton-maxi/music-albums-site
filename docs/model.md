# Словник полів моделі альбому

Словник започатковано в ЛР4 (форми адміністрування), у ЛР8 перенесено з README.md у цей файл і доповнено полями для рендеру каталогу з даних (`js/data.js`). Назви полів однакові у формах, у модулі даних і надалі в JSON з API. У ЛР11 кожне поле отримало стовпець «Тип TypeScript»: ці типи записані в модулі `src/types/album.ts` (перелік `GENRES`, тип `Genre`, інтерфейси `Track` і `Album`, тип `NewAlbum = Omit<Album, 'id'>`).

## Поля альбому

| name | Тип даних | Елемент керування | Обмеження | Де показується | Тип TypeScript |
|---|---|---|---|---|---|
| id | рядок | (не редагується) | унікальний, латиниця й цифри, напр. `a1` | `data-id` картки, параметр `?id=` сторінки деталей | `readonly id: string` |
| title | рядок | input text | required, minlength 1, maxlength 100 | назва картки, `<h1>`, `document.title` | `string` |
| artist | рядок | input text + datalist | required, maxlength 80 | картка, характеристики | `string` |
| albumCode | рядок | input text | required, pattern [A-Z]{3}-[0-9]{3} | характеристики | `string` |
| genre | рядок (перелік) | select | required; rock, electronic, hip-hop, jazz, folk (з ЛР9; поки без альбомів) | бейдж жанру (`data-genre`) | `Genre` (з масиву `GENRES`) |
| releaseYear | ціле число | input number | required, min 1900, max 2026, step 1 | `<time datetime="РРРР">` | `number` |
| trackCount | ціле число | input number | required, min 1, max 99, step 1 (з ЛР10 за варіантом 5) | кількість треків | `number` |
| keyTrack | рядок | input text | maxlength 100 | картка, характеристики | `string \| null` |
| addedAt | дата | input date | required (з ЛР12), min 2024-01-01, max 2027-12-31; формат РРРР-ММ-ДД | `<time datetime>` + `formatDate` | `string` (РРРР-ММ-ДД) |
| coverFile | файл / рядок | input file | accept .jpg, .jpeg, .png, .webp, .avif; у даних шлях до повної обкладинки | `src`, `srcset` | `string \| null` |
| description | рядок | textarea | maxlength 500 | розгорнутий опис картки, сторінка деталей | `string \| null` |
| isOriginal | так/ні | input checkbox | без обмежень | позначка «Оригінал / Перевидання» | `boolean` |

## Нові поля (ЛР8)

| name | Тип даних | Елемент керування | Обмеження | Де показується | Тип TypeScript |
|---|---|---|---|---|---|
| coverSmall | рядок | (генерується з coverFile) | шлях до копії шириною 300 px | `srcset` (300w) | `string \| null` |
| coverWidth | ціле число | (з файлу) | ширина повної обкладинки в пікселях | `srcset` (дескриптор w) | `number \| null` |
| imageAlt | рядок | input text | required, maxlength 200; описує вміст обкладинки, а не назву альбому | `alt` | `string` |
| price | число | input number | required, min 0, step 0.01; гривні | `<data value>` + `formatPrice` | `number` |
| inStock | так/ні | input checkbox | без обмежень | позначка «є / немає в наявності», `data-in-stock` | `boolean` |
| tracks | масив об'єктів | (окрема таблиця) | щонайменше 1 елемент, кількість дорівнює trackCount | таблиця «Трекліст» на сторінці деталей | `readonly Track[]` |

## Елемент масиву tracks

| name | Тип даних | Обмеження | Як виводиться | Тип TypeScript |
|---|---|---|---|---|
| number | ціле число | min 1, послідовно | перша клітинка рядка | `number` |
| title | рядок | required, maxlength 100 | `<th scope="row">` | `string` |
| duration | ціле число | секунди, min 1 | `<time datetime="PT3M42S">3:42</time>` | `number` (секунди) |

## Нові поля (ЛР10)

| name | Тип даних | Елемент керування | Обмеження | Де показується | Тип TypeScript |
|---|---|---|---|---|---|
| totalDuration | рядок | input text | required, pattern [0-9]{1,3}:[0-9]{2}; формат хвилини:секунди | поки лише в об'єкті JSON попереднього перегляду | `string` (хвилини:секунди) |

Поля price, inStock та imageAlt (ЛР8) у ЛР10 отримали елементи керування у формах додавання й редагування.

## Нові поля (ЛР11)

| name | Тип даних | Елемент керування | Обмеження | Де показується | Тип TypeScript |
|---|---|---|---|---|---|
| label | рядок або відсутнє значення | input text | maxlength 100; необов'язкове, порожнє поле стає null | рядок «Лейбл» у характеристиках сторінки деталей («–», якщо null) | `string \| null` |

Поля keyTrack, description і label можуть бути відсутніми, тому мають тип `string | null`, а не необов'язкове поле (`?`): у JSON немає значення `undefined`, і сервер передаватиме відсутність значення саме як `null`.

## Зміни типів (ЛР12)

Поля coverFile, coverSmall і coverWidth можуть мати значення `null`: файл обкладинки у формі необов'язковий, а ширину вибраного файлу форма не знає. Якщо coverFile дорівнює `null`, картка показує зображення-заглушку з шаблону; якщо coverSmall або coverWidth дорівнює `null`, атрибут `srcset` не заповнюється.

Поле addedAt стало обов'язковим: у моделі це завжди рядок з датою, а порожнє поле давало в картці «1 січня 1970 р.».

## Правила валідації (ЛР10)

Вбудовані обмеження записані в розмітці форм. Власні правила реалізовані в `js/validators.js` як чисті функції (значення, контекст) → текст помилки або порожній рядок. Поточна дата й наявні альбоми передаються в контексті.

| name | Вбудовані обмеження | Власні правила (JavaScript) |
|---|---|---|
| id | hidden | заповнюється з даних у формі редагування |
| title | required, minlength 1, maxlength 100 | не порожня після trim; унікальна в каталозі після нормалізації (альбом, що редагується, не вважається дублікатом) |
| artist | required, maxlength 80 | – |
| albumCode | required, pattern [A-Z]{3}-[0-9]{3} | повідомлення пояснює формат (data-pattern-message) |
| genre | required | – |
| releaseYear | required, min 1900, max 2026, step 1 | не пізніше поточного року (рік з context.today) |
| trackCount | required, min 1, max 99, step 1 | – |
| totalDuration | required, pattern [0-9]{1,3}:[0-9]{2} | секунд не більше 59 |
| keyTrack | maxlength 100 | – |
| addedAt | required (з ЛР12), min 2024-01-01, max 2027-12-31 | не в майбутньому (context.today); не раніше року випуску (залежність від releaseYear) |
| coverFile | accept .jpg, .jpeg, .png, .webp, .avif | – |
| imageAlt | required, maxlength 200 | не порожній після trim |
| description | maxlength 500 | – |
| price | required, min 0, step 0.01 | – |
| isOriginal, inStock | – | у об'єкті true/false за formData.has |

## Форма відгуку (ЛР10)

| name | Вбудовані обмеження | Власні правила (JavaScript) |
|---|---|---|
| email | required, type email | – |
| phone | pattern [+]380[0-9]{9} | перевіряється лише заповнене поле |
| favoriteTrack | required | варіанти беруться з album.tracks |
| rating | required (група перемикачів) | помилка «Оберіть оцінку» біля fieldset |
| comment | minlength 10, maxlength 500 | необов'язкове; якщо заповнене, щонайменше 10 символів після trim |
| agreement | required | помилка пояснює, на що потрібна згода |

## Рецензія (ЛР13)

Допоміжні дані сторінки деталей. Тип Review у src/types/review.ts, дані в src/reviews-data.ts.

| Поле | Тип TypeScript | Опис |
|---|---|---|
| id | string | ідентифікатор рецензії |
| albumId | string | id альбому, до якого належить рецензія |
| author | string | ім'я слухача |
| rating | number | оцінка від 1 до 5 |
| text | string | текст рецензії |
| date | string | дата у форматі РРРР-ММ-ДД |

## Сервіс даних (ЛР13)

Сторінки отримують дані через інтерфейс AlbumService (src/album-service.ts). Модуль data.ts імпортує лише mock-service.ts.

| Метод | Результат |
|---|---|
| getItems | усі альбоми |
| getItem | один альбом або помилка NotFoundError |
| getItemsByGenre | альбоми жанру |
| getItemsByArtist | альбоми виконавця |
| searchItems | пошук за назвою і виконавцем |
| getReviews | рецензії на альбом |
