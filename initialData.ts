import { Dish, QuickAddOn, TableItem, TasteComment, TasteTagId } from '../types';

export const TASTE_TAG_ORDER: TasteTagId[] = [
  'less_spicy',
  'medium_spicy',
  'extra_spicy',
  'no_onion',
  'less_cheese',
];

export const QUICK_ADDONS: QuickAddOn[] = [
  {
    id: 'addon-iced-milo',
    name: {
      en: 'Iced Milo',
      ta: 'ஐஸ் மைலோ',
      si: 'අයිස්ඩ් මයිලෝ',
    },
    price: 450,
  },
  {
    id: 'addon-extra-cheese',
    name: {
      en: 'Extra Cheese',
      ta: 'கூடுதல் சீஸ்',
      si: 'අමතර චීස්',
    },
    price: 250,
  },
  {
    id: 'addon-fried-egg',
    name: {
      en: 'Fried Egg',
      ta: 'பொரித்த முட்டை',
      si: 'බැදපු බිත්තර',
    },
    price: 150,
  },
  {
    id: 'addon-garlic-chili',
    name: {
      en: 'Garlic & Chili Dip',
      ta: 'பூண்டு & மிளகாய் சாஸ்',
      si: 'සුදුළූණු හා මිරිස් සෝස්',
    },
    price: 120,
  },
];

