export type MenuCategory =
  | 'Starters'
  | 'Vegetarian'
  | 'Main Course'
  | 'Breads'
  | 'Desserts'
  | 'Beverages';

export interface SignatureDish {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  provenance: string;
  tastingNote: string;
  pairing: string;
  priceInr: number;
  category: MenuCategory;
  image: string;
  alt: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  notes: string;
  isVegetarian: boolean;
  priceInr: number;
}

export interface DiningExperience {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  capacity: string;
  setting: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  suggestedGuests: string;
  prefillNote: string;
}

export type GalleryCategory = 'All' | 'Rooftop' | 'Culinary' | 'Table & Craft';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export const IMAGES = {
  heroRooftop: '/src/assets/images/hero_rooftop_terrace_1795970901133.jpg',
  rooftopEvening: '/src/assets/images/rooftop_evening_social_1795970901482.jpg',
  rooftopDaylight: '/src/assets/images/rooftop_daylight_cafe_1795970902391.jpg',
  foodChaat: '/src/assets/images/food_row_tandoor_chaat_1795970901742.jpg',
  foodKulcha: '/src/assets/images/food_row_kulcha_burrata_1795970903713.jpg',
  foodKebab: '/src/assets/images/food_row_kebab_platter_1795970902921.jpg',
  heroDining: '/src/assets/images/hero_noor_dining_1795713582186.jpg',
  storyRooftop: '/src/assets/images/story_rooftop_warmth_1795971348655.jpg',
  storyFire: '/src/assets/images/story_kitchen_fire_1795713582449.jpg',
  paneerKhurchan: '/src/assets/images/dish_paneer_khurchan_1795713582751.jpg',
  dalNoor: '/src/assets/images/dish_dal_noor_1795713584315.jpg',
  saffronBiryani: '/src/assets/images/dish_saffron_biryani_1795713584420.jpg',
  tandooriBroccoli: '/src/assets/images/dish_tandoori_broccoli_1795713584943.jpg',
  garlicNaan: '/src/assets/images/dish_garlic_naan_1795968999720.jpg',
  ghevarCardamom: '/src/assets/images/dish_ghevar_cardamom_1795969000432.jpg',
  privateDining: '/src/assets/images/experience_private_dining_1795713586045.jpg',
  tableSetting: '/src/assets/images/gallery_table_setting_1795713585228.jpg',
  courtyardBar: '/src/assets/images/gallery_courtyard_bar_1795713587492.jpg',
} as const;

