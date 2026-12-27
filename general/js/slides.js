/*
 * Данные презентации. Слайд кейса = объект type: 'case' со своей темой.
 * Движок (js/deck.js) строит все слайды по единой структуре.
 * Факты (facts) берутся только из /workspace/portfolio/projects.md — источник указан в комментарии.
 */
window.DECK = {
  title: 'Павел Анцибор. Портфолио',
  glimpses: ['problemomer', 'calculator', 'partner', 'eslavia-site', 'sfera', 'orbita', 'crm'],
  slides: [
    {
      type: 'cover', id: 'cover', anchor: 'cover',
      theme: { bgA: '#f0f2ef', bgB: '#e5e9e5', bgC: '#dde3de', ink: '#0f1d18', muted: '#4f5e58', accent: '#01644f', band: '#0f1d18',
               chrome: '#0f1d18', chromeBg: 'rgba(240,242,239,.82)' },
      name: ['Павел', 'Анцибор'],
      role: 'Маркетолог технологических продуктов',
      about: [
        'Маркетолог производственной компании StP. Упаковываю сложные инженерные продукты для B2B-клиентов и дилеров: от позиционирования, выставок и мерча до цифровых инструментов демонстрации и подбора на стендах и сайтах.',
        'Техническую точность всегда согласовываю напрямую с инженерами.'
      ],
      hint: 'Листайте стрелками, кликом или свайпом',
      columns: [
        ['problemomer', 'eslavia-site', 'crm', 'calculator'],
        ['partner', 'sfera', 'orbita', 'eslavia-app'],
        ['calculator', 'crm', 'problemomer', 'sfera']
      ]
    },
    {
      type: 'case', id: 'exhibitions', anchor: 'exhibitions', placeholder: true,
      theme: { bgA: '#f0f2ef', bgB: '#e5e9e5', bgC: '#dde3de', ink: '#0f1d18', muted: '#4f5e58', accent: '#01644f', band: '#0f1d18',
               chrome: '#0f1d18', chromeBg: 'rgba(240,242,239,.82)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800 },
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', height: 64, text: 'Standartplast' },
      title: ['Выставки', 'в России и Узбекистане'],
      what: 'Подготовка участия в UzBuild, Automechanika Tashkent и отраслевых форумах: концепция и застройка стендов, выставочные интерактивы, работа на стенде и выступления',
      rows: [],
      placeholderNote: 'Здесь будут фотографии выставочных стендов'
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
        { key: 'keychain', src: 'assets/merch/item-keychain.webp', alt: 'Брелок из оргстекла с карабином', rot: -13 }
      ]
    },
    {
      type: 'case', id: 'stand-multiframe', anchor: 'stand-multiframe', stand: true,
      theme: { bgA: '#ffffff', bgB: '#f4f7f6', bgC: '#e8eeeb', ink: '#111111', muted: '#4f5b62', accent: '#01644f', band: '#01644f',
               chrome: '#111111', chromeBg: 'rgba(255,255,255,.8)', screenBg: '#f4f7f6',
               fontTitle: "'Manrope'", fontText: "'Manrope'", titleWeight: 800, frame: 'light' },
      logo: { src: '../assets/img/logo-multiframe-green.png', alt: 'MultiFrame', height: 44 },
      title: ['Стенд MultiFrame', 'с микрофоном и динамиком'],
      what: 'Приложение для планшета на демо-стенде MultiFrame',
      rows: [
        ['Задача', 'Посетителю стенда нужно самому посмотреть систему MultiFrame: посчитать панели, сравнить шум до и после шумоизоляции, увидеть объекты, видео и документы'],
        ['Решение', 'На планшете одно меню с шестью разделами: шумомер, калькулятор, презентации, видео, фото на объекте и сертификаты'],
        ['Результат', 'Калькулятор, шумомер, галерея фото материала и объектов, видео и сертификаты собраны в одном приложении для планшета']
      ],
      who: 'Для демо-стенда MultiFrame с микрофоном и динамиком',
      tablet: { label: 'с микрофоном и динамиком', screens: [
          { src: 'assets/stands/mf-stand-01-menu.webp', label: 'Меню', alt: 'Главное меню приложения стенда MultiFrame' },
          { src: 'assets/stands/mf-stand-02-noisemeter.webp', label: 'Шумомер', alt: 'Шумомер: сравнение до и после шумоизоляции' },
          { src: 'assets/stands/mf-stand-03-calculator.webp', label: 'Калькулятор', alt: 'Калькулятор MultiFrame' },
          { src: 'assets/stands/mf-stand-04-photos.webp', label: 'Фото', alt: 'Галерея «Фото MultiFrame на объекте»' },
          { src: 'assets/stands/mf-stand-05-presentation.webp', label: 'Презентация', alt: 'Презентация о MultiFrame' },
          { src: 'assets/stands/mf-stand-07-videos.webp', label: 'Видео', alt: 'Список «Видео о MultiFrame»' },
          { src: 'assets/stands/mf-stand-06-certificates.webp', label: 'Сертификаты', alt: 'Список «Сертификаты MultiFrame»' }
      ] }
    },
    {
      type: 'case', id: 'silence-cabin', anchor: 'silence-cabin', stand: true,
      theme: { bgA: '#0f6b55', bgB: '#05382b', bgC: '#03241c', ink: '#ffffff', muted: '#b9d8cb', accent: '#2fd07f', band: '#8be6c6',
               chrome: '#e3f3ec', chromeBg: 'rgba(3,36,28,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 44 },
      title: ['Кабина тишины', 'MultiFrame'],
      what: 'Приложение для планшета в кабине тишины MultiFrame',
      rows: [
        ['Задача', 'Показ в кабине тишины должен вовлекать посетителя'],
        ['Решение', 'Видео о MultiFrame останавливается, и на экране появляются интерактивные блоки и мини-игры'],
        ['Результат', 'Посетитель отмечает знакомые источники шума, слушает разные частоты и собирает капсулу тишины из потолка и стен']
      ],
      who: 'Для планшета в кабине тишины MultiFrame',
      tablet: { label: 'MultiFrame', screens: [
          { src: 'assets/stands/mf-cabin-01-start.webp', label: 'Старт', alt: 'Стартовый экран с кнопкой «Запустить»' },
          { src: 'assets/stands/mf-cabin-02-video.webp', label: 'Видео', alt: 'Кадр видео о MultiFrame' },
          { src: 'assets/stands/mf-cabin-03-quiz.webp', label: 'Источники шума', alt: 'Вопрос «Знакомы ли вам эти источники шума в квартире и доме?»' },
          { src: 'assets/stands/mf-cabin-04-frequency.webp', label: 'Частоты', alt: 'Шкала «Услышьте, как звучат разные частоты шума»' },
          { src: 'assets/stands/mf-cabin-05-capsule.webp', label: 'Капсула тишины', alt: 'Мини-игра «Собери капсулу тишины»' }
      ] }
    },
    {
      type: 'case', id: 'silence-labyrinth', anchor: 'silence-labyrinth', stand: true,
      theme: { bgA: '#01644f', bgB: '#032e25', bgC: '#021f19', ink: '#ffffff', muted: '#b7d6cb', accent: '#8be6c6', band: '#8be6c6',
               chrome: '#d8efe6', chromeBg: 'rgba(2,31,25,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 44 },
      title: ['Лабиринт тишины', 'MultiFrame'],
      what: 'Приложение для планшета в «Лабиринте тишины»',
      rows: [
        ['Задача', 'В лабиринте нужно показать, насколько внутри тише, чем снаружи'],
        ['Решение', 'К планшету по Bluetooth подключены два шумомера: один внутри лабиринта, другой снаружи'],
        ['Результат', 'На экране два столбца уровня шума, «Снаружи» и «Внутри», и разница между ними']
      ],
      who: 'Для планшета в «Лабиринте тишины» MultiFrame',
      tablet: { label: 'MultiFrame', screens: [
          { src: 'assets/stands/labyrinth-01.webp', label: 'Уровни шума', alt: 'Главный экран: столбцы «Снаружи» и «Внутри» и строка снижения, значения примерные из деморежима' }
      ] }
    },
    {
      type: 'case', id: 'aerocell-stand', anchor: 'aerocell-stand', stand: true,
      theme: { bgA: '#1c1c1c', bgB: '#111111', bgC: '#070707', ink: '#ffffff', muted: '#c4c4c4', accent: '#ff3b3b', band: '#ff1a1a',
               chrome: '#f2f2f2', chromeBg: 'rgba(7,7,7,.6)', screenBg: '#0b0b0b',
               fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800 },
      logo: { src: 'assets/img/logo-aerocell.webp', alt: 'AEROCELL QP', height: 76 },
      title: ['Стенд Car Audio', 'AEROCELL'],
      what: 'Приложение для планшета на стенде AEROCELL в точках продаж',
      rows: [
        ['Задача', 'В точке продаж покупателю нужно услышать, как звучит короб после обработки шумоизоляцией AEROCELL'],
        ['Решение', 'На планшете сравниваются обработанный короб и необработанный, трек выбирается из жанров. Ещё есть калькулятор AEROCELL и каталог продуктов'],
        ['Результат', 'Продавец включает сравнение и переключает звук между коробами. Новые заставки для стенда загружаются удалённо через кабинет обновления']
      ],
      who: 'Для стендов Car Audio AEROCELL в точках продаж',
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
      what: 'Онлайн-калькулятор: сколько панелей MultiFrame нужно на потолок или стены и как их уложить',
      rows: [
        ['Задача', 'Посчитать панели вручную для комнаты сложной формы, с окнами и дверями, долго и легко ошибиться'],
        ['Решение', 'Мастер из пяти шагов: форма комнаты, высота, окна и двери. Схема укладки с подрезками строится сама'],
        ['Результат', 'Число панелей, смета и схема в PDF за один заход. Расчётом можно поделиться ссылкой']
      ],
      who: 'Для клиентов и партнёров StP',
      url: 'stp-multiframe.ru/calc',                                       // projects.md, стр. 15
      device: { laptop: { video: '../assets/video/calculator.mp4', poster: '../assets/video/calculator.jpg', label: 'Калькулятор MultiFrame' } }
    },
    {
      type: 'case', id: 'problemomer', anchor: 'problemomer',
      theme: { bgA: '#0f6b55', bgB: '#05382b', bgC: '#03241c', ink: '#ffffff', muted: '#b9d8cb', accent: '#2fd07f', band: '#8be6c6',
               chrome: '#e3f3ec', chromeBg: 'rgba(3,36,28,.55)', screenBg: '#f4f7f6',
               fontTitle: "'Geometria'", fontText: "'Geometria'", titleWeight: 800 },
      logo: { src: '../assets/img/logo-multiframe.png', alt: 'MultiFrame', height: 44 },
      title: ['Проблемомер', 'MultiFrame'],
      what: 'Онлайн-тест: насколько тише станет комната после звукоизоляции потолка',
      rows: [
        ['Задача', 'Выбирая натяжной потолок, о шуме сверху почти не думают. А эффект звукоизоляции до монтажа не увидеть'],
        ['Решение', 'Семь простых вопросов о комнате. В ответ «на сколько процентов тише» и звук «до» и «после»'],
        ['Результат', 'Клиент сам слышит разницу и с PDF-отчётом идёт в калькулятор или на консультацию']
      ],
      who: 'Для покупателей натяжных потолков, без регистрации',
      url: 'stp-multiframe.ru/problemomer',                // projects.md, стр. 98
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
      what: 'Рабочий кабинет для компаний, которые продают и монтируют MultiFrame',
      rows: [
        ['Задача', 'Владелец, менеджер, замерщик и монтажник работают с одним проектом, а StP видит всю сеть'],
        ['Решение', 'Свой экран для каждой роли. В проекте комнаты, Проблемомер, калькулятор и календарь замеров'],
        ['Результат', 'Смета и КП собираются автоматически. Есть обучение с тренажёром и воронка продаж']
      ],
      who: 'Для партнёров StP и их команд',
      url: 'partner.stp-multiframe.ru/cabinet',                             // projects.md, стр. 14
      device: { laptop: { video: '../assets/video/partner.mp4', poster: '../assets/video/partner.jpg', label: 'Кабинет партнёра, демо-данные' } }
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
        ['Решение', 'На одной странице условия партнёрства, 3D-просмотр панелей на стене и потолке, галерея проектов и раздел с материалами'],
        ['Результат', 'Дизайнер сам скачивает чертежи и 3D‑модели, смотрит видеоинструкцию, считает панели и проходит Проблемомер']
      ],
      who: 'Для дизайнеров интерьеров',
      url: 'stp-multiframe.ru/design',
      device: { laptop: { video: 'assets/video/design.mp4?v=2', poster: 'assets/video/design.jpg?v=2', label: 'Лендинг MultiFrame для дизайнеров' } }
    },
    {
      type: 'case', id: 'cia', anchor: 'cia', placeholder: true,
      theme: { bgA: '#16302a', bgB: '#0f1f1b', bgC: '#0a1512', ink: '#f0f2ef', muted: '#a9bab3', accent: '#8be6c6', band: '#f0f2ef',
               chrome: '#f0f2ef', chromeBg: 'rgba(10,21,18,.6)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800 },
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', height: 64, text: 'Standartplast' },
      title: ['Запуск направления', 'CIA'],
      what: 'Менеджер проекта: вместе с ведущим акустиком компании сформулировал услуги, позиционирование и подготовил прототип презентации и подбора услуг',
      rows: [],
      placeholderNote: 'Здесь будут материалы проекта CIA'
    },
    {
      type: 'case', id: 'ai-automation', anchor: 'ai-automation', placeholder: true,
      theme: { bgA: '#f0f2ef', bgB: '#e5e9e5', bgC: '#dde3de', ink: '#0f1d18', muted: '#4f5e58', accent: '#01644f', band: '#0f1d18',
               chrome: '#0f1d18', chromeBg: 'rgba(240,242,239,.82)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800 },
      logo: { src: 'assets/img/logo-stp.png', alt: 'StP', height: 64, text: 'Standartplast' },
      title: ['Автоматизация', 'обращений и ИИ'],
      what: 'Единый контур приёма обращений в Битрикс24: чат-боты VK и Telegram и AI-агент разбора почты, подготовлено к запуску в начале 2027 года. Официальный «Амбассадор нейросетей» в отделе маркетинга',
      rows: [],
      placeholderNote: 'Здесь будут схемы и скриншоты автоматизации'
    },
    {
      type: 'case', id: 'wildberries', anchor: 'wildberries', placeholder: true,
      theme: { bgA: '#16302a', bgB: '#0f1f1b', bgC: '#0a1512', ink: '#f0f2ef', muted: '#a9bab3', accent: '#8be6c6', band: '#f0f2ef',
               chrome: '#f0f2ef', chromeBg: 'rgba(10,21,18,.6)', fontTitle: "'Golos Text'", fontText: "'Golos Text'", titleWeight: 800 },
      logo: { text: 'СП Комплект', height: 64 },
      title: ['Запуск ковриков', 'на Wildberries'],
      what: 'За 4 месяца с нуля вывел новое производственное направление, защитные пластиковые коврики на стол, на Wildberries: от юнит-экономики и упаковки до запуска нового цеха',
      rows: [],
      placeholderNote: 'Здесь будут материалы запуска на Wildberries'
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
    {
      type: 'case', id: 'eslavia', anchor: 'eslavia',
      theme: { bgA: '#fffcfa', bgB: '#f8efeb', bgC: '#efe3de', ink: '#3d2f2c', muted: '#7a6662', accent: '#60413d', band: '#60413d',
               chrome: '#3d2f2c', chromeBg: 'rgba(255,252,250,.82)', screenBg: '#faf8f6',
               fontTitle: "'Cormorant Garamond'", fontText: "'Manrope'", titleWeight: 500, titleSize: 150, titleTracking: '-0.02em', frame: 'light' },
      logo: { src: '../assets/img/logo-eslavia.svg', alt: 'Эславия', height: 52 },
      title: ['Эславия'],
      what: 'Сайт-каталог женского трикотажа для оптовых и розничных покупателей',
      rows: [
        ['Задача', 'Покупателю нужно быстро найти модели своего размера и понять цену'],
        ['Решение', 'Каталог на 98 моделей с фильтрами по категориям и размерам, удобный и с телефона'],
        ['Результат', 'Розничные цены видны сразу, оптовый прайс по запросу, заказ прямо из карточки модели']
      ],
      who: 'Самовывоз: Иваново и Кохма',
      url: 'eslavia.ru',                                   // projects.md, стр. 137
      device: {
        laptop: { video: '../assets/video/eslavia-site.mp4', poster: '../assets/video/eslavia-site.jpg', label: 'Сайт eslavia.ru' },
        phone:  { video: '../assets/video/eslavia-app.mp4', poster: '../assets/video/eslavia-app.jpg', label: 'Каталог на телефоне' }
      }
    },
    {
      type: 'case', id: 'sfera', anchor: 'smm-sfera', decor: 'tape',
      tape: ['контент', 'продакшн', 'трафик', 'спецпроекты', 'стратегия'],   // слова с ленты на smmsfera.ru
      theme: { bgA: '#c22b36', bgB: '#8a1b23', bgC: '#4a0d12', ink: '#ffffff', muted: '#f3c9cc', accent: '#ffdc7e', band: '#ffdc7e',
               chrome: '#fff1f1', chromeBg: 'rgba(74,13,18,.55)', screenBg: '#f4efe9',
               fontTitle: "'Unbounded'", fontText: "'Inter'", titleWeight: 800, titleSize: 116, titleTracking: '-0.03em' },
      logo: { src: '../assets/img/logo-sfera.webp', alt: 'СММ Сфера', height: 92 },
      title: ['СММ Сфера'],
      what: 'Сайт агентства, которое ведёт соцсети бизнеса',
      rows: [
        ['Задача', 'По сайту должно быть сразу понятно, что агентство делает, сколько это стоит и как оставить заявку'],
        ['Решение', 'Яркий сайт в духе «секретных операций»: услуги, цены, кейсы и форма заявки'],
        ['Результат', 'Сайт работает на своём домене с сентября 2026, заявки приходят агентству на почту']
      ],
      who: 'ВКонтакте, Telegram, съёмка, таргет, отчёты',
      url: 'smmsfera.ru',                                                  // projects.md, стр. 175
      device: { laptop: { video: '../assets/video/sfera.mp4', poster: '../assets/video/sfera.jpg', label: 'Сайт smmsfera.ru' } }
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
        ['crm', 'orbita', 'partner', 'eslavia-site'],
        ['sfera', 'calculator', 'problemomer', 'crm'],
        ['eslavia-app', 'partner', 'sfera', 'orbita']
      ]
    }
  ],
  /* Разделы общего портфолио по структуре резюме. Группа или раздел без слайдов заложены на будущее и в интерфейсе не показываются. */
  sections: [
    { title: 'StP', groups: [
      { title: 'Выставки и мерч', slides: ['exhibitions', 'stp-conf25'] },
      { title: 'Приложения для демо-стендов', slides: ['stand-multiframe', 'silence-cabin', 'silence-labyrinth', 'aerocell-stand'] },
      { title: 'Инструменты продаж MultiFrame', slides: ['calculator', 'problemomer', 'partner', 'design'] },
      { title: 'Запуск направления CIA', slides: ['cia'] },
      { title: 'Автоматизация обращений и ИИ', slides: ['ai-automation'] }
    ] },
    { title: 'СП Комплект', groups: [
      { title: 'Запуск ковриков на Wildberries', slides: ['wildberries'] }
    ] },
    { title: 'Личные и сторонние проекты', slides: ['aktuality', 'eslavia', 'sfera', 'orbita', 'crm'] }
  ]
};
