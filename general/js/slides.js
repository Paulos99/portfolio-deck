/*
 * Данные презентации. Слайд кейса = объект type: 'case' со своей темой.
 * Движок (js/deck.js) строит все слайды по единой структуре.
 * Слотовые поля для живых фото (photo.src, slots.*) заполняются одним путём к файлу.
 */
window.DECK = {
  title: 'Павел Анцибор. Портфолио',
  glimpses: ['calculator', 'problemomer', 'partner', 'design', 'stand-multiframe', 'silence-cabin', 'labyrinth', 'aerocell', 'cia', 'chatbot', 'merch'],
  slides: [
    {
      type: 'cover', id: 'cover', anchor: 'cover',
      theme: { bgA: '#f0f2ef', bgB: '#e5e9e5', bgC: '#dde3de', ink: '#0f1d18', muted: '#4f5e58', accent: '#01644f', band: '#0f1d18',
               chrome: '#0f1d18', chromeBg: 'rgba(240,242,239,.82)' },
      name: ['Павел', 'Анцибор'],
      role: 'Маркетолог технологических продуктов',
      about: [
        'В StP работаю в B2B‑маркетинге: настраиваю ИИ‑агентов и связки агентов с оркестрацией, сам делаю веб‑приложения, сайты и приложения для демо‑стендов, веду выставки и мерч.'
      ],
      hint: 'Листайте стрелками, кликом или свайпом',
      columns: [
        ['calculator', 'silence-cabin', 'chatbot', 'partner'],
        ['problemomer', 'labyrinth', 'merch', 'design'],
        ['stand-multiframe', 'aerocell', 'cia', 'calculator']
      ]
    },
    {
      type: 'case', id: 'exhibitions', anchor: 'exhibitions',
      theme: { bgA: '#1c262e', bgB: '#12191f', bgC: '#0b1014', ink: '#f3f5f7', muted: '#a8b5bf', accent: '#ff5247', band: '#d92b24',
               chrome: '#f3f5f7', chromeBg: 'rgba(11,16,20,.68)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800, titleSize: 88 },
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', height: 58, text: 'Standartplast' },
      title: ['Выставки', 'и конференции'],
      what: 'Профессиональные выставки в России и Узбекистане и конференции MultiFrame',
      rows: [
        ['География', 'Выставки в России и Узбекистане. Конференции MultiFrame: Москва, Санкт‑Петербург, Ярославль, Иваново и Кострома'],
        ['Роль', 'Организация участия, монтаж и демонтаж стендов, презентации и печатные материалы, работа на стендах'],
        ['Выступления', 'В Ярославле выступил с презентацией продукта']
      ],
      // Живые фото с выставок: слева во всю высоту «Экосистема», справа сверху крупно «Лабиринт тишины»,
      // под ним компактно кабина тишины и стенд на Automechanika. В ячейках миниатюры, в просмотре полные файлы.
      photos: [
        { src: 'assets/exhibitions/exhibition-1-ecosystem-thumb.webp', full: 'assets/exhibitions/exhibition-1-ecosystem.webp', alt: 'Команда StP у стенда MultiFrame «Экосистема»', cls: 'is-left', pos: '50% 62%' },
        { src: 'assets/exhibitions/exhibition-2-labyrinth-thumb.webp', full: 'assets/exhibitions/exhibition-2-labyrinth.webp', alt: '«Лабиринт тишины» MultiFrame и команда у брендированного автомобиля', cls: 'is-top', pos: '50% 55%' },
        { src: 'assets/exhibitions/exhibition-3-cabin-thumb.webp', full: 'assets/exhibitions/exhibition-3-cabin.webp', alt: 'Команда MultiFrame у кабины тишины «Открой дверь в тишину»', cls: 'is-cabin', pos: '50% 30%' },
        { src: 'assets/exhibitions/exhibition-4-automechanika-thumb.webp', full: 'assets/exhibitions/exhibition-4-automechanika.webp', alt: 'Стенд StP «Автомобильная шумоизоляция Стандартпласт» на Automechanika Tashkent', cls: 'is-auto', pos: '50% 32%' }
      ],
      exhibitions: {
        logos: [
          { src: 'assets/exhibitions/uzbuild.webp', alt: 'UzBuild', href: 'https://uzbuild.uz/ru' },
          { src: 'assets/exhibitions/automechanika.webp', alt: 'Automechanika Tashkent', href: 'https://automechanika.uz/' },
          { src: 'assets/exhibitions/stykovka.webp', alt: 'Стыковка Медиа', big: true, href: 'https://stykovka-media.ru/' },
          { src: 'assets/exhibitions/stroiteli.webp', alt: 'Строители будущего', href: 'https://ds-fest.ru/' },
          { src: 'assets/exhibitions/potolok-party.webp', alt: 'Потолок Party', label: 'Потолок Party', href: 'https://potolok-party.ru/' },
          { src: 'assets/exhibitions/forum-xix.webp', alt: 'Форум потолочников', href: 'https://forum2026.naporpotolki.ru/' }
        ],
        cities: ['Москва', 'Санкт‑Петербург', 'Ярославль', 'Иваново', 'Кострома']
      }
    },
    {
      type: 'merch', id: 'stp-conf25', anchor: 'merch',
      theme: { bgA: '#f6f5f1', bgB: '#eceae4', bgC: '#dfddd6', ink: '#141414', muted: '#57544f', accent: '#d92b24', band: '#d92b24',
               chrome: '#141414', chromeBg: 'rgba(255,255,255,.62)', fontTitle: "'Geometria'", fontText: "'Golos Text'" },
      label: 'STP.CONF25. Комплект мерча для федеральных офлайн-конференций StP',
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', brand: 'Standartplast' },
      title: 'STP<span class="dot">.</span>CONF25',
      heading: 'Комплект мерча для федеральных<br>офлайн-конференций StP',
      slogan: '«Вдохновляем на новые высоты!»',
      rows: [
        ['Название и&nbsp;логотип', 'Серия конференций StP 2025 года. Жирное начертание, красная точечная звуковая волна и&nbsp;технические уголки.'],
        ['Материалы', 'Игра современных фактур: прозрачный пластик и&nbsp;оргстекло, матовый полупрозрачный софт-тач, чёрный матовый и&nbsp;серебристый.'],
        ['Содержание', 'Футболка, бутылка 0,6&nbsp;л с&nbsp;DTF-печатью, блокнот A6, бумажная ручка, брелок из&nbsp;оргстекла с&nbsp;карабином, два зип-лока и&nbsp;общий пакет.'],
        ['Реализация', '500&nbsp;комплектов. Сделан вместе с&nbsp;дизайнером.']
      ],
      // Порядок в DOM и z задают исходное наложение, как на утверждённом постере.
      items: [
        { key: 'tshirt', src: 'assets/merch/item-tshirt.webp', alt: 'Белая футболка STP.CONF25', rot: 2 },
        { key: 'bag', src: 'assets/merch/item-bag.webp', alt: 'Софт-тач пакет STP.CONF25', rot: -5 },
        { key: 'notebook', src: 'assets/merch/item-notebook.webp', alt: 'Блокнот A6', rot: -4 },
        { key: 'bottle', src: 'assets/merch/item-bottle.webp', alt: 'Бутылка 0,6 л с DTF-печатью', rot: 4 },
        { key: 'pen', src: 'assets/merch/item-pen.webp', alt: 'Бумажная ручка', rot: 3.5 },
        { key: 'zip-silver', src: 'assets/merch/item-zip-silver.webp', alt: 'Серебристый зип-лок', rot: 4.5 },
        { key: 'zip-black', src: 'assets/merch/item-zip-black.webp', alt: 'Чёрный матовый зип-лок', rot: -6 },
        // Макеты брелков Павла: прозрачное оргстекло с чёрной печатью, вырезаны по контуру реза.
        { key: 'keychain-hex', src: 'assets/merch/item-keychain-stp-hex.webp', alt: 'Макет шестиугольного брелока StP из прозрачного оргстекла с чёрной печатью', rot: -7 },
        { key: 'keychain-aero', src: 'assets/merch/item-keychain-aerocell.webp', alt: 'Макет брелока aerocell QP «Больше чем шумоизоляция» из прозрачного оргстекла с чёрной печатью', rot: 3 }
      ]
    },
    {
      type: 'case', id: 'stand-multiframe', anchor: 'stand-multiframe', stand: true,
      theme: { bgA: '#ffffff', bgB: '#f4f7f6', bgC: '#e8eeeb', ink: '#111111', muted: '#4f5b62', accent: '#01644f', band: '#01644f',
               chrome: '#111111', chromeBg: 'rgba(255,255,255,.8)', screenBg: '#f4f7f6',
               fontTitle: "'Manrope'", fontText: "'Manrope'", titleWeight: 800, titleSize: 76, frame: 'light' },
      logo: { src: '../assets/img/logo-multiframe-green.png', alt: 'MultiFrame', height: 42 },
      title: ['Демо‑стенд MultiFrame'],
      what: 'Стенд с микрофоном и динамиком показывает эффект звукоизоляции вживую. Около 10 таких стендов стоят у партнёров по всей России',
      rows: [
        ['Зачем стенд', 'Показать покупателю в салоне партнёра, как MultiFrame снижает шум, и дать самому изучить систему'],
        ['Решение', 'Приложение для планшета с шестью разделами: шумомер до и после, калькулятор панелей, презентации, видео, фото объектов и сертификаты'],
        ['Результат', 'Посетитель сам замеряет шум, считает панели и смотрит готовые объекты прямо у стенда']
      ],
      photo: { src: 'assets/stands/stand-multiframe-iso.webp', alt: 'Внешний вид демо‑стенда MultiFrame', caption: 'Внешний вид стенда' },
      tablet: { label: 'с микрофоном и динамиком', screens: [
          { src: 'assets/stands/mf-stand-01-menu.webp', label: 'Меню', alt: 'Главное меню приложения стенда MultiFrame' },
          { src: 'assets/stands/mf-stand-02-noisemeter.webp', label: 'Шумомер', alt: 'Шумомер: сравнение до и после шумоизоляции' },
          { src: 'assets/stands/mf-stand-03-calculator.webp', label: 'Калькулятор', alt: 'Калькулятор MultiFrame' },
          { src: 'assets/stands/mf-stand-04-photos.webp', label: 'Фото', alt: 'Галерея «Фото MultiFrame на объекте»' },
          { src: 'assets/stands/mf-stand-07-videos.webp', label: 'Видео', alt: 'Список «Видео о MultiFrame»' }
      ] }
    },
    {
      type: 'case', id: 'silence-cabin', anchor: 'silence-cabin', stand: true,
      theme: { bgA: '#0f6b55', bgB: '#05382b', bgC: '#03241c', ink: '#ffffff', muted: '#b9d8cb', accent: '#2fd07f', band: '#8be6c6',
               chrome: '#e3f3ec', chromeBg: 'rgba(3,36,28,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800, titleSize: 76 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 42 },
      title: ['Кабина тишины', 'MultiFrame'],
      what: 'Выставочная кабина тишины под ключ: приложение для планшета, внешний вид и сборка с дизайнером',
      rows: [
        ['Зачем стенд', 'Дать посетителю выставки зайти в изолированное пространство и спокойно познакомиться с MultiFrame'],
        ['Под ключ', 'Разработал приложение для планшета, а внешний вид и сборку кабины сделал вместе с дизайнером'],
        ['Внутри', 'Видео останавливается на интерактивах и мини‑играх: источники шума, частоты и сборка капсулы тишины']
      ],
      photo: { src: 'assets/stands/stand-silence-cabin.webp', alt: 'Внешний вид кабины тишины MultiFrame', caption: 'Внешний вид кабины' },
      tablet: { label: 'MultiFrame', screens: [
          { src: 'assets/stands/mf-cabin-01-start.webp', label: 'Старт', alt: 'Стартовый экран с кнопкой «Запустить»' },
          { src: 'assets/stands/mf-cabin-02-video.webp', label: 'Видео', alt: 'Кадр видео о MultiFrame' },
          { src: 'assets/stands/mf-cabin-03-quiz.webp', label: 'Источники шума', alt: 'Вопрос «Знакомы ли вам эти источники шума в квартире и доме?»' },
          { src: 'assets/stands/mf-cabin-04-frequency.webp', label: 'Частоты', alt: 'Шкала «Услышьте, как звучат разные частоты шума»' },
          { src: 'assets/stands/mf-cabin-05-capsule.webp', label: 'Капсула тишины', alt: 'Мини‑игра «Собери капсулу тишины»' }
      ] }
    },
    {
      type: 'case', id: 'silence-labyrinth', anchor: 'silence-labyrinth', stand: true,
      theme: { bgA: '#01644f', bgB: '#032e25', bgC: '#021f19', ink: '#ffffff', muted: '#b7d6cb', accent: '#8be6c6', band: '#8be6c6',
               chrome: '#d8efe6', chromeBg: 'rgba(2,31,25,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800, titleSize: 76 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 42 },
      title: ['Лабиринт тишины', 'MultiFrame'],
      what: 'Выставочный лабиринт тишины под ключ: конструктив, схемы, расчёты, закупка материалов и приложение',
      rows: [
        ['Зачем стенд', 'Показать на выставке реальную разницу в уровне шума снаружи и внутри лабиринта'],
        ['Под ключ', 'Сделал конструктив, схемы, расчёты, закупку материалов и приложение. Оформление и застройку на площадке делал вместе с дизайнером и маркетологом'],
        ['Как работает', 'К планшету по Bluetooth подключены два шумомера: на экране столбцы «Снаружи» и «Внутри» и разница между ними']
      ],
      photo: { src: 'assets/stands/stand-silence-labyrinth-crop.webp', alt: 'Лабиринт тишины MultiFrame на выставке', caption: '' },
      meters: [
        { side: 'left', src: 'assets/stands/meter-rgk-78.webp', alt: 'Шумомер RGK SM-20 снаружи лабиринта, 78 дБ' },
        { side: 'right', src: 'assets/stands/meter-rgk-40.webp', alt: 'Шумомер RGK SM-20 внутри лабиринта, 40 дБ' }
      ],
      tablet: { label: 'MultiFrame', screens: [
          { src: 'assets/stands/labyrinth-01.webp', label: 'Уровни шума', alt: 'Главный экран: столбцы «Снаружи» и «Внутри» и строка снижения, значения примерные из деморежима' }
      ] }
    },
    {
      type: 'case', id: 'aerocell-stand', anchor: 'aerocell-stand', stand: true,
      theme: { bgA: '#1c1c1c', bgB: '#111111', bgC: '#070707', ink: '#ffffff', muted: '#c4c4c4', accent: '#ff3b3b', band: '#ff1a1a',
               chrome: '#f2f2f2', chromeBg: 'rgba(7,7,7,.6)', screenBg: '#0b0b0b',
               fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800, titleSize: 76 },
      logo: { src: 'assets/img/logo-aerocell.webp', alt: 'AEROCELL QP', height: 112 },
      title: ['Стенд Car Audio', 'AEROCELL'],
      what: 'Демо‑стенд в точках продаж: даёт вживую сравнить обработанный и необработанный короб',
      rows: [
        ['Зачем стенд', 'В точке продаж покупателю нужно услышать разницу в звучании короба после обработки шумоизоляцией AEROCELL'],
        ['Решение', 'На планшете переключение между двумя коробами и выбор жанра, а также калькулятор AEROCELL и каталог продуктов'],
        ['Результат', 'Звук переключается одним нажатием, а новые заставки загружаются на стенды удалённо через кабинет обновления']
      ],
      photo: { src: 'assets/stands/stand-aerocell.webp', alt: 'Визуализация стенда AEROCELL', caption: 'Визуализация стенда' },
      tablet: { label: 'AEROCELL', screens: [
          { src: 'assets/stands/aero-01-menu.webp', label: 'Меню', alt: 'Главное меню стенда AEROCELL, версия 1.10.5' },
          { src: 'assets/stands/aero-02-comparison.webp', label: 'Сравнение', alt: 'Сравнение короба с обработкой AEROCELL и короба без обработки' },
          { src: 'assets/stands/aero-03-calculator.webp', label: 'Калькулятор', alt: 'Калькулятор AEROCELL' },
          { src: 'assets/stands/aero-04-catalog.webp', label: 'Каталог', alt: 'Каталог продуктов' }
      ] }
    },
    {
      type: 'case', id: 'calculator', anchor: 'calculator', decor: 'grid',
      theme: { bgA: '#ffffff', bgB: '#f4f7f6', bgC: '#e8eeeb', ink: '#111111', muted: '#4f5b62', accent: '#01644f', band: '#01644f',
               chrome: '#111111', chromeBg: 'rgba(255,255,255,.8)', screenBg: '#f4f7f6',
               fontTitle: "'Manrope'", fontText: "'Manrope'", titleWeight: 800, frame: 'light' },
      logo: { src: '../assets/img/logo-multiframe-green.png', alt: 'MultiFrame', height: 44 },
      title: ['Калькулятор', 'MultiFrame'],
      what: 'Инструмент продаж и посадочная страница для покупателей, дизайнеров и частных мастеров',
      rows: [
        ['Задача', 'Изучил потребности клиентов и продумал сценарии, чтобы без ошибок считать панели и смету для комнат сложной формы'],
        ['Решение', 'Мастер из пяти шагов с формой комнаты, окнами и дверями, схема укладки с подрезками строится сама'],
        ['Результат', 'Смета и схема в PDF за один заход, расчётом можно поделиться ссылкой. Есть и в кабинете партнёра, с персонализацией под компанию партнёра']
      ],
      url: 'stp-multiframe.ru/calc',
      device: { laptop: { video: '../assets/video/calculator.mp4', poster: '../assets/video/calculator.jpg', label: 'Калькулятор MultiFrame' } }
    },
    {
      type: 'case', id: 'problemomer', anchor: 'problemomer',
      theme: { bgA: '#0f6b55', bgB: '#05382b', bgC: '#03241c', ink: '#ffffff', muted: '#b9d8cb', accent: '#2fd07f', band: '#8be6c6',
               chrome: '#e3f3ec', chromeBg: 'rgba(3,36,28,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 44 },
      title: ['Проблемомер', 'MultiFrame'],
      what: 'Инструмент консультации и посадочная страница: показывает эффект звукоизоляции до монтажа',
      rows: [
        ['Задача', 'Изучил запросы клиентов и собрал удобный сценарий, чтобы наглядно показать эффект звукоизоляции до покупки'],
        ['Решение', 'Семь вопросов о комнате, в ответ расчёт снижения шума и сравнение звука «до» и «после»'],
        ['Результат', 'Клиент слышит разницу и с PDF‑отчётом идёт в калькулятор или на консультацию. Есть и в кабинете партнёра, с персонализацией под компанию партнёра']
      ],
      who: 'Для покупателей, дизайнеров и частных мастеров',
      url: 'stp-multiframe.ru/problemomer',
      device: {
        laptop: { video: '../assets/video/problemomer.mp4', poster: '../assets/video/problemomer.jpg', label: 'Проблемомер на компьютере' },
        phone:  { video: '../assets/video/problemomer-phone.mp4', poster: '../assets/video/problemomer-phone.jpg', label: 'Проблемомер на телефоне' }
      }
    },
    {
      type: 'case', id: 'partner', anchor: 'partner',
      theme: { bgA: '#01644f', bgB: '#032e25', bgC: '#021f19', ink: '#ffffff', muted: '#b7d6cb', accent: '#8be6c6', band: '#8be6c6',
               chrome: '#d8efe6', chromeBg: 'rgba(2,31,25,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 44 },
      title: ['Кабинет партнёра', 'MultiFrame'],
      what: 'Единая платформа для компаний, которые продают и монтируют MultiFrame. Разработал её сам',
      rows: [
        ['Задача', 'Объединить в одной системе владельца, менеджера, замерщика и монтажника, а StP дать прозрачность по всей сети'],
        ['Решение', 'Свой экран для каждой роли. Включил ранее сделанные калькулятор и Проблемомер с персонализацией под компанию партнёра, добавил календарь замеров'],
        ['Результат', 'Кабинетом пользуются 22 дилера в России и СНГ. Смета и КП собираются автоматически, есть воронка продаж и обучение с тренажёром']
      ],
      who: 'Для партнёров StP и их команд · закрытая система',
      url: 'partner.stp-multiframe.ru/cabinet',
      device: { laptop: { video: '../assets/video/partner.mp4', poster: '../assets/video/partner.jpg', label: 'Кабинет партнёра, демо‑данные' } }
    },
    {
      type: 'case', id: 'design', anchor: 'design-landing',
      theme: { bgA: '#26201c', bgB: '#1a1512', bgC: '#120f0c', ink: '#f5f0ed', muted: '#cfc4bc', accent: '#3fbf95', band: '#00644f',
               chrome: '#f5f0ed', chromeBg: 'rgba(18,15,12,.6)', screenBg: '#161615',
               fontTitle: "'Manrope'", fontText: "'Manrope'", titleWeight: 800 },
      logo: { src: 'assets/img/logo-multiframe-white.svg', alt: 'StP MultiFrame', height: 40 },
      title: ['Лендинг MultiFrame', 'для дизайнеров'],
      what: 'Партнёрская страница StP MultiFrame для дизайнеров интерьеров',
      rows: [
        ['Задача', 'Чтобы заложить систему в проект, дизайнеру нужны условия сотрудничества, вид панелей в комнате и рабочие файлы'],
        ['Решение', 'На одной странице условия партнёрства, 3D‑просмотр панелей на стене и потолке, галерея проектов и раздел с материалами'],
        ['Результат', 'Дизайнер сам скачивает чертежи и 3D‑модели, смотрит видеоинструкцию, считает панели и проходит Проблемомер']
      ],
      who: 'Для дизайнеров интерьеров',
      url: 'stp-multiframe.ru/design',
      device: { laptop: { video: 'assets/video/design.mp4?v=2', poster: 'assets/video/design.jpg?v=2', label: 'Лендинг MultiFrame для дизайнеров' } }
    },
    {
      type: 'case', id: 'cia', anchor: 'cia', decor: 'cia-grid',
      theme: { bgA: '#0a162b', bgB: '#060c18', bgC: '#030610', ink: '#edf2fa', muted: '#94a5be', accent: '#3b8cff', band: '#3b8cff',
               chrome: '#edf2fa', chromeBg: 'rgba(3,6,16,.74)', screenBg: '#030610',
               fontTitle: "'Space Grotesk', 'Inter'", fontText: "'Inter'", titleWeight: 700, titleSize: 74 },
      logo: { src: 'assets/cia/logo-cia.svg', alt: 'ЦИА', height: 46, text: 'ЦИА · Помещения' },
      title: ['ЦИА'], titleSub: '(Центр инновационной акустики)', toc: 'ЦИА (Центр инновационной акустики)',
      what: 'Менеджер проекта нового инженерного направления StP: стратегия по 5P, позиционирование и многостраничный сайт',
      rows: [
        ['Задача', 'Сформулировать и спозиционировать новое инженерное направление StP по диагностике и проектированию акустики помещений'],
        ['Решение', 'Описал направление по 5P, проанализировал конкурентов, написал стратегию и спозиционировал услуги. По стратегии создал структуру и визуал многостраничного сайта. Методику замеров разработал ведущий акустик'],
        ['Статус', 'Тексты готовы, сайт на редизайне, готовится визуал бренда. Затем сайт выйдет в общий доступ и направление запустится']
      ],
      browser: {
        address: 'cia / помещения · прототип сайта',
        screens: [
          { src: 'assets/cia/cia-01-hero.webp', label: 'Главная', alt: 'Главный экран сайта ЦИА / Помещения' },
          { src: 'assets/cia/cia-02-problemometer.webp', label: 'Проблемомер', alt: 'Проблемомер ЦИА для подбора формата работы' },
          { src: 'assets/cia/cia-03-services.webp', label: 'Услуги', alt: 'Пять форматов работы ЦИА' },
          { src: 'assets/cia/cia-04-result.webp', label: 'Подбор услуги', alt: 'Результат подбора услуги в Проблемомере ЦИА' }
        ]
      }
    },
    {
      type: 'case', id: 'chatbot-stp', anchor: 'chatbot-stp',
      theme: { bgA: '#141414', bgB: '#0a0a0a', bgC: '#050505', ink: '#f7f7f7', muted: '#b7b7b7', accent: '#ff2a2a', band: '#e10600',
               chrome: '#f7f7f7', chromeBg: 'rgba(8,8,8,.78)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800, titleSize: 80 },
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', height: 54, text: 'Standartplast' },
      partnerLogo: { src: 'assets/chatbot/stp-chatbot-logo.webp', alt: 'Чат-бот StP', height: 54 },
      title: ['Чат‑бот StP', 'в VK и Telegram'],
      what: 'Разработал вместе с подрядчиком SmartBot Pro единого бота для обращений, отзывов, подбора материалов и рассылок',
      rows: [
        ['Задача', 'Отвечать на частые вопросы в VK и Telegram, помогать подобрать материалы, собирать отзывы и передавать обращения в CRM'],
        ['Решение', 'Один сценарий на 283 блока для обеих площадок: 5 разделов меню, калькуляторы для авто и дома, Проблемомер MultiFrame, заявки с телефоном и фото, отзывы в Google Таблицу'],
        ['Результат', 'Около 100 обращений в месяц. Бот уведомляет чаты отделов и передаёт обращения в «Горячую линию» Битрикс24']
      ],
      chatbot: {
        screens: [
          { src: 'assets/chatbot/sbp-main-menu.webp', label: 'Главное меню', alt: 'Главное меню рабочего сценария чат‑бота StP в SmartBot Pro' },
          { src: 'assets/chatbot/sbp-overview.webp', label: 'Вся схема · 283 блока', alt: 'Вся схема основного сценария чат‑бота StP в редакторе SmartBot Pro' },
          { src: 'assets/chatbot/sbp-bitrix.webp', label: 'Связь с Битрикс24', alt: 'Фрагмент сценария: передача обращения в Битрикс24' }
        ],
        slots: {
          vk: { src: '', alt: 'Скриншот чат‑бота StP во ВКонтакте', label: 'vk.me/stp_russia' },
          tg: { src: '', alt: 'Скриншот чат‑бота StP в Telegram', label: '@StP_russia_bot' }
        }
      }
    },
    {
      type: 'case', id: 'ai-automation', anchor: 'ai-automation',
      theme: { bgA: '#f6fbff', bgB: '#eaf2fa', bgC: '#dde8f4', ink: '#0d1b2a', muted: '#4c6075', accent: '#007bc7', band: '#00aeef',
               chrome: '#0d1b2a', chromeBg: 'rgba(246,251,255,.86)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800, titleSize: 80 },
      logo: { src: 'assets/img/logo-stp-dark.png', alt: 'StP', height: 54 },
      partnerLogo: { src: 'assets/img/logo-bitrix24.svg', alt: 'Битрикс24', height: 34 },
      title: ['Единый контур', 'в Битрикс24'],
      what: 'Автоматический приём и распределение обращений из почты, форм сайтов, ВКонтакте и Telegram',
      rows: [
        ['Задача', 'Свести обращения из всех каналов в одну очередь «Горячей линии», чтобы они не терялись и сразу попадали нужному отделу'],
        ['Решение', 'Сам написал ИИ‑агента в Yandex Cloud и подключил его к Битрикс24 и чат‑ботам ВКонтакте и Telegram. Агент разбирает обращения, отсеивает спам, определяет тему, город и регион и создаёт сделки'],
        ['Результат', 'Агент обрабатывает около 300 обращений из почты в месяц и обращения из чат‑ботов, затем передаёт их в Битрикс24']
      ],
      flowchart: {
        sources: [
          { title: 'Почта и формы сайтов', sub: 'около 300 обращений в месяц', status: 'live' },
          { title: 'ВКонтакте и Telegram', sub: 'около 100 обращений в месяц', status: 'live' }
        ],
        steps: [
          { title: 'ИИ‑агент в Yandex Cloud', sub: 'отсеивает спам, определяет тему, город и регион, прикладывает вложения и склеивает повторы', status: 'live' },
          { title: 'Битрикс24 · воронка «Горячая линия»', sub: 'сделка и контакт, сводка, полный текст и файлы', status: 'live' },
          { title: 'Роботы → задачи ответственным', sub: 'по согласованной таблице 19 тем', status: 'live' },
          { title: 'Ответ в канал клиента', sub: 'письменный ответ ответственного или автоответ в почту, Telegram или VK', status: 'live' }
        ]
      }
    },
    {
      type: 'case', id: 'ai-ambassador', anchor: 'ai-ambassador',
      theme: { bgA: '#1d1918', bgB: '#121010', bgC: '#0a0909', ink: '#f6f4f0', muted: '#b3aba2', accent: '#ff483b', band: '#d92b24',
               chrome: '#f6f4f0', chromeBg: 'rgba(10,9,9,.7)', fontTitle: "'Unbounded', 'Golos Text'", fontText: "'Golos Text'", titleWeight: 800, titleSize: 76 },
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', height: 56, text: 'Standartplast' },
      title: ['Амбассадор', 'нейросетей'],
      what: 'Отвечаю за внедрение ИИ в отделе маркетинга StP, и сам настраиваю связки ИИ‑агентов',
      rows: [
        ['В отделе', 'Слежу за новинками ИИ, обучаю коллег и показываю практическую пользу на своих рабочих проектах'],
        ['В компании', 'Участвую во встречах амбассадоров ИИ внутри StP, обсуждаю и презентую новинки в сфере ИИ. Помогаю коллегам с оплатой и использованием ИИ‑инструментов'],
        ['Своя практика', 'Настраиваю ИИ‑агентов, автоматизации и оркестрацию, сам собираю с ними сайты, веб‑приложения и приложения для стендов']
      ],
      ambassador: {
        from: '10%',
        to: '90%',
        caption: 'сотрудников отдела маркетинга используют ИИ в работе',
        pillars: ['Обучение коллег', 'ИИ‑агенты и автоматизации', 'Оркестрация ИИ‑агентов']
      }
    },
    {
      type: 'case', id: 'wildberries', anchor: 'wildberries',
      theme: { bgA: '#4e0f54', bgB: '#2b0833', bgC: '#17041c', ink: '#ffffff', muted: '#dbc2e3', accent: '#ff5ce1', band: '#cb11ab',
               chrome: '#ffffff', chromeBg: 'rgba(23,4,28,.72)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800, titleSize: 78 },
      logo: { src: 'assets/wildberries/wildberries-logo-white.svg', alt: 'Wildberries', height: 42, text: 'ПластикСтарс' },
      title: ['Запуск ковриков', 'на Wildberries'],
      what: 'За 4 месяца с нуля вывел защитные пластиковые коврики на стол: более 4 000 шт. и 2,7 млн ₽ в месяц',
      rows: [
        ['Запуск с нуля', 'Посчитал юнит‑экономику, открыл магазин «ПластикСтарс», разработал карточки и инфографику'],
        ['Операционка', 'Заказывал сырьё, организовывал упаковку и отгрузки на склады маркетплейса'],
        ['Команда и цех', 'Передал работу своим сотрудникам и организовал цех для маркетплейсов']
      ],
      wildberries: {
        metrics: [
          { value: '4 000+', label: 'шт. в месяц' },
          { value: '2,7 млн ₽', label: 'оборот в месяц' },
          { value: '4 мес.', label: 'с нуля до результата' }
        ],
        store: { src: 'assets/wildberries/store-seller.webp', alt: 'Магазин ПластикСтарс на Wildberries', caption: 'Магазин «ПластикСтарс» на Wildberries' },
        carousel: [
          { src: 'assets/wildberries/card-01.webp', alt: 'Карточка коврика ПластикСтарс, слайд 1' },
          { src: 'assets/wildberries/card-02.webp', alt: 'Карточка коврика ПластикСтарс, слайд 2' },
          { src: 'assets/wildberries/card-03.webp', alt: 'Карточка коврика ПластикСтарс, слайд 3' },
          { src: 'assets/wildberries/card-04.webp', alt: 'Карточка коврика ПластикСтарс, слайд 4' },
          { src: 'assets/wildberries/card-05.webp', alt: 'Карточка коврика ПластикСтарс, слайд 5' },
          { src: 'assets/wildberries/card-06.webp', alt: 'Карточка коврика ПластикСтарс, слайд 6' },
          { src: 'assets/wildberries/card-07.webp', alt: 'Карточка коврика ПластикСтарс, слайд 7' },
          { src: 'assets/wildberries/card-08.webp', alt: 'Карточка коврика ПластикСтарс, слайд 8' },
          { src: 'assets/wildberries/card-09.webp', alt: 'Карточка коврика ПластикСтарс, слайд 9' },
          { src: 'assets/wildberries/card-10.webp', alt: 'Карточка коврика ПластикСтарс, слайд 10' },
          { src: 'assets/wildberries/card-11.webp', alt: 'Карточка коврика ПластикСтарс, слайд 11' }
        ]
      }
    },
    {
      type: 'case', id: 'aktuality', anchor: 'aktuality',
      theme: { bgA: '#36302f', bgB: '#2b2526', bgC: '#221d1e', ink: '#fbfaf8', muted: '#cfc6c2', accent: '#f06151', band: '#f06151',
               chrome: '#fbfaf8', chromeBg: 'rgba(34,29,30,.6)', screenBg: '#f5f2ef',
               fontTitle: "'Onest'", fontText: "'Onest'", titleWeight: 700 },
      logo: { src: 'assets/img/logo-aktuality-circle.svg', alt: 'Актуалити', height: 64, text: 'Личный проект' },
      title: ['Актуалити'],
      what: 'Сайт студии, которая делает малому бизнесу сайты с кабинетом администратора',
      rows: [
        ['Задача', 'Рассказать о студии и дать владельцу бизнеса самому попробовать, как устроен кабинет'],
        ['Решение', 'На сайте есть демо кабинета, модули на выбор, разборы проектов «Эславия» и StP MultiFrame, порядок работы и цены'],
        ['Результат', 'Посетитель меняет данные в демо и сразу видит их на сайте, а заявку оставляет через форму']
      ],
      who: 'Делаем вместе с командой',
      url: 'aktuality.ru',
      device: { laptop: { video: 'assets/video/aktuality.mp4', poster: 'assets/video/aktuality.jpg', label: 'Сайт студии Актуалити' } }
    },
    /* Сторонние проекты: один слайд на несколько проектов. Новый проект добавляется объектом в projects. */
    {
      type: 'side', id: 'side-projects', anchor: 'side-projects',
      aliases: ['eslavia', 'smm-sfera'],          // старые адреса отдельных слайдов ведут сюда
      theme: { bgA: '#f0f2ef', bgB: '#e5e9e5', bgC: '#dde3de', ink: '#0f1d18', muted: '#4f5e58', accent: '#01644f', band: '#0f1d18',
               chrome: '#0f1d18', chromeBg: 'rgba(240,242,239,.82)' },
      title: 'Сторонние проекты',
      projects: [
        {
          id: 'eslavia', name: 'Эславия',
          logo: { src: '../assets/img/logo-eslavia.svg', alt: 'Эславия', height: 40 },
          desc: 'Сайт-каталог женского трикотажа для оптовых и розничных покупателей',
          url: 'eslavia.ru',
          tone: { bg: '#f8efeb', ink: '#3d2f2c', muted: '#6f5b57', line: '#60413d', font: "'Cormorant Garamond'", weight: 600 },
          frame: 'light',
          laptop: { video: '../assets/video/eslavia-site.mp4', poster: '../assets/video/eslavia-site.jpg', label: 'Сайт eslavia.ru' },
          phone:  { video: '../assets/video/eslavia-app.mp4', poster: '../assets/video/eslavia-app.jpg', label: 'Каталог на телефоне' }
        },
        {
          id: 'sfera', name: 'СММ Сфера',
          logo: { src: '../assets/img/logo-sfera.webp', alt: 'СММ Сфера', height: 76 },
          desc: 'Сайт агентства, которое ведёт соцсети бизнеса',
          url: 'smmsfera.ru',
          tone: { bg: '#8f1d26', ink: '#ffffff', muted: '#f3c9cc', line: '#ffdc7e', font: "'Unbounded'", weight: 700 },
          laptop: { video: '../assets/video/sfera.mp4', poster: '../assets/video/sfera.jpg', label: 'Сайт smmsfera.ru' }
        }
      ]
    },
    {
      type: 'case', id: 'orbita', anchor: 'smm-orbita', decor: 'tape', tapeRows: 1,
      tape: ['контент в систему', 'аудиторию в клиентов'],   // лента на smmorbita.ru, projects.md стр. 228
      theme: { bgA: '#1f2a3d', bgB: '#161a21', bgC: '#121212', ink: '#f4f4eb', muted: '#b4b4ad', accent: '#f4d970', band: '#5395e9',
               chrome: '#f4f4eb', chromeBg: 'rgba(20,20,20,.6)', screenBg: '#141414',
               fontTitle: "'Unbounded'", fontText: "'Inter'", titleWeight: 800, titleSize: 116, titleTracking: '-0.03em', tape1: '#f4d970', tapeInk1: '#141414' },
      logo: { src: '../assets/img/logo-orbita.webp', alt: 'СММ Школа', height: 100 },
      title: ['СММ Орбита'],
      what: 'Закрытая онлайн-школа агентства: уроки и материалы для учеников',
      rows: [
        ['Задача', 'Ученикам нужен один вход ко всем урокам. Преподавателю нужно решать, кто какие уроки видит'],
        ['Решение', 'Кабинет ученика: презентация, лекция, видео и методичка к уроку. Кабинет преподавателя с ролями'],
        ['Результат', 'Материалы открываются только по личному входу. Учеников и уроки преподаватель добавляет сам']
      ],
      who: 'Для учеников и преподавателей школы',
      url: 'smmorbita.ru',                                 // projects.md, стр. 206
      device: { laptop: { video: '../assets/video/orbita.mp4', poster: '../assets/video/orbita.jpg', label: 'Урок в СММ Школе' } }
    },
    {
      type: 'case', id: 'crm', anchor: 'smm-crm',
      theme: { bgA: '#ffffff', bgB: '#f5f6f5', bgC: '#e6ebe7', ink: '#23332f', muted: '#59635e', accent: '#204f42', band: '#133e35',
               chrome: '#23332f', chromeBg: 'rgba(255,255,255,.8)', screenBg: '#f5f6f5',
               fontTitle: "'Onest'", fontText: "'Onest'", titleWeight: 700, titleSize: 124, frame: 'light' },
      logo: { src: '../assets/img/icon-crm-192.png', alt: '', height: 56, text: 'СММ CRM' },
      title: ['CRM СММ'],
      what: 'Рабочая платформа агентства: проекты, контент-план, задачи и команда в одном месте',
      rows: [
        ['Задача', 'Публикации для многих клиентов нужно планировать и согласовывать, ничего не упуская'],
        ['Решение', 'Контент-план по месяцам, неделям и дням, два согласования, задачи, аналитика и роли команды'],
        ['Результат', 'Правка после проверки сама сбрасывает согласование, и непроверенный текст не уходит в работу']
      ],
      who: 'Для владельца, руководителей и SMM-специалистов',
      url: 'crm-smmsfera.ru',                              // projects.md, стр. 238
      device: { laptop: { video: '../assets/video/crm.mp4', poster: '../assets/video/crm.jpg', label: 'Контент-план в CRM' } }
    },
    {
      type: 'contacts', id: 'contacts', anchor: 'contacts',
      theme: { bgA: '#16302a', bgB: '#0f1f1b', bgC: '#0a1512', ink: '#f0f2ef', muted: '#a9bab3', accent: '#8be6c6', band: '#f0f2ef',
               chrome: '#f0f2ef', chromeBg: 'rgba(10,21,18,.6)' },
      title: 'Контакты',
      name: 'Павел Анцибор',
      rows: [
        { label: 'Телефон', value: '+7 910 997-33-01', href: 'tel:+79109973301' },
        { label: 'Почта', value: 'Pavel_antsibor@vk.com', href: 'mailto:Pavel_antsibor@vk.com' },
        { label: 'Город', value: 'Иваново' }
      ],
      columns: [
        ['partner', 'aerocell', 'design', 'cia'],
        ['silence-cabin', 'calculator', 'merch', 'problemomer'],
        ['chatbot', 'stand-multiframe', 'labyrinth', 'partner']
      ]
    }
  ],
  /* Разделы общего портфолио по структуре резюме. Группа или раздел без слайдов заложены на будущее и в интерфейсе не показываются. */
  sections: [
    { title: 'StP', groups: [
      { title: 'Выставки и мерч', slides: ['exhibitions', 'stp-conf25'] },
      { title: 'Демо-стенды и приложения', slides: ['stand-multiframe', 'silence-cabin', 'silence-labyrinth', 'aerocell-stand'] },
      { title: 'Инструменты продаж MultiFrame', slides: ['calculator', 'problemomer', 'partner', 'design'] },
      { title: 'Направление ЦИА', slides: ['cia'], tocHeading: 'Другие проекты StP' },
      { title: 'ИИ и автоматизация', slides: ['chatbot-stp', 'ai-automation', 'ai-ambassador'] }
    ] },
    { title: 'СП Комплект', groups: [
      { title: 'Запуск ковриков на Wildberries', slides: ['wildberries'] }
    ] },
    { title: 'Личные и сторонние проекты', slides: ['aktuality', 'side-projects', 'orbita', 'crm'] }
  ]
};