export const FOOD_SCROLL_ROW_IMAGES = [
  {
    id: 'row-kulcha',
    src: IMAGES.foodKulcha,
    alt: 'Wood-fired sourdough burrata kulcha with blistered cherry tomatoes and herb oil on the rooftop terrace',
  },
  {
    id: 'row-chaat',
    src: IMAGES.foodChaat,
    alt: 'Crispy lotus stem and roasted beetroot chaat with whipped saffron yogurt and pomegranate in golden hour sunlight',
  },
  {
    id: 'row-kebab',
    src: IMAGES.foodKebab,
    alt: 'Charred paneer and wild mushroom skewers with green mint chutney and pickled pink shallots',
  },
  {
    id: 'row-paneer',
    src: IMAGES.paneerKhurchan,
    alt: 'Paneer Khurchan served in matte stoneware with blistered heirloom tomatoes and herbs',
  },
  {
    id: 'row-ghevar',
    src: IMAGES.ghevarCardamom,
    alt: 'Crisp honeycomb ghevar with whipped cardamom cream and pistachio in warm afternoon light',
  },
] as const;

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'burrata-kulcha',
    name: 'Burrata & Tomato Kulcha',
    subtitle: 'Wood-fired sourdough · Curry-leaf oil · Blistered cherry tomatoes',
    description:
      'Long-fermented tandoori sourdough blistered crisp over live embers, topped with cool artisanal burrata, charred heirloom tomatoes, emerald curry-leaf oil, and nigella seeds.',
    provenance: 'Vegetarian · Rooftop Bakery & Tandoor',
    tastingNote:
      'Charred, smoky crust meeting cool milky richness and bright roasted tomato sweetness.',
    pairing: 'Hibiscus & Kokum Rooftop Spritz',
    priceInr: 760,
    category: 'Breads',
    image: IMAGES.foodKulcha,
    alt: 'Wood-fired sourdough kulcha topped with burrata, roasted cherry tomatoes, and curry-leaf oil',
  },
  {
    id: 'lotus-beet-chaat',
    name: 'Lotus & Beetroot Chaat',
    subtitle: 'Crisp nadru · Saffron yogurt · Pomegranate & toasted pistachio',
    description:
      'Paper-thin Kashmiri lotus stem layered with hearth-roasted ruby and golden beets, cool whipped saffron curd, tart tamarind reduction, and cracked green pistachios.',
    provenance: 'Vegetarian · Afternoon & Sunset Plate',
    tastingNote:
      'Crisp, sweet, tangy, and herbaceous—built to share outdoors as golden hour settles over the terrace.',
    pairing: 'Single-Estate Chikmagalur Cardamom Cold Brew',
    priceInr: 680,
    category: 'Starters',
    image: IMAGES.foodChaat,
    alt: 'Crispy lotus stem and roasted beetroot chaat topped with saffron yogurt and pomegranate on speckled ceramic',
  },
  {
    id: 'paneer-khurchan',
    name: 'Paneer Khurchan',
    subtitle: 'Seared cottage cheese ribbons · Heirloom tomato · Roasted fenugreek',
    description:
      'Freshly pressed A2 cow milk paneer, ribboned and flash-seared on seasoned iron tawa with blistered cherry tomatoes, caramelized shallots, and toasted kasuri methi.',
    provenance: 'Vegetarian · Cast-Iron Tawa',
    tastingNote:
      'Bright acidity from blistered tomatoes meets nutty browned milk solids and warm aromatic fenugreek leaf.',
    pairing: 'Flaky Whole-Wheat Laccha Paratha',
    priceInr: 780,
    category: 'Vegetarian',
    image: IMAGES.paneerKhurchan,
    alt: 'Paneer Khurchan served in charcoal stoneware with blistered tomatoes and fresh herbs',
  },
  {
    id: 'dal-noor',
    name: 'Dal Noor',
    subtitle: '24-hour black urad · Cultured white butter · Smoked cumin oil',
    description:
      'Whole black lentils simmered overnight over dying tandoor embers until velvety, finished table-side with hand-churned makkhan and roasted jeera oil.',
    provenance: 'Vegetarian · 24-Hour Hearth Simmer',
    tastingNote:
      'Deep, rounded smoke without heaviness—no heavy cream added, relying solely on slow starch release and cultured butter.',
    pairing: 'Confit Garlic & Nigella Naan or Saffron Biryani',
    priceInr: 840,
    category: 'Main Course',
    image: IMAGES.dalNoor,
    alt: 'Dal Noor slow-cooked black lentils in hammered copper vessel alongside crisp flaky paratha',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Vegetarian',
  'Main Course',
  'Breads',
  'Desserts',
  'Beverages',
];

