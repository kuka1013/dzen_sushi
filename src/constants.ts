export type Category = 'Rolls' | 'Nigiri' | 'Sets' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: Category;
  image: string;
  isPopular?: boolean;
  rating: number;
}

export const MENU_ITEMS: MenuItem[] = [
  // Rolls (24 items)
  { id: 'r1', name: 'Черный Дракон', description: 'Копченый угорь, авокадо, сливочный сыр, рис.', price: '850₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800', isPopular: true, rating: 4.9 },
  { id: 'r2', name: 'Филадельфия', description: 'Свежий лосось, нежный сливочный сыр, хрустящий огурец, рис, нори.', price: '720₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=800', rating: 4.8 },
  { id: 'r3', name: 'Калифорния', description: 'Мясо снежного краба, спелое авокадо, огурец, икра масаго, японский майонез.', price: '680₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&q=80&w=800', rating: 4.7 },
  { id: 'r4', name: 'Опаленный ролл', description: 'Опаленный лосось, гребешок, сливочный сыр, трюфельное масло, острый соус.', price: '920₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800', isPopular: true, rating: 5.0 },
  { id: 'r5', name: 'Дракон Люкс', description: 'Креветка в темпуре, копченый угорь, соус терияки, микрозелень.', price: '950₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1559466273-d95e72debaf8?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 'r6', name: 'Спайси Тунец', description: 'Свежий тунец, острый соус кимчи, зеленый лук, огурец.', price: '780₽', category: 'Rolls', image: 'https://aif-s3.aif.ru/images/017/951/93c887eae8b3373127011769a4dff143.jpg', rating: 4.8 },
  { id: 'r7', name: 'Ясай маки', description: 'Огурец, авокадо, салат айсберг, болгарский перец, белый кунжут.', price: '450₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800', rating: 4.5 },
  { id: 'r8', name: 'Токио', description: 'Лосось, угорь, сливочный сыр, спайси соус, кунжут.', price: '820₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=800', rating: 4.8 },
  { id: 'r9', name: 'Окинава', description: 'Креветка, авокадо, манго, соус манго-чили.', price: '760₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&q=80&w=800', rating: 4.6 },
  { id: 'r10', name: 'Аляска', description: 'Краб, сливочный сыр, огурец, кунжут.', price: '680₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800', rating: 4.7 },
  { id: 'r11', name: 'Канада', description: 'Лосось, угорь, сливочный сыр, соус унаги, кунжут.', price: '890₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1559466273-d95e72debaf8?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 'r12', name: 'Вулкан', description: 'Острый лосось, спайси соус, тобико, хрустящий лук.', price: '790₽', category: 'Rolls', image: 'https://yanagiba.net/__/images/menuProduct/67951e68cba49_w900_jpg.webp', rating: 4.6 },
  { id: 'r13', name: 'Сакура', description: 'Лосось, сливочный сыр, икра красная.', price: '850₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800', rating: 4.8 },
  { id: 'r14', name: 'Золотой Дракон', description: 'Угорь, креветка темпура, спайси соус, унаги соус.', price: '980₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=800', rating: 5.0 },
  { id: 'r15', name: 'Унаги маки', description: 'Копченый угорь, рис, нори, унаги соус, кунжут.', price: '520₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&q=80&w=800', rating: 4.5 },
  { id: 'r16', name: 'Сяке маки', description: 'Свежий лосось, рис, нори.', price: '480₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800', rating: 4.6 },
  { id: 'r17', name: 'Текка маки', description: 'Свежий тунец, рис, нори.', price: '500₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1559466273-d95e72debaf8?auto=format&fit=crop&q=80&w=800', rating: 4.7 },
  { id: 'r18', name: 'Каппа маки', description: 'Свежий огурец, рис, нори, кунжут.', price: '250₽', category: 'Rolls', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSolIUSSTs3j-7dT5DQGZi7wxyIcM6CfPlNtw&s', rating: 4.5 },
  { id: 'r19', name: 'Чиз ролл', description: 'Сливочный сыр, рис, нори.', price: '300₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800', rating: 4.4 },
  { id: 'r20', name: 'Темпура Эби', description: 'Креветка темпура, сливочный сыр, огурец.', price: '750₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 'r21', name: 'Темпура Сяке', description: 'Лосось, сливочный сыр, огурец, кляр.', price: '780₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?auto=format&fit=crop&q=80&w=800', rating: 4.8 },
  { id: 'r22', name: 'Запеченный с крабом', description: 'Краб, сливочный сыр, сырный соус, массаго.', price: '690₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&fit=crop&q=80&w=800', rating: 4.7 },
  { id: 'r23', name: 'Запеченный с угрем', description: 'Угорь, сливочный сыр, спайси соус, унаги соус.', price: '820₽', category: 'Rolls', image: 'https://images.unsplash.com/photo-1559466273-d95e72debaf8?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 'r24', name: 'Тигр маки', description: 'Тигровая креветка, авокадо, манго соус, тобико.', price: '880₽', category: 'Rolls', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9V6ihQAVV-0CPPOHsup7GQHabF6ZaC4ZTxw&s', rating: 4.9 },
  
  // Nigiri (16 items)
  { id: 'n1', name: 'Нигири Лосось', description: 'Ломтик нежного атлантического лосося на подушке из риса.', price: '210₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 'n2', name: 'Нигири Тунец', description: 'Стейк тунца блюфин высшего качества на фирменном рисе.', price: '280₽', category: 'Nigiri', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJjyzZS85IF3mnCW3iaVQrl_vRb5DkVS2xtg&s', rating: 5.0 },
  { id: 'n3', name: 'Нигири Угорь', description: 'Копченый угорь, соус унаги, тонкая полоска нори.', price: '310₽', category: 'Nigiri', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJII5rDbW1whEGK7SO3tbJ8woxDRHWwzISlw&s', rating: 4.9 },
  { id: 'n4', name: 'Нигири Креветка', description: 'Тигровая креветка, приготовленная по особому рецепту.', price: '250₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&q=80&w=800', rating: 4.6 },
  { id: 'n5', name: 'Нигири Гребешок', description: 'Свежий дальневосточный гребешок на рисе.', price: '320₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800', rating: 4.8 },
  { id: 'n6', name: 'Нигири Краб', description: 'Снежный краб, рис, нори.', price: '290₽', category: 'Nigiri', image: 'https://images.squarespace-cdn.com/content/v1/5c9ad911c2ff6119695036bc/1554253899068-L80T1TNB3OF606PZ8YMZ/crab+nigiri.jpg?format=1500w', rating: 4.7 },
  { id: 'n7', name: 'Нигири Осьминог', description: 'Ломтик осьминога в традиционном исполнении.', price: '260₽', category: 'Nigiri', image: 'https://img.freepik.com/premium-photo/octopus-nigiri-sushi_70216-722.jpg', rating: 4.5 },
  { id: 'n8', name: 'Нигири Омлет Томаго', description: 'Японский омлет томагояки, рис, спайси соус.', price: '180₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&q=80&w=800', rating: 4.4 },
  { id: 'n9', name: 'Гункан Спайси Сяке', description: 'Лосось, спайси соус, рис, нори.', price: '230₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800', rating: 4.8 },
  { id: 'n10', name: 'Гункан Спайси Магуро', description: 'Тунец, спайси соус, рис, нори.', price: '290₽', category: 'Nigiri', image: 'https://kanso.by/wp-content/uploads/2023/07/gunkan-ugor-spajsi.jpg', rating: 4.9 },
  { id: 'n11', name: 'Гункан Спайси Унаги', description: 'Угорь, спайси соус, рис, нори.', price: '320₽', category: 'Nigiri', image: 'https://bel-posto.ru/uploads/catalog/japonskaja/gunkan-spajsi-unagi.jpg', rating: 4.8 },
  { id: 'n12', name: 'Гункан Икура', description: 'Красная икра лосося, рис, нори.', price: '450₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&q=80&w=800', rating: 5.0 },
  { id: 'n13', name: 'Гункан Чука', description: 'Салат чука, ореховый соус, рис, нори.', price: '190₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=800', rating: 4.6 },
  { id: 'n14', name: 'Гункан Тобико', description: 'Икра летучей рыбы тобико, рис, нори.', price: '240₽', category: 'Nigiri', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxxgd4LUxRZQwRfgQOQLC4GUnnOTlH32V3GQ&s', rating: 4.7 },
  { id: 'n15', name: 'Опаленный лосось нигири', description: 'Опаленный лосось, трюфельное масло, соль.', price: '240₽', category: 'Nigiri', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0mn8e0mGeqWdeNGJHWksAk5QgtaK9Qa2Jag&s', rating: 4.9 },
  { id: 'n16', name: 'Опаленный тунец нигири', description: 'Опаленный тунец, пряности, сладкий соус чили.', price: '310₽', category: 'Nigiri', image: 'https://images.unsplash.com/photo-1617196034183-421b4917c92d?auto=format&fit=crop&q=80&w=800', rating: 5.0 },

  // Sets (10 items)
  { id: 's1', name: 'Сет Дзен', description: 'Премиальный набор из 48 кусочков: Филадельфия (8 шт), Калифорния (8 шт), Черный Дракон (8 шт), Золотой Дракон (8 шт), Нигири лосось (4 шт), Нигири тунец (4 шт), Гункан икура (4 шт), Гункан спайси сяке (4 шт).', price: '3800₽', category: 'Sets', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800', isPopular: true, rating: 5.0 },
  { id: 's2', name: 'Сет Сатори', description: '24 кусочка. Лучший выбор для двоих: Запеченный с крабом (8 шт), Запеченный с угрем (8 шт), Филадельфия (8 шт).', price: '2100₽', category: 'Sets', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRZtW158w7wZhb43J3_RqnNkHehStnETuttQ&s', rating: 4.8 },
  { id: 's3', name: 'Сет Токио', description: 'Большой набор классики. 36 кусочков: Сяке маки (8 шт), Текка маки (8 шт), Каппа маки (8 шт), Нигири лосось (4 шт), Нигири тунец (4 шт), Нигири угорь (4 шт).', price: '3200₽', category: 'Sets', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 's4', name: 'Сет Осака', description: 'Теплый сет. 24 кусочка: Темпура Эби (8 шт), Темпура Сяке (8 шт), Запеченный с крабом (8 шт).', price: '2400₽', category: 'Sets', image: 'https://bazilico-pizza.ru/image/cache/catalog/products/set-osaka-500x500.jpg', rating: 4.8 },
  { id: 's5', name: 'Сет Киото', description: '24 кусочка: Калифорния (8 шт), Аляска (8 шт), Ясай маки (8 шт).', price: '1900₽', category: 'Sets', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800', rating: 4.7 },
  { id: 's6', name: 'Сет Классика', description: 'Только классика. 32 кусочка: Сяке маки (8 шт), Каппа маки (8 шт), Текка маки (8 шт), Унаги маки (8 шт).', price: '1400₽', category: 'Sets', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLWcvOB17OvzdoMeFjiv5ImkRBThkfE-7QDQ&s', rating: 4.6 },
  { id: 's7', name: 'Сет Люкс', description: 'Изысканный сет. 24 кусочка: Опаленный ролл (8 шт), Дракон Люкс (8 шт), Золотой Дракон (8 шт).', price: '5600₽', category: 'Sets', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800', rating: 5.0 },
  { id: 's8', name: 'Сет Самурай', description: 'Острый сет. 24 кусочка: Спайси Тунец (8 шт), Вулкан (8 шт), Гункан Спайси Сяке (4 шт), Гункан Спайси Магуро (4 шт).', price: '2300₽', category: 'Sets', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-YjGk4oRRSH9CweDURjRhR4Xd7Jj1n4TxyA&s', rating: 4.8 },
  { id: 's9', name: 'Сет Филадельфия', description: '24 кусочка: Филадельфия классическая (8 шт), Филадельфия с угрем (8 шт), Нигири с лососем (8 шт).', price: '2800₽', category: 'Sets', image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800', rating: 4.9 },
  { id: 's10', name: 'Сет Для двоих', description: 'Романтический ужин. 24 кусочка: Филадельфия (8 шт), Калифорния (8 шт), Токио (8 шт).', price: '2500₽', category: 'Sets', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVDa6Ugit5e8ADB1Vr6wlDnjy0izR0MCYqdg&s', rating: 4.7 },

  // Drinks (10 items)
  { id: 'd1', name: 'Сенча Премиум', description: 'Классический японский зеленый чай с мягким травянистым вкусом.', price: '350₽', category: 'Drinks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-I7riBMWUAeGNCaXCrzpwY-S_pIoni9uCIg&s', rating: 4.9 },
  { id: 'd2', name: 'Лимонад Юдзу', description: 'Освежающий напиток на основе сока японского цитруса юдзу и мяты.', price: '420₽', category: 'Drinks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuJgYHq_GUq3Ck6-dEJxxGHWxZzQQuA2mQmw&s', rating: 5.0 },
  { id: 'd3', name: 'Кола (0.33)', description: 'Классическая кола в стекле.', price: '250₽', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800', rating: 4.7 },
  { id: 'd4', name: 'Матча Латте', description: 'Нежный японский чай матча с воздушным молоком.', price: '380₽', category: 'Drinks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrOjUnFas1OI6nQwhVOlvpKntQXSkRyxNV-w&s', rating: 4.8 },
  { id: 'd5', name: 'Генмайча', description: 'Зеленый чай с обжаренным рисом.', price: '320₽', category: 'Drinks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmAHDaxvU45y5EB655_qFZDgHMZ5l2wQiqyQ&s', rating: 4.7 },
  { id: 'd6', name: 'Кола Зеро', description: 'Кола без сахара, 0.33', price: '250₽', category: 'Drinks', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800', rating: 4.6 },
  { id: 'd7', name: 'Спрайт', description: 'Освежающий лимонный напиток, 0.33', price: '250₽', category: 'Drinks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyxRavjVcdPABj73wgqlS64kntICcJRkhLmw&s', rating: 4.5 },
  { id: 'd8', name: 'Асахи (б/а)', description: 'Японское пиво безалкогольное.', price: '450₽', category: 'Drinks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-Tfdccv3YbwGDva6wOkhEPD5EqFId58lv-A&s', rating: 4.8 },
  { id: 'd9', name: 'Минеральная вода', description: 'Минеральная негазированная.', price: '200₽', category: 'Drinks', image: 'https://basket-15.wbbasket.ru/vol2210/part221053/221053706/images/c516x688/1.webp', rating: 4.4 },
  { id: 'd10', name: 'Сливовое вино (б/а)', description: 'Освежающий легкий сливовый напиток.', price: '500₽', category: 'Drinks', image: 'https://winehelp2.ru/upload/iblock/206/a54efym6m3lbu924dzgm5hcdueh1ealp.webp', rating: 4.9 }
];