export const INITIAL_MAIN_DISHES: Dish[] = [
  {
    id: 'dish-biryani',
    category: 'main',
    badge: 'chefs_pick',
    name: {
      en: 'Chicken Dum Biryani',
      ta: 'சிக்கன் தம் பிரியாணி',
      si: 'චිකන් දම් බිරියානි',
    },
    description: {
      en: 'Saffron basmati rice slow-steamed with spiced roast chicken, fried onions & mint.',
      ta: 'குங்குமப்பூ பாசுமதி அரிசி, மசாலா கோழி, பொரித்த வெங்காயம் மற்றும் புதினாவுடன் தம் செய்த பிரியாணி.',
      si: 'කුංකුම බාස්මති සහල්, කුළුබඩු දැමූ කුකුළු මස්, බැදපු ළූණු සහ මිංචි සමඟ දම් කළ බිරියානි.',
    },
    price: 1450.0,
    image: '/src/assets/images/chicken_dum_biryani_1795627190556.jpg',
    soldOut: false,
  },
  {
    id: 'dish-cheese-kottu',
    category: 'main',
    badge: 'popular',
    name: {
      en: 'Cheese Chicken Kottu',
      ta: 'சீஸ் சிக்கன் கொத்து',
      si: 'චීස් චිකන් කොත්තු',
    },
    description: {
      en: 'Chopped godamba roti wok-tossed with spiced chicken, curry leaves & melted cheddar.',
      ta: 'கொத்து ரொட்டி, மசாலா கோழி, கறிவேப்பிலை மற்றும் உருகிய செடார் சீஸ் கலந்த சுவையான கொத்து.',
      si: 'කැපූ ගෝදම්බ රොටි, කුළුබඩු කුකුළු මස්, කරපිංචා සහ උණු කළ චෙඩාර් චීස් මිශ්‍ර කොත්තු.',
    },
    price: 1350.0,
    image: '/src/assets/images/cheese_chicken_kottu_1795627194242.jpg',
    soldOut: false,
  },
  {
    id: 'dish-devilled-rice',
    category: 'main',
    name: {
      en: 'Devilled Chicken Rice',
      ta: 'டெவில்டு சிக்கன் ரைஸ்',
      si: 'ඩෙවල්ඩ් චිකන් රයිස්',
    },
    description: {
      en: 'Fiery sweet-chili glazed chicken with bell peppers beside fragrant steamed basmati rice.',
      ta: 'காரசார சாஸில் வதக்கிய டெவில்டு கோழி, குடைமிளகாய் மற்றும் நறுமண பாசுமதி சாதம்.',
      si: 'මිහිරි හා සැර සෝස් සමඟ බැදපු ඩෙවල්ඩ් කුකුළු මස්, මාළු මිරිස් සහ සුවඳවත් බාස්මති බත්.',
    },
    price: 1300.0,
    image: '/src/assets/images/devilled_chicken_rice_1795627191368.jpg',
    soldOut: false,
  },
  {
    id: 'dish-egg-veg-kottu',
    category: 'main',
    name: {
      en: 'Egg & Vegetable Kottu',
      ta: 'முட்டை & காய்கறி கொத்து',
      si: 'බිත්තර සහ එළවළු කොත්තු',
    },
    description: {
      en: 'Street-style roti chopped with farm eggs, crisp carrots, leeks, and aromatic spices.',
      ta: 'புதிய காய்கறிகள், முட்டை, லீக்ஸ் மற்றும் நறுமண மசாலாவுடன் வறுத்த பாரம்பரிய கொத்து.',
      si: 'නැවුම් එළවළු, බිත්තර, ලීක්ස් සහ සුවඳවත් කුළුබඩු සමඟ බැදපු සම්ප්‍රදායික කොත්තු.',
    },
    price: 950.0,
    image: '/src/assets/images/egg_vegetable_kottu_1795627191824.jpg',
    soldOut: false,
  },
  {
    id: 'dish-crispy-burger',
    category: 'main',
    badge: 'popular',
    name: {
      en: 'Crispy Chicken Burger',
      ta: 'கிரிஸ்பி சிக்கன் பர்கர்',
      si: 'ක්‍රිස්පි චිකන් බර්ගර්',
    },
    description: {
      en: 'Golden brioche bun with crunchy fried chicken fillet, cheddar, lettuce & garlic aioli.',
      ta: 'பிரியோச் பன்னில் மொறுமொறுப்பான கோழி ஃபில்லட், சீஸ், கீரை மற்றும் பூண்டு சாஸ்.',
      si: 'බ්‍රියෝෂ් බනිස් තුළ කරකැවුණු කුකුළු මස්, චීස්, සලාද කොළ සහ සුදුළූණු සෝස්.',
    },
    price: 1250.0,
    image: '/src/assets/images/crispy_chicken_burger_1795627193302.jpg',
    soldOut: false,
  },
  {
    id: 'dish-iced-milo',
    category: 'main',
    name: {
      en: 'Iced Milo',
      ta: 'ஐஸ் மைலோ',
      si: 'අයිස්ඩ් මයිලෝ',
    },
    description: {
      en: 'Chilled velvet chocolate malt over crystal ice with rich cocoa foam & Milo dust.',
      ta: 'குளிரூட்டப்பட்ட சாக்லேட் மால்ட் பானம், மேலே மைலோ பொடி மற்றும் கோகோ நுரையுடன்.',
      si: 'අයිස් කැට සහ මයිලෝ කුඩු සමඟ සිසිල් කළ ඝන චොකලට් මෝල්ට් පානය.',
    },
    price: 450.0,
    image: '/src/assets/images/iced_milo_drink_1795627192965.jpg',
    soldOut: false,
  },
];

