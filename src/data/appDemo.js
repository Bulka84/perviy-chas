export const quickActions = [
  { icon: 'Phone', label: 'Вызвать консьержа', color: 'primary' },
  { icon: 'FileText', label: 'Документы', color: 'accent' },
  { icon: 'MessageSquare', label: 'Чат', color: 'primary' },
  { icon: 'Shield', label: 'Щит активен', color: 'success' },
];

export const services = [
  { name: 'Прижизненный договор', price: '15 000 ₽', desc: 'Экстренный пакет защиты', category: 'Договоры' },
  { name: 'Расширенный пакет', price: '25 000 ₽', desc: 'Полный пакет с церемонией', category: 'Договоры' },
  { name: 'Памятник стандарт', price: '35 000 ₽', desc: 'Гранит, установка', category: 'Памятники' },
  { name: 'Памятник премиум', price: '85 000 ₽', desc: 'Гранит, гравировка, установка', category: 'Памятники' },
  { name: 'Уборка захоронения', price: '3 000 ₽', desc: 'Разовый выезд', category: 'Регулярные' },
  { name: 'Годовой уход', price: '12 000 ₽', desc: '4 выезда в год', category: 'Регулярные' },
];

export const progressTrackers = [
  {
    title: 'Оформление документов',
    done: 3, total: 5,
    items: [
      { text: 'Медицинское свидетельство', status: 'done' },
      { text: 'Гербовое свидетельство', status: 'done' },
      { text: 'Справка о смерти', status: 'done' },
      { text: 'Выписка из домовой книги', status: 'current' },
      { text: 'Справка о захоронении', status: 'pending' },
    ],
  },
  {
    title: 'Пособия и выплаты',
    done: 1, total: 3,
    items: [
      { text: 'Пособие на погребение', status: 'done' },
      { text: 'Пенсионные выплаты', status: 'current' },
      { text: 'Страховое возмещение', status: 'pending' },
    ],
  },
  {
    title: 'Церемония',
    done: 4, total: 6,
    items: [
      { text: 'Выбор зала', status: 'done' },
      { text: 'Подготовка тела', status: 'done' },
      { text: 'Транспорт', status: 'done' },
      { text: 'Цветы и венки', status: 'done' },
      { text: 'Музыка', status: 'current' },
      { text: 'Поминальный обед', status: 'pending' },
    ],
  },
  {
    title: 'Наследство',
    done: 0, total: 4,
    items: [
      { text: 'Вступление в наследство', status: 'pending' },
      { text: 'Переоформление имущества', status: 'pending' },
      { text: 'Банковские счета', status: 'pending' },
      { text: 'Долговые обязательства', status: 'pending' },
    ],
  },
];

export const documents = [
  { name: 'Договор №1247', status: 'active', date: '15.01.2025' },
  { name: 'Дополнительное соглашение', status: 'pending', date: '20.01.2025' },
  { name: 'Медицинское свидетельство', status: 'received', date: '22.01.2025' },
  { name: 'Гербовое свидетельство', status: 'received', date: '23.01.2025' },
  { name: 'Справка о смерти', status: 'received', date: '22.01.2025' },
  { name: 'Выписка из дом. книги', status: 'in_progress', date: '' },
  { name: 'Справка о захоронении', status: 'pending', date: '' },
];

export const guides = [
  { title: 'Что делать в первые часы', category: 'Первые шаги', icon: 'Clock' },
  { title: 'Документы: пошаговый план', category: 'Первые шаги', icon: 'FileText' },
  { title: 'Пособие на погребение', category: 'Пособия и выплаты', icon: 'Wallet' },
  { title: 'Пенсия умершего', category: 'Пособия и выплаты', icon: 'Banknote' },
  { title: 'Страховое возмещение', category: 'Пособия и выплаты', icon: 'Shield' },
  { title: 'Вступление в наследство', category: 'Наследство', icon: 'Scale' },
  { title: 'Переоформление имущества', category: 'Наследство', icon: 'Home' },
  { title: 'Долги и обязательства', category: 'Наследство', icon: 'AlertCircle' },
];

export const ceremony = {
  invites: { sent: 12, total: 20 },
  donations: { amount: 32500, goal: 50000 },
  checklist: [
    { text: 'Выбрать зал прощания', done: true },
    { text: 'Подготовка тела', done: true },
    { text: 'Заказать транспорт', done: true },
    { text: 'Цветы и венки', done: true },
    { text: 'Выбрать музыку', done: false },
    { text: 'Заказать поминальный обед', done: false },
  ],
};

export const chatMessages = [
  { from: 'concierge', name: 'Консьерж Анна', text: 'Здравствуйте! Я ваш персональный консьерж. Чем могу помочь?', time: '09:15' },
  { from: 'user', text: 'Здравствуйте. У меня вопрос по документам.', time: '09:16' },
  { from: 'concierge', name: 'Консьерж Анна', text: 'Конечно, слушаю вас. Какой документ вас интересует?', time: '09:16' },
  { from: 'user', text: 'Когда будет готова выписка из домовой книги?', time: '09:17' },
  { from: 'concierge', name: 'Консьерж Анна', text: 'Выписка будет готова в течение 3 рабочих дней. Я сообщу, как только получу её. Есть ещё вопросы?', time: '09:18' },
];