export const CATEGORY_PREAMBLES: Record<MenuCategory, string> = {
  Starters: 'Bright, shareable plates for sunny afternoons, terrace aperitifs, and open conversations.',
  Vegetarian: 'Seasonal produce, house-pressed dairy, and greens cooked simply over iron and coal.',
  'Main Course': 'Slow-simmered lentils, clay-baked biryanis, and hearth cuts for unhurried dinners.',
  Breads: 'Sourdough kulchas and stone-milled Punjab flatbreads pulled hot from the tandoor.',
  Desserts: 'Warm pastries, orchard fruits, and cardamom creams crafted for lingering evenings.',
  Beverages: 'Specialty pour-overs, botanical spritzes, house ferments, and sunset cocktails.',
};

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter-lotus-chaat',
    name: 'Lotus & Roasted Beetroot Chaat',
    category: 'Starters',
    description:
      'Crisp Kashmiri lotus root with charred ruby beets, whipped saffron yogurt, pomegranate seeds, and roasted green pistachios.',
    notes: 'Vegetarian · Daytime & Evening Favorite',
    isVegetarian: true,
    priceInr: 680,
  },
  {
    id: 'starter-kebab-skewers',
    name: 'Smoked Paneer & Morel Skewers',
    category: 'Starters',
    description:
      'Charred cottage cheese and wild button mushrooms glazed with pomegranate-tamarind reduction, paired with mint emulsion and pickled pink shallots.',
    notes: 'Vegetarian · Clay Tandoor',
    isVegetarian: true,
    priceInr: 790,
  },
  {
    id: 'starter-tandoori-broccoli',
    name: 'Tandoori Broccoli & Smoked Almond',
    category: 'Starters',
    description:
      'Charred florets marinated in cultured cream cheese, green cardamom, and black pepper over silky toasted almond puree.',
    notes: 'Vegetarian · Contains Nuts',
    isVegetarian: true,
    priceInr: 740,
  },
  {
    id: 'starter-murgh-malai',
    name: 'Bhatti Murgh Malai Tikka',
    category: 'Starters',
    description:
      'Free-range chicken thigh steeped in saffron, white pepper, and hung yogurt, blistered over hardwood embers with pickled green mango.',
    notes: 'Clay Tandoor · Contains Dairy',
    isVegetarian: false,
    priceInr: 860,
  },
  {
    id: 'starter-scallop-moilee',
    name: 'Seared Scallops with Crisp Curry Leaf',
    category: 'Starters',
    description:
      'Pan-seared sea scallops glazed in gentle turmeric and coconut reduction, finished with mustard seed oil and crisp curry leaves.',
    notes: 'Coastal Kitchen · Gluten Free',
    isVegetarian: false,
    priceInr: 1240,
  },

  // Vegetarian
  {
    id: 'veg-paneer-khurchan',
    name: 'Paneer Khurchan',
    category: 'Vegetarian',
    description:
      'House-pressed cottage cheese ribbons seared with blistered heirloom tomatoes, charred shallots, ginger juliennes, and roasted fenugreek.',
    notes: 'Signature · Cast-Iron Tawa',
    isVegetarian: true,
    priceInr: 780,
  },
  {
    id: 'veg-bharta',
    name: 'Smoked Aubergine & Mustard Bharta',
    category: 'Vegetarian',
    description:
      'Heirloom purple eggplant roasted directly on birch coals, folded with raw mustard oil, charred garlic, and fresh coriander stems.',
    notes: 'Vegetarian · Coal Roasted',
    isVegetarian: true,
    priceInr: 690,
  },
  {
    id: 'veg-kofta',
    name: 'Lotus & Fig Kofta in Cashew Korma',
    category: 'Vegetarian',
    description:
      'Delicate dumplings stuffed with spiced black fig and pistachio, resting in a pale, silky white cashew and mace velouté.',
    notes: 'Vegetarian · Contains Nuts',
    isVegetarian: true,
    priceInr: 820,
  },
  {
    id: 'veg-saag',
    name: 'Winter Mustard Greens & Burrata',
    category: 'Vegetarian',
    description:
      'Slow-wilted Punjabi sarson leaves tempered with burnt garlic and white butter, paired with cool artisanal buffalo burrata.',
    notes: 'Vegetarian · Seasonal Harvest',
    isVegetarian: true,
    priceInr: 810,
  },

  // Main Course
  {
    id: 'main-dal-noor',
    name: 'Dal Noor',
    category: 'Main Course',
    description:
      'Twenty-four-hour slow-simmered black urad lentils finished over live charcoal with cultured white butter and smoked cumin.',
    notes: 'Signature · Vegetarian',
    isVegetarian: true,
    priceInr: 840,
  },
  {
    id: 'main-saffron-biryani',
    name: 'Saffron Biryani',
    category: 'Main Course',
    description:
      'Aged basmati layered with Pampore saffron, crispy shallots, toasted almonds, and whole spices under a golden pastry seal.',
    notes: 'Vegetarian or Slow-Braised Lamb · With Burhani Raita',
    isVegetarian: true,
    priceInr: 1150,
  },
  {
    id: 'main-nihari',
    name: 'Awadhi Lamb Shank Nihari',
    category: 'Main Course',
    description:
      'Slow-braised Himalayan lamb shank simmered for eight hours with rose petals, dried ginger, and long pepper.',
    notes: 'Slow-Braised · Bone-In',
    isVegetarian: false,
    priceInr: 1420,
  },
  {
    id: 'main-malabar-fish',
    name: 'Tamarind & Kokum Wild Snapper',
    category: 'Main Course',
    description:
      'Line-caught snapper poached in roasted coriander, black tamarind, and smoked kokum reduction with steamed red matta rice.',
    notes: 'Coastal Kitchen · Gluten Free',
    isVegetarian: false,
    priceInr: 1360,
  },
  {
    id: 'main-makhani',
    name: 'Heirloom Tomato & Charcoal Chicken',
    category: 'Main Course',
    description:
      'Tandoor-roasted free-range chicken folded into vine-ripened tomato reduction, raw honey, and toasted fenugreek dust.',
    notes: 'House Classic · Contains Dairy',
    isVegetarian: false,
    priceInr: 1080,
  },

  // Breads
  {
    id: 'bread-burrata-kulcha',
    name: 'Burrata & Blistered Tomato Kulcha',
    category: 'Breads',
    description:
      'Wood-fired sourdough flatbread topped with cool creamy burrata, roasted heirloom cherry tomatoes, emerald curry-leaf oil, and nigella.',
    notes: 'Signature · Shareable Flatbread',
    isVegetarian: true,
    priceInr: 760,
  },
  {
    id: 'bread-garlic-naan',
    name: 'Confit Garlic & Nigella Naan',
    category: 'Breads',
    description:
      'Leavened sourdough-starter flatbread slapped onto clay tandoor walls, brushed with roasted garlic ghee and kalonji.',
    notes: 'Vegetarian · Stone-Milled Flour',
    isVegetarian: true,
    priceInr: 240,
  },
  {
    id: 'bread-laccha',
    name: 'Flaky Whole-Wheat Laccha Paratha',
    category: 'Breads',
    description:
      'Multi-layered organic sharbati wheat bread laminated with cultured butter and toasted carom seeds.',
    notes: 'Vegetarian · Crisp Layered',
    isVegetarian: true,
    priceInr: 220,
  },
  {
    id: 'bread-truffle-kulcha',
    name: 'Caramelized Onion & Aged Cheddar Kulcha',
    category: 'Breads',
    description:
      'Hand-stuffed tandoori kulcha filled with sweet jammy onions, sharp aged cheddar, and cracked black pepper.',
    notes: 'Vegetarian · Chef Selection',
    isVegetarian: true,
    priceInr: 340,
  },

  // Desserts
  {
    id: 'dessert-ghevar',
    name: 'Warm Honeycomb Ghevar & Cardamom Cream',
    category: 'Desserts',
    description:
      'Delicate crisped pastry disc steeped in saffron blossom syrup, crowned with whipped malai and crushed green pistachio.',
    notes: 'Vegetarian · Contains Nuts',
    isVegetarian: true,
    priceInr: 580,
  },
  {
    id: 'dessert-kulfi',
    name: 'Roasted Fig & Rosewater Kulfi',
    category: 'Desserts',
    description:
      'Dense slow-reduced milk ice set in terracotta moulds with caramelized figs, Kannauj rosewater, and basil seeds.',
    notes: 'Vegetarian · Gluten Free',
    isVegetarian: true,
    priceInr: 520,
  },
  {
    id: 'dessert-chocolate',
    name: 'Single-Origin Cacao & Smoked Jaggery Tart',
    category: 'Desserts',
    description:
      '70% Idukki dark chocolate ganache sweetened with palm jaggery, finished with flaky sea salt and roasted fennel ice cream.',
    notes: 'Vegetarian · Café & Dinner Favorite',
    isVegetarian: true,
    priceInr: 640,
  },

  // Beverages
  {
    id: 'bev-hibiscus',
    name: 'Hibiscus, Blood Orange & Mint Spritz',
    category: 'Beverages',
    description:
      'Chilled hibiscus petals steeped with charred blood orange wheel, fresh terrace mint, and sparkling botanical water.',
    notes: 'Zero-Proof · Rooftop Café Favorite',
    isVegetarian: true,
    priceInr: 410,
  },
  {
    id: 'bev-coldbrew',
    name: 'Chikmagalur Cardamom Iced Pour-Over',
    category: 'Beverages',
    description:
      'Single-estate medium-roast Arabica brewed fresh over clear ice with crushed green cardamom and raw jaggery mist.',
    notes: 'Specialty Coffee · Afternoon Menu',
    isVegetarian: true,
    priceInr: 380,
  },
  {
    id: 'bev-kokum',
    name: 'Smoked Kokum & Rosemary Tonic',
    category: 'Beverages',
    description:
      'House-fermented coastal kokum shrub balanced with wildflower honey, charred rosemary sprig, and botanical tonic.',
    notes: 'Zero-Proof · Sunset Refreshment',
    isVegetarian: true,
    priceInr: 420,
  },
  {
    id: 'bev-saffron-sour',
    name: 'Saffron & Bitter Orange Aperitif',
    category: 'Beverages',
    description:
      'Small-batch botanical spirit infused with Kashmiri saffron threads, Seville orange peel, and toasted coriander seed.',
    notes: 'Craft Cocktail · Evening Terrace',
    isVegetarian: true,
    priceInr: 820,
  },
];

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: 'rooftop-terrace',
    index: '01',
    title: 'Sunset Terrace Tables',
    subtitle: 'Open-Air Canopy · Two to Six Guests',
    capacity: '2 – 6 guests',
    setting: 'Under olive trees & warm rattan pendants',
    description:
      'Our signature open-air rooftop seating framed by terracotta planters, climbing jasmine, and blush plaster walls that catch the late afternoon apricot sky before glowing under rattan lamps.',
    highlights: [
      'Front-row sunset light with breeze under the timber pergola',
      'Seamless transition from afternoon coffee & chaat to evening plates',
      'Relaxed music and acoustic warmth designed for unhurried talk',
    ],
    image: IMAGES.heroRooftop,
    alt: 'Open-air rooftop terrace with olive trees, rattan lanterns, and tables at sunset',
    suggestedGuests: '2',
    prefillNote: 'Sunset Terrace table preferred under the pergola',
  },
  {
    id: 'evening-social',
    index: '02',
    title: 'Late-Evening Gatherings',
    subtitle: 'Garden Lounge · Four to Ten Guests',
    capacity: '4 – 10 guests',
    setting: 'String lights & lush rooftop botanicals',
    description:
      'Made for long Friday nights, catching up over wood-fired kulchas, smoky skewers, and chilled botanical drinks while the city lights shimmer beyond the terrace parapet.',
    highlights: [
      'Generous shared table pacing for groups of friends',
      'Custom mix of small plates, breads, and craft aperitifs',
      'Warm ambient table lamps and lush greenery surrounds',
    ],
    image: IMAGES.rooftopEvening,
    alt: 'Friends sharing food and cocktails on a greenery-draped rooftop terrace at dusk',
    suggestedGuests: '6',
    prefillNote: 'Evening group table on the garden terrace',
  },
  {
    id: 'daytime-cafe',
    index: '03',
    title: 'Afternoon Café & Pergola',
    subtitle: 'Sunlit Corners · One to Four Guests',
    capacity: '1 – 4 guests',
    setting: 'Dappled shade by travertine bistro tables',
    description:
      'Slow midday hours built around single-estate pour-overs, hibiscus spritzes, cardamom pastries, and bright small plates—quiet enough to read, warm enough to linger into late afternoon.',
    highlights: [
      'Specialty iced coffees, loose-leaf teas, and daytime flatbreads',
      'Dappled pergola sunlight against cool stone and sage greenery',
      'Walk-ins welcomed alongside reserved midday tables',
    ],
    image: IMAGES.rooftopDaylight,
    alt: 'Sunlit rooftop cafe table with hibiscus iced tonic, pour-over coffee, and climbing pergola greenery',
    suggestedGuests: '2',
    prefillNote: 'Daytime Café & Pergola seating inquiry',
  },
  {
    id: 'private-salon',
    index: '04',
    title: 'The Garden Salon',
    subtitle: 'Private Celebrations · Eight to Fourteen Guests',
    capacity: '8 – 14 guests',
    setting: 'Enclosed walnut & botanical dining room',
    description:
      'Opening directly off the rooftop terrace, our enclosed salon centers around a single long walnut table for intimate milestone dinners, anniversaries, and custom seasonal tasting menus.',
    highlights: [
      'Dedicated host and sommelier throughout the evening',
      'Printed seasonal tasting menus tailored to your guests',
      'Direct private terrace balcony access for welcome drinks',
    ],
    image: IMAGES.privateDining,
    alt: 'Intimate private dining salon with walnut table, linen drapes, and warm candlelight',
    suggestedGuests: '10',
    prefillNote: 'Private Celebration inquiry for The Garden Salon',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-rooftop-sunset',
    title: 'Golden Hour Under the Pergola',
    category: 'Rooftop',
    caption:
      'Terracotta planters of olive and rosemary, woven rattan lanterns, and blush limewash walls catching sunset over Chandigarh.',
    image: IMAGES.heroRooftop,
    alt: 'NOOR rooftop terrace at golden hour with olive trees, warm rattan lamps, and guests dining',
    aspectClass: 'md:col-span-2 aspect-[4/3] md:aspect-auto md:h-[380px] lg:h-[460px]',
  },
  {
    id: 'gal-daylight-corner',
    title: 'Afternoon Coffee & Hibiscus Light',
    category: 'Rooftop',
    caption:
      'Quiet travertine tables tucked beneath climbing greenery for slow lunches and single-estate cold brews.',
    image: IMAGES.rooftopDaylight,
    alt: 'Sunlit rooftop cafe table with botanical drinks and dappled greenery shadows',
    aspectClass: 'aspect-[3/4] md:aspect-auto md:h-[380px] lg:h-[460px]',
  },
  {
    id: 'gal-evening-friends',
    title: 'Dusk Service on the Terrace',
    category: 'Rooftop',
    caption:
      'Warm table candles, string lights tangled in bougainvillea, and plates built for conversation.',
    image: IMAGES.rooftopEvening,
    alt: 'Friends conversing over contemporary Indian plates and cocktails on the rooftop at night',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-burrata-kulcha',
    title: 'Burrata & Curry-Leaf Kulcha',
    category: 'Culinary',
    caption:
      'Wood-fired sourdough crust blistered in the clay tandoor and finished with cool burrata and roasted tomatoes.',
    image: IMAGES.foodKulcha,
    alt: 'Blistered sourdough burrata kulcha with charred cherry tomatoes on handmade stoneware',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-chaat',
    title: 'Lotus & Beetroot Chaat',
    category: 'Culinary',
    caption:
      'Crisp lotus stem, saffron yogurt, pomegranate, and crushed pistachios served in afternoon sun.',
    image: IMAGES.foodChaat,
    alt: 'Lotus root and roasted beetroot chaat with saffron yogurt and pomegranate',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-kebab-skewers',
    title: 'Smoked Paneer & Morel Skewers',
    category: 'Culinary',
    caption:
      'Charred over charcoal and paired with bright mint chutney and pickled pink shallots.',
    image: IMAGES.foodKebab,
    alt: 'Charred paneer and mushroom skewers with mint chutney and pink pickled shallots',
    aspectClass: 'aspect-square',
  },
  {
    id: 'gal-courtyard-bar',
    title: 'The Copper Aperitif Counter',
    category: 'Table & Craft',
    caption:
      'Carved timber screens, sunlit sandstone, and botanical spritzes shaken to order as the temperature cools.',
    image: IMAGES.courtyardBar,
    alt: 'Copper bar counter framed by greenery and sandstone walls',
    aspectClass: 'md:col-span-2 aspect-[4/3] md:aspect-auto md:h-[360px] lg:h-[440px]',
  },
  {
    id: 'gal-tableware',
    title: 'Stoneware & Raw Linen',
    category: 'Table & Craft',
    caption:
      'Hand-thrown speckled ceramics, hammered copper, and unbleached cotton sourced from independent makers.',
    image: IMAGES.tableSetting,
    alt: 'Minimalist stoneware and copper cutlery table setting',
    aspectClass: 'aspect-[4/5] md:aspect-auto md:h-[360px] lg:h-[440px]',
  },
  {
    id: 'gal-ghevar',
    title: 'Honeycomb Ghevar & Pistachio',
    category: 'Culinary',
    caption:
      'Crisp saffron-steeped pastry topped with whipped cardamom cream for the end of the evening.',
    image: IMAGES.ghevarCardamom,
    alt: 'Crisp honeycomb ghevar with cardamom cream and pistachio on dark stoneware',
    aspectClass: 'aspect-[4/3]',
  },
];

/**
 * RESTAURANT WHATSAPP NUMBER CONFIGURATION
 * International format WITHOUT the '+' sign, spaces, or punctuation.
 * India (+91) + 9041947768 => '919041947768'.
 */
export const RESTAURANT_WHATSAPP_NUMBER = '919041947768';

export const DEMO_CONTACT = {
  brandName: 'NOOR',
  tagline: 'Rooftop café by day. Contemporary Indian kitchen after dusk.',
  addressLine1: 'Rooftop Level, SCO 14, Madhya Marg, Sector 8-C',
  addressLine2: 'Chandigarh 160009, India',
  phone: '+91 90419 47768',
  whatsappDisplay: '+91 90419 47768',
  email: 'reservations@noorchandigarh.in',
  instagramHandle: '@noor.chandigarh',
  hours: [
    { label: 'Afternoon Café & Lunch', value: 'Tue – Sun · 11:30 – 16:30' },
    { label: 'Sunset & Dinner Service', value: 'Tue – Sun · 18:00 – 23:30' },
    { label: 'Weekly Closure', value: 'Closed Mondays' },
  ],
};
