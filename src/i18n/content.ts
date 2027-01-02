export type Locale = 'en' | 'ru';

interface ReleaseCopy {
  title: string;
  description: string;
  button: string;
}

interface Copy {
  meta: { title: string; description: string };
  skip: string;
  nav: { label: string; mobile: string; footer: string; menu: string; language: string; features: string; how: string; faq: string; download: string; github: string };
  hero: { title: [string, string]; description: string; download: string; how: string; note: string };
  art: { alt: string; screen: string; prompt: string; answer: string; explanation: string; label: string };
  shortcut: { title: string; description: string; action: string };
  features: { title: string; description: string; note: string; items: { title: string; description: string }[] };
  screens: { answer: string; question: string; settings: string; setup: string };
  providers: { title: string; description: string; note: string };
  how: { title: string; description: string; windowsGuide: string; fedoraGuide: string; send: { keys: string; result: string }[]; steps: { title: string; description: string }[] };
  privacy: { title: string; description: string; link: string };
  faq: { title: string; description: string; help: string; items: { question: string; answer: string }[] };
  download: {
    title: string;
    description: string;
    stable: ReleaseCopy;
    windowsBeta: ReleaseCopy;
    fedoraBeta: ReleaseCopy;
    zip: string;
    exe: string;
    checksums: string;
    notes: string;
    stableGuide: string;
    released: string;
    install: { label: string; copy: string; copied: string; failed: string };
  };
  notFound: { title: string; description: string; home: string };
  footer: { description: string; issue: string; contribute: string; license: string; madeBy: string; top: string };
}

