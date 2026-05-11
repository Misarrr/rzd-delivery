// Базовые цены — без 50% наценки. Наценка добавляется при экспорте.
const BASE_PRODUCTS = [
  // ===== МОЛОЧНОЕ (12) =====
  { id: 'd1', cat: 'dairy', name: 'Молоко 3.2%', brand: 'Простоквашино', desc: 'Пастеризованное, 1 л', basePrice: 90, kbju: '60 ккал · Б 2.9 · Ж 3.2 · У 4.7' },
  { id: 'd2', cat: 'dairy', name: 'Молоко 2.5%', brand: 'Домик в деревне', desc: 'Ультрапастеризованное, 950 мл', basePrice: 86, kbju: '53 ккал · Б 2.9 · Ж 2.5 · У 4.7' },
  { id: 'd3', cat: 'dairy', name: 'Молоко 3.5%', brand: 'Вкуснотеево', desc: 'Отборное, 900 мл', basePrice: 99, kbju: '64 ккал · Б 3.0 · Ж 3.5 · У 4.7' },
  { id: 'd4', cat: 'dairy', name: 'Йогурт клубника', brand: 'Активиа', desc: 'Питьевой, 260 г', basePrice: 59, kbju: '78 ккал · Б 2.9 · Ж 1.5 · У 13.1' },
  { id: 'd5', cat: 'dairy', name: 'Йогурт натуральный', brand: 'Чудо', desc: 'Без добавок, 290 г', basePrice: 50, kbju: '70 ккал · Б 3.2 · Ж 2.5 · У 9.0' },
  { id: 'd6', cat: 'dairy', name: 'Йогурт греческий', brand: 'Epica', desc: 'С персиком, 130 г', basePrice: 63, kbju: '92 ккал · Б 5.4 · Ж 2.0 · У 13.5' },
  { id: 'd7', cat: 'dairy', name: 'Сыр Российский', brand: 'Брест-Литовск', desc: 'Полутвёрдый, 200 г', basePrice: 146, kbju: '364 ккал · Б 23 · Ж 30 · У 0' },
  { id: 'd8', cat: 'dairy', name: 'Сыр Маасдам', brand: 'Hochland', desc: 'Нарезка, 150 г', basePrice: 179, kbju: '370 ккал · Б 25 · Ж 28 · У 1.0' },
  { id: 'd9', cat: 'dairy', name: 'Сливки 10%', brand: 'Петмол', desc: 'Питьевые, 500 мл', basePrice: 106, kbju: '118 ккал · Б 3.0 · Ж 10 · У 4.0' },
  { id: 'd10', cat: 'dairy', name: 'Творог 5%', brand: 'Простоквашино', desc: 'Мягкий, 200 г', basePrice: 90, kbju: '121 ккал · Б 16 · Ж 5.0 · У 3.0' },
  { id: 'd11', cat: 'dairy', name: 'Кефир 1%', brand: 'Био-Баланс', desc: 'Питьевой, 930 мл', basePrice: 79, kbju: '38 ккал · Б 2.8 · Ж 1.0 · У 4.0' },
  { id: 'd12', cat: 'dairy', name: 'Сметана 15%', brand: 'Домик в деревне', desc: 'Густая, 300 г', basePrice: 96, kbju: '158 ккал · Б 2.6 · Ж 15 · У 3.6' },

  // ===== ФРУКТЫ И ОВОЩИ (10) =====
  { id: 'f1', cat: 'fruits', name: 'Бананы', brand: 'Эквадор', desc: 'Спелые, 1 кг', basePrice: 79, kbju: '89 ккал · Б 1.1 · Ж 0.3 · У 23' },
  { id: 'f2', cat: 'fruits', name: 'Яблоки Гала', brand: 'Краснодар', desc: 'Сладкие, 1 кг', basePrice: 106, kbju: '52 ккал · Б 0.4 · Ж 0.4 · У 14' },
  { id: 'f3', cat: 'fruits', name: 'Мандарины', brand: 'Марокко', desc: 'Без косточек, 1 кг', basePrice: 143, kbju: '53 ккал · Б 0.8 · Ж 0.3 · У 13' },
  { id: 'f4', cat: 'fruits', name: 'Огурцы', brand: 'Тепличные', desc: 'Гладкие, 500 г', basePrice: 90, kbju: '15 ккал · Б 0.8 · Ж 0.1 · У 3.6' },
  { id: 'f5', cat: 'fruits', name: 'Помидоры черри', brand: 'Eco Culture', desc: 'На ветке, 250 г', basePrice: 116, kbju: '18 ккал · Б 0.9 · Ж 0.2 · У 3.9' },
  { id: 'f6', cat: 'fruits', name: 'Виноград белый', brand: 'Армения', desc: 'Кишмиш, 500 г', basePrice: 163, kbju: '69 ккал · Б 0.7 · Ж 0.2 · У 18' },
  { id: 'f7', cat: 'fruits', name: 'Груши Конференц', brand: 'Бельгия', desc: 'Сочные, 1 кг', basePrice: 133, kbju: '57 ккал · Б 0.4 · Ж 0.1 · У 15' },
  { id: 'f8', cat: 'fruits', name: 'Авокадо', brand: 'Перу', desc: 'Хасс, спелое, 1 шт', basePrice: 86, kbju: '160 ккал · Б 2.0 · Ж 15 · У 9.0' },
  { id: 'f9', cat: 'fruits', name: 'Морковь мытая', brand: 'Дары Природы', desc: 'Молодая, 700 г', basePrice: 59, kbju: '41 ккал · Б 0.9 · Ж 0.2 · У 9.6' },
  { id: 'f10', cat: 'fruits', name: 'Лимоны', brand: 'Турция', desc: 'Сетка 500 г', basePrice: 96, kbju: '34 ккал · Б 0.9 · Ж 0.1 · У 3.0' },

  // ===== БАКАЛЕЯ И НАПИТКИ (14) =====
  { id: 'g1', cat: 'grocery', name: 'Сок апельсиновый', brand: 'Rich', desc: 'С мякотью, 1 л', basePrice: 146, kbju: '46 ккал · Б 0.7 · Ж 0.1 · У 11' },
  { id: 'g2', cat: 'grocery', name: 'Сок яблочный', brand: 'Добрый', desc: 'Осветлённый, 1 л', basePrice: 110, kbju: '42 ккал · Б 0.1 · Ж 0.1 · У 10' },
  { id: 'g3', cat: 'grocery', name: 'Сок мультифрут', brand: 'J7', desc: 'Тропик, 0.97 л', basePrice: 133, kbju: '50 ккал · Б 0.5 · Ж 0.1 · У 12' },
  { id: 'g4', cat: 'grocery', name: 'Кофе растворимый', brand: 'Jacobs Monarch', desc: 'Сублимированный, 95 г', basePrice: 259, kbju: '94 ккал · Б 14 · Ж 0.5 · У 9.0' },
  { id: 'g5', cat: 'grocery', name: 'Кофе в зёрнах', brand: 'Jardin', desc: 'Колумбия, 250 г', basePrice: 363, kbju: '0 ккал' },
  { id: 'g6', cat: 'grocery', name: 'Чай чёрный', brand: 'Greenfield', desc: 'Earl Grey, 25 пак', basePrice: 113, kbju: '1 ккал' },
  { id: 'g7', cat: 'grocery', name: 'Чай зелёный', brand: 'Lipton', desc: 'Green Classic, 20 пак', basePrice: 96, kbju: '1 ккал' },
  { id: 'g8', cat: 'grocery', name: 'Сахар-песок', brand: 'Чайкофский', desc: 'Рафинад, 500 г', basePrice: 53, kbju: '399 ккал · У 99' },
  { id: 'g9', cat: 'grocery', name: 'Печенье овсяное', brand: 'Юбилейное', desc: 'С изюмом, 230 г', basePrice: 79, kbju: '442 ккал · Б 6.5 · Ж 16 · У 67' },
  { id: 'g10', cat: 'grocery', name: 'Печенье песочное', brand: 'Орион', desc: 'Choco Pie, 6 шт', basePrice: 106, kbju: '442 ккал · Б 4.4 · Ж 18 · У 65' },
  { id: 'g11', cat: 'grocery', name: 'Хлеб бородинский', brand: 'Хлебный Дом', desc: 'Нарезка, 390 г', basePrice: 59, kbju: '208 ккал · Б 6.9 · Ж 1.3 · У 40' },
  { id: 'g12', cat: 'grocery', name: 'Хлеб пшеничный', brand: 'Каравай', desc: 'Нарезка, 400 г', basePrice: 50, kbju: '242 ккал · Б 8.1 · Ж 1.0 · У 49' },
  { id: 'g13', cat: 'grocery', name: 'Вода минеральная', brand: 'Святой Источник', desc: 'Без газа, 1.5 л', basePrice: 43, kbju: '0 ккал' },
  { id: 'g14', cat: 'grocery', name: 'Вода газированная', brand: 'Боржоми', desc: 'Стекло, 0.5 л', basePrice: 96, kbju: '0 ккал' },

  // ===== СНЕКИ И СЛАДОСТИ (8) =====
  { id: 's1', cat: 'snacks', name: 'Шоколад молочный', brand: 'Алёнка', desc: 'Плитка, 90 г', basePrice: 79, kbju: '534 ккал · Б 6.3 · Ж 31 · У 56' },
  { id: 's2', cat: 'snacks', name: 'Шоколад горький', brand: 'Бабаевский', desc: '75% какао, 100 г', basePrice: 113, kbju: '540 ккал · Б 8.0 · Ж 36 · У 47' },
  { id: 's3', cat: 'snacks', name: 'Шоколад с орехами', brand: 'Milka', desc: 'Фундук, 85 г', basePrice: 96, kbju: '548 ккал · Б 7.0 · Ж 33 · У 56' },
  { id: 's4', cat: 'snacks', name: 'Чипсы со сметаной', brand: "Lay's", desc: 'Сметана и лук, 81 г', basePrice: 73, kbju: '519 ккал · Б 6.0 · Ж 31 · У 53' },
  { id: 's5', cat: 'snacks', name: 'Чипсы краб', brand: 'Русская картошка', desc: 'Краб, 80 г', basePrice: 66, kbju: '511 ккал · Б 5.5 · Ж 30 · У 54' },
  { id: 's6', cat: 'snacks', name: 'Орехи кешью', brand: 'Кедр Подаръ', desc: 'Жареные, 150 г', basePrice: 239, kbju: '600 ккал · Б 18 · Ж 48 · У 22' },
  { id: 's7', cat: 'snacks', name: 'Сухофрукты микс', brand: 'Семушка', desc: 'Курага, чернослив, 200 г', basePrice: 163, kbju: '270 ккал · Б 2.4 · Ж 0.5 · У 65' },
  { id: 's8', cat: 'snacks', name: 'Конфеты ассорти', brand: 'Коркунов', desc: 'Молочный шоколад, 110 г', basePrice: 196, kbju: '550 ккал · Б 6.0 · Ж 36 · У 50' },

  // ===== ГИГИЕНА (12) =====
  { id: 'h1', cat: 'hygiene', name: 'Зубная щётка', brand: 'Oral-B', desc: 'Средняя жёсткость', basePrice: 159 },
  { id: 'h2', cat: 'hygiene', name: 'Зубная паста', brand: 'Colgate', desc: 'Total 12, 75 мл', basePrice: 199 },
  { id: 'h3', cat: 'hygiene', name: 'Паста отбеливающая', brand: 'Splat', desc: 'Whitening, 100 мл', basePrice: 239 },
  { id: 'h4', cat: 'hygiene', name: 'Мыло жидкое', brand: 'Dove', desc: 'Бережный уход, 250 мл', basePrice: 219 },
  { id: 'h5', cat: 'hygiene', name: 'Мыло туалетное', brand: 'Palmolive', desc: 'Молоко и мёд, 90 г', basePrice: 79 },
  { id: 'h6', cat: 'hygiene', name: 'Шампунь', brand: 'Head & Shoulders', desc: 'Против перхоти, 200 мл', basePrice: 299 },
  { id: 'h7', cat: 'hygiene', name: 'Гель для душа', brand: 'Nivea', desc: 'Свежий заряд, 250 мл', basePrice: 269 },
  { id: 'h8', cat: 'hygiene', name: 'Дезодорант', brand: 'Rexona', desc: 'Антиперспирант, 150 мл', basePrice: 259 },
  { id: 'h9', cat: 'hygiene', name: 'Ватные палочки', brand: 'Cleanic', desc: '200 шт', basePrice: 99 },
  { id: 'h10', cat: 'hygiene', name: 'Ватные диски', brand: 'Bella Cotton', desc: '120 шт', basePrice: 149 },
  { id: 'h11', cat: 'hygiene', name: 'Влажные салфетки', brand: 'Aura', desc: 'Антибактериальные, 30 шт', basePrice: 89 },
  { id: 'h12', cat: 'hygiene', name: 'Бритва одноразовая', brand: 'Gillette', desc: 'Blue II, 5 шт', basePrice: 199 },

  // ===== МЕДИКАМЕНТЫ (12) =====
  { id: 'm1', cat: 'medicine', name: 'Парацетамол', brand: '500 мг, 20 таб', desc: 'Жаропонижающее', basePrice: 79 },
  { id: 'm2', cat: 'medicine', name: 'Ибупрофен', brand: '200 мг, 20 таб', desc: 'Обезболивающее', basePrice: 119 },
  { id: 'm3', cat: 'medicine', name: 'Зиртек', brand: 'Капли, 10 мл', desc: 'От аллергии', basePrice: 459 },
  { id: 'm4', cat: 'medicine', name: 'Бинт стерильный', brand: '5×7 см', desc: 'Перевязочный материал', basePrice: 49 },
  { id: 'm5', cat: 'medicine', name: 'Пластырь набор', brand: 'Hartmann', desc: '20 шт разных размеров', basePrice: 159 },
  { id: 'm6', cat: 'medicine', name: 'Зелёнка', brand: 'Бриллиантовый', desc: '10 мл, флакон', basePrice: 39 },
  { id: 'm7', cat: 'medicine', name: 'Йод', brand: 'Раствор спиртовой', desc: '10 мл, флакон', basePrice: 35 },
  { id: 'm8', cat: 'medicine', name: 'Уголь активированный', brand: '250 мг, 10 таб', desc: 'При отравлении', basePrice: 29 },
  { id: 'm9', cat: 'medicine', name: 'Полисорб', brand: 'Полисорб, 12 г', desc: 'Энтеросорбент', basePrice: 199 },
  { id: 'm10', cat: 'medicine', name: 'Гексорал', brand: 'Гексорал', desc: 'Спрей для горла, 40 мл', basePrice: 379 },
  { id: 'm11', cat: 'medicine', name: 'Капли в нос', brand: 'Тизин', desc: 'Сосудосуживающие, 10 мл', basePrice: 219 },
  { id: 'm12', cat: 'medicine', name: 'Антисептик', brand: 'Мирамистин', desc: 'Спрей, 50 мл', basePrice: 339 },

  // ===== СТОЛОВЫЕ ПРИБОРЫ (10) =====
  { id: 't1', cat: 'tableware', name: 'Тарелки одноразовые', brand: 'Huhtamaki', desc: 'Картон, 10 шт', basePrice: 99 },
  { id: 't2', cat: 'tableware', name: 'Стаканы одноразовые', brand: 'Huhtamaki', desc: 'Бумажные 200 мл, 10 шт', basePrice: 119 },
  { id: 't3', cat: 'tableware', name: 'Вилки одноразовые', brand: 'Эконом', desc: 'Пластик, 12 шт', basePrice: 49 },
  { id: 't4', cat: 'tableware', name: 'Ложки одноразовые', brand: 'Эконом', desc: 'Пластик, 12 шт', basePrice: 49 },
  { id: 't5', cat: 'tableware', name: 'Ножи одноразовые', brand: 'Эконом', desc: 'Пластик, 12 шт', basePrice: 55 },
  { id: 't6', cat: 'tableware', name: 'Салфетки бумажные', brand: 'Zewa', desc: 'Белые, 100 шт', basePrice: 79 },
  { id: 't7', cat: 'tableware', name: 'Салфетки влажные', brand: 'Aura', desc: 'Освежающие, 15 шт', basePrice: 65 },
  { id: 't8', cat: 'tableware', name: 'Контейнер пищевой', brand: 'Huhtamaki', desc: '500 мл с крышкой, 3 шт', basePrice: 149 },
  { id: 't9', cat: 'tableware', name: 'Зубочистки', brand: 'Эконом', desc: '200 шт в коробке', basePrice: 39 },
  { id: 't10', cat: 'tableware', name: 'Полотенце бумажное', brand: 'Plushe', desc: '2 рулона', basePrice: 119 },

  // ===== ДЕТЯМ (8) =====
  { id: 'b1', cat: 'baby', name: 'Подгузники Pampers', brand: 'Premium Care S4', desc: '7-14 кг, 20 шт', basePrice: 699 },
  { id: 'b2', cat: 'baby', name: 'Подгузники Huggies', brand: 'Elite Soft S3', desc: '5-9 кг, 21 шт', basePrice: 619 },
  { id: 'b3', cat: 'baby', name: 'Салфетки детские', brand: 'Pampers Aqua Pure', desc: '48 шт', basePrice: 199 },
  { id: 'b4', cat: 'baby', name: 'Детское пюре', brand: 'ФрутоНяня', desc: 'Яблоко-груша, 100 г', basePrice: 59 },
  { id: 'b5', cat: 'baby', name: 'Детский сок', brand: 'Агуша', desc: 'Яблоко, 200 мл', basePrice: 49 },
  { id: 'b6', cat: 'baby', name: 'Детское печенье', brand: 'Heinz', desc: 'Растворимое, 60 г', basePrice: 99 },
  { id: 'b7', cat: 'baby', name: 'Соска-пустышка', brand: 'Avent', desc: 'Силикон, 6 м+', basePrice: 359 },
  { id: 'b8', cat: 'baby', name: 'Раскраска', brand: 'Hatber', desc: 'А4, 16 страниц', basePrice: 89 },

  // ===== СУВЕНИРЫ РЖД (18) =====
  { id: 'sv1', cat: 'souvenirs', name: 'Магнит «Сапсан»', brand: 'РЖД', desc: 'Виниловый магнит на холодильник', basePrice: 199 },
  { id: 'sv2', cat: 'souvenirs', name: 'Магнит «Ласточка»', brand: 'РЖД', desc: 'Виниловый магнит на холодильник', basePrice: 199 },
  { id: 'sv3', cat: 'souvenirs', name: 'Набор магнитов «Города»', brand: 'РЖД', desc: 'Москва-Петербург, 2 шт', basePrice: 339 },
  { id: 'sv4', cat: 'souvenirs', name: 'Кружка «РЖД»', brand: 'РЖД', desc: 'Керамика, 330 мл, лого', basePrice: 399 },
  { id: 'sv5', cat: 'souvenirs', name: 'Кружка-термос «Сапсан»', brand: 'РЖД', desc: 'С принтом, 350 мл', basePrice: 599 },
  { id: 'sv6', cat: 'souvenirs', name: 'Модель «Сапсан» 1:87', brand: 'РЖД Коллекция', desc: 'Коллекционная модель электропоезда', basePrice: 2299 },
  { id: 'sv7', cat: 'souvenirs', name: 'Модель «Ласточка» 1:87', brand: 'РЖД Коллекция', desc: 'Коллекционная модель электропоезда', basePrice: 2199 },
  { id: 'sv8', cat: 'souvenirs', name: 'Модель ЭП20', brand: 'РЖД Коллекция', desc: 'Электровоз пассажирский, 1:87', basePrice: 2599 },
  { id: 'sv9', cat: 'souvenirs', name: 'Футболка «РЖД»', brand: 'РЖД', desc: 'Хлопок, размеры M / L / XL', basePrice: 859 },
  { id: 'sv10', cat: 'souvenirs', name: 'Футболка «Сапсан»', brand: 'РЖД', desc: 'Хлопок 100%, принт спереди', basePrice: 989 },
  { id: 'sv11', cat: 'souvenirs', name: 'Плед фирменный', brand: 'РЖД', desc: 'Флис, 130×170 см, красный', basePrice: 1259 },
  { id: 'sv12', cat: 'souvenirs', name: 'Открытки «История РЖД»', brand: 'РЖД', desc: 'Набор из 12 открыток', basePrice: 259 },
  { id: 'sv13', cat: 'souvenirs', name: 'Брелок «Вагон»', brand: 'РЖД', desc: 'Металл, на ключи', basePrice: 199 },
  { id: 'sv14', cat: 'souvenirs', name: 'Брелок «Локомотив»', brand: 'РЖД', desc: 'Металл, эмаль', basePrice: 239 },
  { id: 'sv15', cat: 'souvenirs', name: 'Маскот «Машинист Лёва»', brand: 'РЖД', desc: 'Мягкая игрушка, 25 см', basePrice: 859 },
  { id: 'sv16', cat: 'souvenirs', name: 'Маскот «Проводница Аня»', brand: 'РЖД', desc: 'Мягкая игрушка, 25 см', basePrice: 859 },
  { id: 'sv17', cat: 'souvenirs', name: 'Шарф фирменный', brand: 'РЖД', desc: 'Хлопок, красно-серый', basePrice: 659 },
  { id: 'sv18', cat: 'souvenirs', name: 'Блокнот «РЖД»', brand: 'РЖД', desc: 'А5, 80 листов, твёрдая обл.', basePrice: 329 },
];

// Применяем «экстренную» наценку 50% к каждой позиции
export const ALL_PRODUCTS = BASE_PRODUCTS.map(p => ({
  ...p,
  price: Math.round(p.basePrice * 1.5),
}));

// Хелпер для получения товара по id
export const getProduct = (id) => ALL_PRODUCTS.find(p => p.id === id);