export const INITIAL_SNACKS: Dish[] = [
  {
    id: 'snack-chicken-rolls',
    category: 'snacks',
    badge: 'popular',
    name: {
      en: 'Crispy Chicken Rolls (2 Pcs)',
      ta: 'மொறுமொறு சிக்கன் ரோல்ஸ் (2)',
      si: 'ක්‍රිස්පි චිකන් රෝල්ස් (2)',
    },
    description: {
      en: 'Golden-crumbed Sri Lankan pastry rolls filled with spiced chicken, potato & chili sauce.',
      ta: 'மசாலா கோழி மற்றும் உருளைக்கிழங்கு நிரப்பிய மொறுமொறுப்பான ரோல்ஸ், மிளகாய் சாஸுடன்.',
      si: 'කුළුබඩු කුකුළු මස් සහ අල පිරවූ රන්වන් පැහැති රෝල්ස්, මිරිස් සෝස් සමඟ.',
    },
    price: 350.0,
    image: '/src/assets/images/crispy_chicken_rolls_1795630094857.jpg',
    soldOut: false,
  },
  {
    id: 'snack-spicy-fries',
    category: 'snacks',
    name: {
      en: 'Spicy Masala Fries',
      ta: 'மசாலா பிரெஞ்சு ஃபிரைஸ்',
      si: 'ස්පයිසි මසාලා ෆ්‍රයිස්',
    },
    description: {
      en: 'Crispy golden potato fries tossed in roasted chili spice, fried curry leaves & garlic dip.',
      ta: 'வறுத்த மிளகாய் மசாலா, கறிவேப்பிலை மற்றும் பூண்டு டிப் உடன் மொறுமொறு உருளைக்கிழங்கு ஃபிரைஸ்.',
      si: 'බැදපු මිරිස් කුඩු, කරපිංචා සහ සුදුළූණු සෝස් සමඟ රන්වන් අල පෙති.',
    },
    price: 650.0,
    image: '/src/assets/images/spicy_french_fries_1795630095068.jpg',
    soldOut: false,
  },
  {
    id: 'snack-masala-wings',
    category: 'snacks',
    badge: 'chefs_pick',
    name: {
      en: 'Masala Chicken Wings (4 Pcs)',
      ta: 'மசாலா சிக்கன் விங்ஸ் (4)',
      si: 'මසාලා චිකන් වින්ග්ස් (4)',
    },
    description: {
      en: 'Char-grilled wings glazed in smoky tamarind-chili sauce with toasted sesame & lime.',
      ta: 'புளி-மிளகாய் சாஸ், எள் மற்றும் எலுமிச்சையுடன் கரியில் வறுத்த சிக்கன் விங்ஸ்.',
      si: 'සියඹලා-මිරිස් සෝස්, තල ඇට සහ දෙහි සමඟ ග්‍රිල් කළ කුකුළු පියාපත්.',
    },
    price: 950.0,
    image: '/src/assets/images/masala_chicken_wings_1795630095473.jpg',
    soldOut: false,
  },
  {
    id: 'snack-fish-cutlets',
    category: 'snacks',
    name: {
      en: 'Crispy Fish Cutlets (3 Pcs)',
      ta: 'மீன் கட்லெட் (3)',
      si: 'මාළු කට්ලට් (3)',
    },
    description: {
      en: 'Traditional Sri Lankan spiced tuna and potato croquettes fried crisp with lime.',
      ta: 'மசாலா சூரை மீன் மற்றும் உருளைக்கிழங்கு கலந்த மொறுமொறுப்பான கட்லெட், எலுமிச்சையுடன்.',
      si: 'සාම්ප්‍රදායික කුළුබඩු ටූනා මාළු සහ අල මිශ්‍ර කරකැවුණු කට්ලට්, දෙහි සමඟ.',
    },
    price: 300.0,
    image: '/src/assets/images/crispy_fish_cutlets_1795630096035.jpg',
    soldOut: false,
  },
];

export const INITIAL_DISHES: Dish[] = [...INITIAL_MAIN_DISHES, ...INITIAL_SNACKS];

export const INITIAL_TABLES: TableItem[] = [
  { id: 'tbl-1', number: 1, seats: 2, status: 'free' },
  { id: 'tbl-2', number: 2, seats: 2, status: 'free' },
  { id: 'tbl-3', number: 3, seats: 4, status: 'free' },
  { id: 'tbl-4', number: 4, seats: 4, status: 'free' },
  { id: 'tbl-5', number: 5, seats: 6, status: 'free' },
  { id: 'tbl-6', number: 6, seats: 8, status: 'free' },
];

export const INITIAL_COMMENTS: TasteComment[] = [
  {
    id: 'cmt-1',
    dishId: 'dish-biryani',
    author: 'Kavishan',
    text: 'Rich saffron aroma and tender chicken — Medium Spicy hits the exact balance.',
    createdAt: Date.now() - 1000 * 60 * 35,
  },
  {
    id: 'cmt-2',
    dishId: 'dish-cheese-kottu',
    author: 'Nethmi',
    text: 'Creamy melted cheese with crispy roti edges, best served hot!',
    createdAt: Date.now() - 1000 * 60 * 14,
  },
];