const en: Copy = {
  meta: {
    title: 'ScreenCompanion — Answers from your screen',
    description: 'Ask about what’s on your screen or type your own question. ScreenCompanion shows AI answers in a compact panel on Windows and Fedora 44.',
  },
  skip: 'Skip to content',
  nav: { label: 'Main navigation', mobile: 'Mobile navigation', footer: 'Footer navigation', menu: 'Menu', language: 'Language', features: 'Features', how: 'How it works', faq: 'FAQ', download: 'Download', github: 'View GitHub repository' },
  hero: {
    title: ['Question\non screen.', 'Answer\nbeside it.'],
    description: 'Ask about what’s on your screen or type your own question. ScreenCompanion shows AI answers in a compact desktop panel.',
    download: 'Get ScreenCompanion',
    how: 'See how it works',
    note: 'Free and open source. For Windows and Fedora 44. Bring your own API key.',
  },
  art: {
    alt: 'An illustrated desktop with the equation 2x + 6 = 14 and a small ScreenCompanion panel explaining that x equals 4.',
    screen: 'A question on your screen',
    prompt: 'Find the value of x',
    answer: 'A little clarity.',
    explanation: 'Subtract 6, then divide by 2.',
    label: 'Your screen. Your companion.',
  },
  shortcut: { title: 'A question. A shortcut. An answer.', description: 'Capture the question on your active monitor.', action: 'Press' },
  features: {
    title: 'Stay with\nyour screen.',
    description: 'Ask without switching windows. The answer opens in a small panel you can keep in view while you work.',
    note: 'The app’s own screens from {version}, with example content.',
    items: [
      { title: 'Ask what you see', description: 'Use a shortcut on Windows or choose a monitor in Fedora’s screen-sharing dialog. Read and copy the answer in a compact panel.' },
      { title: 'Put it in your own words', description: 'In either beta, press Enter to send just your text. Choose Send with screenshot when you want to include what’s on your screen.' },
      { title: 'Make yourself at home', description: 'Move and resize the panel, and adjust its colors, text size and transparency. Pick an answer mode: one short sentence, numbered steps, a summary, an English translation or your own instruction.' },
    ],
  },
  screens: {
    answer: 'SC’s answer panel, with buttons for capture, question, settings, hide and exit above the answer: “Port 3000 is already in use. Stop the process that’s using it, or start your app on another port.”',
    question: 'SC’s panel with the typed question “How is RAM different from storage?” next to the Send and Send with screenshot buttons.',
    settings: 'The Panel page in SC settings, with background transparency at 10%, text size at 11 points and the Dark color theme.',
    setup: 'The Set up SC window, with OpenAI selected as the API service and an empty field for its API key.',
  },
  providers: {
    title: 'Your model.\nYour choice.',
    description: 'Connect a compatible model from a supported provider.',
    note: 'Bring your own API key. Provider usage charges may apply.',
  },
  how: {
    title: 'Up and\nrunning.',
    description: 'Set up the Windows or Fedora beta in three steps.',
    windowsGuide: 'Windows beta setup',
    fedoraGuide: 'Fedora setup',
    send: [
      { keys: 'Enter', result: 'Sends your text' },
      { keys: 'Ctrl + Enter', result: 'Adds a screenshot' },
    ],
    steps: [
      { title: 'Download and open', description: 'Close any running copy of SC. Use the installer or the portable build on Windows. On Fedora, install the RPM with DNF.' },
      { title: 'Connect your provider', description: 'Choose an API service on first launch, enter your key and select Save. On Fedora, unlock your desktop keyring if prompted.' },
      { title: 'Ask your first question', description: 'Open Question and press Enter to send text. To include a capture, select Send with screenshot. On Fedora, choose a monitor when prompted.' },
    ],
  },
  privacy: {
    title: 'Clear\nboundaries.',
    description: 'SC sends your questions and any screen content they include to your chosen provider. Its retention policy applies. SC encrypts your keys and settings using your Windows account or your Fedora desktop keyring.',
    link: 'Read about privacy',
  },
  faq: {
    title: 'Good\nquestions.',
    description: 'The useful details, before you get started.',
    help: 'Something else? Ask in GitHub Discussions',
    items: [
      { question: 'Which Windows versions can run SC?', answer: 'The Windows beta targets Windows 11 x64. The stable portable build targets Windows 10 and 11 x64. It was checked on Windows 11, and Windows 10 runtime testing is still open.' },
      { question: 'How do I connect to an AI provider?', answer: 'Use your own API key. Model access and usage charges come from your provider. Choose your service during beta setup. The stable setup prompt is labelled OpenAI. To use another service, select it and save its key in Settings → Models & API before your first request.' },
      { question: 'What happens to my screen captures?', answer: 'A screenshot request takes a fresh image of one monitor. Depending on the pipeline, your provider can receive the full monitor image, extracted question content and relevant crops. A text-only request in the betas sends just the typed question. The stable release also captures a monitor when you send a typed question. SC keeps no screenshot or answer history.' },
      { question: 'Can I change the keyboard shortcuts?', answer: 'On Windows, press Ctrl + I to edit shortcuts. By default, Ctrl + Alt + Space asks about the screen, Ctrl + Enter opens Question and Ctrl + / hides or shows the panel. On Fedora, assign shortcuts in KDE System Settings or configure Hyprland bindings using the commands in Settings → Commands.' },
      { question: 'Can other people see the answer panel in a recording?', answer: 'On Windows, capture exclusion depends on the recording or screen-sharing app. One Edge whole-monitor recording omitted the tested Windows beta panels. The tray icon stays visible. Fedora panels can appear in recordings and screen shares.' },
      { question: 'Can I choose how SC processes a screenshot?', answer: 'In Settings → Models & API, the betas offer Thorough to locate and extract a question before answering, and Direct screenshot to send the whole monitor to an image-capable answer model. Stable also offers Balanced, and its Direct mode requires DeepSeek Flash.' },
      { question: 'Is there a Linux version?', answer: 'The Fedora beta is an RPM for Fedora 44 x86-64 with KDE Plasma or Hyprland on Wayland. For Hyprland, set up the matching screen-sharing portal and GNOME Keyring as described in the Fedora setup guide.' },
      { question: 'Which languages can I use?', answer: 'SC’s menus and settings are in English. You can type a question in another language, and in the Default mode SC asks the model to reply in that language. Translate to English is a separate answer mode.' },
      { question: 'Is SC free and open source?', answer: 'Yes. SC is free to download and its code is available on GitHub under the MIT license. You pay only your provider for API usage. Contributions are welcome: the contributing guide explains how to get started, and issues labelled good first issue are a good place to begin.' },
      { question: 'Where can I get help or report an issue?', answer: 'The setup guides cover model selection and common network problems. If a request fails, use the panel’s diagnostic code and report ID when opening a GitHub issue. Keep API keys and private screen content out of your report.' },
    ],
  },
  download: {
    title: 'Download\nSC',
    description: 'Choose a build for your system. You’ll need an internet connection and your own API key.',
    stable: {
      title: 'Windows stable',
      description: 'The previous C# app, as a portable x64 build with the runtime included. It takes a screenshot with every question, including the ones you type.',
      button: 'Download stable EXE',
    },
    windowsBeta: {
      title: 'Windows beta',
      description: 'The rebuilt app, for Windows 11 x64. It installs without administrator rights and updates from Settings → Updates. Replace portable copies manually. The files are unsigned, so Windows may warn about an unknown publisher.',
      button: 'Download beta installer',
    },
    fedoraBeta: {
      title: 'Fedora beta',
      description: 'The rebuilt app, for Fedora 44 x86-64 with KDE Plasma or Hyprland on Wayland. Save the RPM and the checksum file in one folder, then run the commands below from it. On Hyprland, follow the setup guide first.',
      button: 'Download Fedora RPM',
    },
    zip: 'Portable ZIP',
    exe: 'Portable EXE',
    checksums: 'SHA-256 checksums',
    notes: 'Release notes',
    stableGuide: 'Stable setup guide',
    released: 'Released {date}',
    install: { label: 'Commands to verify and install the RPM', copy: 'Copy commands', copied: 'Commands copied', failed: 'Unable to copy. Select the commands and copy them manually.' },
  },
  notFound: { title: 'Page not found', description: 'This address doesn’t lead anywhere. The home page has the downloads, setup steps and answers to common questions.', home: 'Go to the home page' },
  footer: { description: 'A little clarity, right where you are.', issue: 'Report an issue', contribute: 'Contribute', license: 'MIT license', madeBy: 'Made by Ziyadin', top: 'Back to top' },
};

const ru: Copy = {
  meta: {
    title: 'ScreenCompanion — Ответы на вопросы с экрана',
    description: 'Задавайте вопросы о том, что видите на экране, или вводите свои. ScreenCompanion показывает ответы ИИ в компактной панели на Windows и Fedora 44.',
  },
  skip: 'Перейти к содержимому',
  nav: { label: 'Основная навигация', mobile: 'Мобильная навигация', footer: 'Навигация в подвале', menu: 'Меню', language: 'Язык', features: 'Возможности', how: 'Как это работает', faq: 'Вопросы', download: 'Скачать', github: 'Открыть репозиторий на GitHub' },
  hero: {
    title: ['Вопрос\nна экране.', 'Ответ\nсбоку.'],
    description: 'Спросите о том, что видите на экране, или введите свой вопрос. ScreenCompanion покажет ответ ИИ в компактной панели.',
    download: 'Скачать ScreenCompanion',
    how: 'Как это работает',
    note: 'Бесплатно и с открытым кодом. Для Windows и Fedora 44. Нужен ваш API-ключ.',
  },
  art: {
    alt: 'Иллюстрация рабочего стола с уравнением 2x + 6 = 14 и небольшой панелью ScreenCompanion, объясняющей, что x равен 4.',
    screen: 'Вопрос на вашем экране',
    prompt: 'Найдите значение x',
    answer: 'Всё стало яснее.',
    explanation: 'Вычтите 6 и разделите на 2.',
    label: 'Ваш экран. Ваш помощник.',
  },
  shortcut: { title: 'Вопрос. Сочетание клавиш. Ответ.', description: 'Захватите вопрос на активном мониторе.', action: 'Нажмите' },
  features: {
    title: 'Оставайтесь\nв своём деле.',
    description: 'Спрашивайте, не переключая окна. Ответ появится в небольшой панели, которую удобно держать на виду во время работы.',
    note: 'Настоящие экраны приложения из {version} с примерами содержимого.',
    items: [
      { title: 'Спросите о том, что видите', description: 'В Windows нажмите сочетание клавиш, а в Fedora выберите монитор в окне демонстрации экрана. Ответ можно прочитать и скопировать из компактной панели.' },
      { title: 'Задайте вопрос по-своему', description: 'В обеих бета-версиях Enter отправляет только текст. Если нужно добавить снимок экрана, выберите Send with screenshot.' },
      { title: 'Настройте под себя', description: 'Перемещайте панель, меняйте её размер, цвета, размер текста и прозрачность. Выберите режим ответа: одно короткое предложение, шаги по порядку, краткое содержание, перевод на английский или своя инструкция.' },
    ],
  },
  screens: {
    answer: 'Панель ответов SC. Сверху кнопки захвата, вопроса, настроек, скрытия и выхода, под ними ответ: «Порт 3000 уже занят. Завершите процесс, который его использует, или запустите приложение на другом порту».',
    question: 'Панель SC с введённым вопросом «Чем RAM отличается от SSD?» и кнопками Send и Send with screenshot.',
    settings: 'Раздел Panel в настройках SC: прозрачность фона 10%, размер текста 11 пунктов, тёмная цветовая тема.',
    setup: 'Окно Set up SC: выбран сервис OpenAI, под ним пустое поле для API-ключа.',
  },
  providers: {
    title: 'Ваша модель.\nВаш выбор.',
    description: 'Подключите совместимую модель одного из поддерживаемых провайдеров.',
    note: 'Нужен ваш API-ключ. Провайдер может взимать плату за запросы.',
  },
  how: {
    title: 'Начните\nс вопроса.',
    description: 'Настройте бета-версию для Windows или Fedora в три шага.',
    windowsGuide: 'Настройка беты для Windows',
    fedoraGuide: 'Настройка Fedora',
    send: [
      { keys: 'Enter', result: 'Отправит текст' },
      { keys: 'Ctrl + Enter', result: 'Добавит снимок' },
    ],
    steps: [
      { title: 'Скачайте и откройте', description: 'Закройте запущенную копию SC. В Windows запустите установщик или портативную сборку. В Fedora установите RPM через DNF.' },
      { title: 'Подключите провайдера', description: 'При первом запуске выберите сервис, введите API-ключ и нажмите Save. Если Fedora запросит доступ к хранилищу ключей, разблокируйте его.' },
      { title: 'Задайте первый вопрос', description: 'Откройте Question и нажмите Enter, чтобы отправить текст. Чтобы добавить снимок, выберите Send with screenshot. В Fedora укажите монитор в открывшемся окне.' },
    ],
  },
  privacy: {
    title: 'Понятные\nграницы.',
    description: 'SC отправляет вопросы и добавленные к ним снимки выбранному провайдеру. Действуют его правила хранения данных. SC шифрует ключи и настройки с помощью учётной записи Windows или хранилища ключей рабочего стола Fedora.',
    link: 'Подробнее о конфиденциальности',
  },
  faq: {
    title: 'Частые\nвопросы.',
    description: 'Полезные подробности перед первым запуском.',
    help: 'Остались вопросы? Спросите в GitHub Discussions',
    items: [
      { question: 'На каких версиях Windows работает SC?', answer: 'Бета рассчитана на Windows 11 x64. Стабильная портативная сборка рассчитана на Windows 10 и 11 x64. Её проверили на Windows 11, а проверка на Windows 10 ещё впереди.' },
      { question: 'Как подключить ИИ-провайдера?', answer: 'Используйте свой API-ключ. Доступ к моделям и оплата запросов зависят от провайдера. В бета-версиях сервис можно выбрать при первом запуске. В стабильной версии окно первого запуска подписано OpenAI. Для другого сервиса выберите его и сохраните ключ в Settings → Models & API перед первым запросом.' },
      { question: 'Что происходит со снимками экрана?', answer: 'Запрос со снимком захватывает изображение одного монитора. В зависимости от режима провайдер может получить снимок целиком, извлечённый вопрос и нужные фрагменты. Текстовый запрос в бета-версиях отправляет только текст. Стабильная версия делает снимок и при отправке введённого вопроса. SC не хранит историю снимков и ответов.' },
      { question: 'Можно ли изменить сочетания клавиш?', answer: 'В Windows откройте настройки клавишами Ctrl + I. По умолчанию Ctrl + Alt + Space задаёт вопрос по экрану, Ctrl + Enter открывает Question, а Ctrl + / скрывает или показывает панель. В Fedora задайте сочетания в системных настройках KDE или используйте команды из Settings → Commands для привязок Hyprland.' },
      { question: 'Будет ли панель видна при записи экрана?', answer: 'В Windows исключение панели из захвата зависит от программы записи или демонстрации экрана. В тестовой записи всего монитора через Edge проверенные окна бета-версии были скрыты. Значок в трее остаётся видимым. В Fedora панели могут попасть в запись или трансляцию.' },
      { question: 'Можно ли выбрать способ обработки снимка?', answer: 'В Settings → Models & API бета-версий режим Thorough находит и извлекает вопрос, а Direct screenshot отправляет весь снимок модели с поддержкой изображений. В стабильной версии также есть Balanced, а Direct работает с DeepSeek Flash.' },
      { question: 'Есть ли версия для Linux?', answer: 'Бета-версия доступна в виде RPM для Fedora 44 x86-64 с KDE Plasma или Hyprland на Wayland. Для Hyprland настройте портал демонстрации экрана и GNOME Keyring по руководству для Fedora.' },
      { question: 'На каких языках можно работать с SC?', answer: 'Меню и настройки SC на английском. Вопрос можно ввести на русском или другом языке: в режиме Default SC просит модель ответить на языке вопроса. Для перевода на английский есть отдельный режим Translate to English.' },
      { question: 'SC бесплатный и с открытым кодом?', answer: 'Да. SC можно скачать бесплатно, а его код опубликован на GitHub под лицензией MIT. Платить нужно только провайдеру за использование API. Мы рады участию: руководство для участников объясняет, с чего начать, а задачи с меткой good first issue подойдут для первого вклада.' },
      { question: 'Где найти помощь или сообщить об ошибке?', answer: 'В руководствах описаны выбор моделей и распространённые проблемы с сетью. При ошибке запроса укажите диагностический код и ID отчёта из панели в обращении на GitHub. Удалите из обращения API-ключи и личные данные с экрана.' },
    ],
  },
  download: {
    title: 'Скачать\nSC',
    description: 'Выберите сборку для своей системы. Понадобятся интернет и ваш API-ключ.',
    stable: {
      title: 'Стабильная версия для Windows',
      description: 'Предыдущая версия приложения на C#: портативная сборка x64 со встроенной средой выполнения. Делает снимок экрана при каждом вопросе, в том числе введённом вручную.',
      button: 'Скачать стабильный EXE',
    },
    windowsBeta: {
      title: 'Бета для Windows',
      description: 'Переписанное приложение для Windows 11 x64. Устанавливается без прав администратора и обновляется в Settings → Updates. Портативные сборки обновляются вручную. У файлов нет цифровой подписи, поэтому Windows может предупредить о неизвестном издателе.',
      button: 'Скачать установщик беты',
    },
    fedoraBeta: {
      title: 'Бета для Fedora',
      description: 'Переписанное приложение для Fedora 44 x86-64 с KDE Plasma или Hyprland на Wayland. Сохраните RPM и файл контрольных сумм в одну папку и выполните в ней команды ниже. Для Hyprland сначала откройте руководство по настройке.',
      button: 'Скачать RPM для Fedora',
    },
    zip: 'Портативный ZIP',
    exe: 'Портативный EXE',
    checksums: 'Контрольные суммы SHA-256',
    notes: 'Описание релиза',
    stableGuide: 'Настройка стабильной версии',
    released: 'Выпущено {date}',
    install: { label: 'Команды для проверки и установки RPM', copy: 'Скопировать команды', copied: 'Команды скопированы', failed: 'Не удалось скопировать. Выделите команды и скопируйте их вручную.' },
  },
  notFound: { title: 'Страница не найдена', description: 'По этому адресу ничего нет. На главной странице есть загрузки, инструкции и ответы на частые вопросы.', home: 'Перейти на главную' },
  footer: { description: 'Больше ясности там, где вы сейчас.', issue: 'Сообщить об ошибке', contribute: 'Участвовать', license: 'Лицензия MIT', madeBy: 'Создал Ziyadin', top: 'Наверх' },
};

export const content: Record<Locale, Copy> = { en, ru };

export function localPath(locale: Locale = 'en') {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return locale === 'en' ? base : `${base}ru/`;
}
