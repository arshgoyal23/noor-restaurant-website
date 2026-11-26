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

export type GalleryCategory = 'All' | 'Interiors' | 'Culinary' | 'Table & Craft';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export interface GuestNote {
  id: string;
  quote: string;
  context: string;
  seating: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_noor_dining_1795713582186.jpg',
  storyFire: '/src/assets/images/story_kitchen_fire_1795713582449.jpg',
  paneerKhurchan: '/src/assets/images/dish_paneer_khurchan_1795713582751.jpg',
  dalNoor: '/src/assets/images/dish_dal_noor_1795713584315.jpg',
  saffronBiryani: '/src/assets/images/dish_saffron_biryani_1795713584420.jpg',
  tandooriBroccoli: '/src/assets/images/dish_tandoori_broccoli_1795713584943.jpg',
  privateDining: '/src/assets/images/experience_private_dining_1795713586045.jpg',
  tableSetting: '/src/assets/images/gallery_table_setting_1795713585228.jpg',
  courtyardBar: '/src/assets/images/gallery_courtyard_bar_1795713587492.jpg',
} as const;

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: 'paneer-khurchan',
    name: 'Paneer Khurchan',
    subtitle: 'Seared cottage cheese ribbons · Heirloom tomato · Roasted fenugreek',
    description:
      'Freshly pressed A2 cow milk paneer, ribboned and flash-seared on seasoned iron tawa with blistered cherry tomatoes, caramelized shallots, and toasted kasuri methi.',
    provenance: 'Vegetarian · Cast-Iron Tawa',
    tastingNote:
      'Bright acidity from blistered tomatoes meets nutty browned milk solids and warm, aromatic fenugreek leaf.',
    pairing: 'Smoked Kokum & Rosemary Tonic or Flaky Whole-Wheat Laccha Paratha',
    priceInr: 780,
    category: 'Vegetarian',
    image: IMAGES.paneerKhurchan,
    alt: 'Paneer Khurchan served in a matte charcoal stoneware bowl with blistered tomatoes and fresh herbs',
  },
  {
    id: 'dal-noor',
    name: 'Dal Noor',
    subtitle: '24-hour black urad · Cultured white butter · Smoked cumin oil',
    description:
      'Whole black lentils simmered overnight over dying tandoor embers until velvety, finished table-side with hand-churned makkhan and roasted jeera oil.',
    provenance: 'Vegetarian · 24-Hour Hearth Simmer',
    tastingNote:
      'Deep, rounded smoke without heaviness—no cream added, relying solely on slow starch release and cultured butter.',
    pairing: 'Confit Garlic & Nigella Naan or Aged Black Carrot Kanji Fizz',
    priceInr: 840,
    category: 'Main Course',
    image: IMAGES.dalNoor,
    alt: 'Dal Noor slow-cooked black lentils in a hammered copper vessel alongside a flaky paratha',
  },
  {
    id: 'saffron-biryani',
    name: 'Saffron Biryani',
    subtitle: 'Aged Dehraduni basmati · Pampore saffron · Baked earthen handi',
    description:
      'Two-year aged basmati rice steamed under a hand-crimped whole-wheat crust with Kashmiri saffron infusion, toasted almonds, browned shallots, and roasted garlic burhani.',
    provenance: 'Vegetarian or Slow-Braised Lamb · Dum Baked',
    tastingNote:
      'Delicate floral steam when the pastry seal is broken table-side; distinct, separated grains balanced by cool garlic yogurt.',
    pairing: 'Served with house Burhani Raita and Darjeeling First Flush',
    priceInr: 1150,
    category: 'Main Course',
    image: IMAGES.saffronBiryani,
    alt: 'Saffron Biryani in an unsealed terracotta handi with saffron strands, toasted almonds, and copper bowl of raita',
  },
  {
    id: 'tandoori-broccoli',
    name: 'Tandoori Broccoli',
    subtitle: 'Charred florets · Aged cheddar & cardamom · Smoked almond puree',
    description:
      'Tender winter broccoli florets rested in cultured cream, green cardamom, and Tellicherry pepper, blistered over charcoal and set upon toasted almond emulsion with pickled mustard.',
    provenance: 'Vegetarian · Clay Tandoor',
    tastingNote:
      'Crisp charred edges giving way to a tender stem, lifted by sharp mustard-seed brine and sweet roasted almond.',
    pairing: 'Saffron & Bitter Orange Aperitif',
    priceInr: 740,
    category: 'Starters',
    image: IMAGES.tandooriBroccoli,
    alt: 'Tandoori Broccoli charred florets plated over smoked almond puree with pickled mustard seeds on ceramic stoneware',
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
  Starters: 'Small plates from the clay tandoor, cast-iron tawa, and coastal pantry.',
  Vegetarian: 'Harvest-led preparations celebrating heirloom produce, greens, and cultured dairy.',
  'Main Course': 'Unhurried reductions, slow-braised cuts, and dum-baked grains for the center of the table.',
  Breads: 'Stone-milled Punjab wheat and maize flatbreads baked to order on clay and iron.',
  Desserts: 'Measured sweetness built around reduced milk, saffron, single-origin cacao, and orchard fruit.',
  Beverages: 'House ferments, botanical zero-proof tonics, single-estate teas, and lounge aperitifs.',
};

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'starter-tandoori-broccoli',
    name: 'Tandoori Broccoli',
    category: 'Starters',
    description:
      'Charred florets marinated in cultured cream cheese, green cardamom, and cracked black pepper over smoked almond emulsion.',
    notes: 'Vegetarian · Clay Tandoor',
    isVegetarian: true,
    priceInr: 740,
  },
  {
    id: 'starter-galouti',
    name: 'Charred Morel & Lentil Galouti',
    category: 'Starters',
    description:
      'Wild Himalayan gucchi mushrooms and smoked chana lentil medallions seared in clarified butter, served over crisp saffron ulta-tawa paratha.',
    notes: 'Vegetarian · Regional Heirloom',
    isVegetarian: true,
    priceInr: 890,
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
    notes: 'Coastal Inspiration · Gluten Free',
    isVegetarian: false,
    priceInr: 1240,
  },
  {
    id: 'starter-lotus-stem',
    name: 'Crisp Nadru & Tamarind Glaze',
    category: 'Starters',
    description:
      'Paper-thin Kashmiri lotus stem crisped and glazed with aged jaggery, roasted cumin, and crushed pomegranate.',
    notes: 'Vegetarian · Vegan Option',
    isVegetarian: true,
    priceInr: 680,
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
      'Aged basmati layered with Pampore saffron, crispy shallots, toasted almonds, and whole spices under a golden pastry seal. Choice of seasonal roots or braised lamb.',
    notes: 'Signature · Served with Burhani Raita',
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
    id: 'bread-kulcha',
    name: 'Truffle & Aged Cheddar Kulcha',
    category: 'Breads',
    description:
      'Hand-stuffed tandoori kulcha filled with caramelized onion, aged sharp cheddar, and a delicate whisper of black truffle.',
    notes: 'Vegetarian · Chef Selection',
    isVegetarian: true,
    priceInr: 340,
  },
  {
    id: 'bread-makki',
    name: 'Heirloom Cornmeal & Sesame Roti',
    category: 'Breads',
    description:
      'Hand-patted yellow maize flatbread griddled on iron tawa, brushed with warm white butter.',
    notes: 'Vegetarian · Gluten Free',
    isVegetarian: true,
    priceInr: 210,
  },

  // Desserts
  {
    id: 'dessert-ghevar',
    name: 'Warm Honeycomb Ghevar & Cardamom Cream',
    category: 'Desserts',
    description:
      'Delicate crisped pastry disc steeped in saffron blossom syrup, crowned with whipped malai, toasted pistachio, and silver leaf.',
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
    notes: 'Vegetarian · Contains Dairy',
    isVegetarian: true,
    priceInr: 640,
  },

  // Beverages
  {
    id: 'bev-kokum',
    name: 'Smoked Kokum & Rosemary Tonic',
    category: 'Beverages',
    description:
      'House-fermented coastal kokum shrub balanced with wildflower honey, charred rosemary sprig, and botanical quinine water.',
    notes: 'Zero-Proof · Signature Refreshment',
    isVegetarian: true,
    priceInr: 420,
  },
  {
    id: 'bev-chai',
    name: 'Darjeeling First Flush & Green Cardamom',
    category: 'Beverages',
    description:
      'Single-estate spring harvest leaves steeped table-side in borosilicate glass with lightly crushed Malabar cardamom pods.',
    notes: 'Zero-Proof · Artisanal Tea',
    isVegetarian: true,
    priceInr: 360,
  },
  {
    id: 'bev-saffron-sour',
    name: 'Saffron & Bitter Orange Aperitif',
    category: 'Beverages',
    description:
      'Small-batch botanical spirit infused with Kashmiri saffron threads, Seville orange peel, and toasted coriander seed.',
    notes: 'Craft Cocktail · Lounge & Dining',
    isVegetarian: true,
    priceInr: 820,
  },
  {
    id: 'bev-kanji',
    name: 'Aged Black Carrot Kanji Fizz',
    category: 'Beverages',
    description:
      'Traditional winter probiotic ferment of heirloom purple carrots and yellow mustard seed, lightly carbonated over clear hand-cut ice.',
    notes: 'Zero-Proof · House Ferment',
    isVegetarian: true,
    priceInr: 390,
  },
];

export const DINING_EXPERIENCES: DiningExperience[] = [
  {
    id: 'private-dining',
    index: '01',
    title: 'Private Dining',
    subtitle: 'The Monolith Salon · Up to 14 Guests',
    capacity: '8 – 14 guests',
    setting: 'Enclosed walnut & limewash salon',
    description:
      'Behind tall olive linen drapery lies our dedicated private dining salon. Built around a single monolithic walnut table, it offers discreet service, bespoke tasting menus printed for your table, and curated beverage pairings.',
    highlights: [
      'Dedicated sommelier & service lead throughout the evening',
      'Custom seven-course seasonal menu tailored to dietary preferences',
      'Private entrance access off the Sector 8 courtyard',
    ],
    image: IMAGES.privateDining,
    alt: 'Private dining salon at NOOR with monolithic walnut table, taper candles, and olive linen drapes',
    suggestedGuests: '10',
    prefillNote: 'Inquiry for Private Dining (The Monolith Salon)',
  },
  {
    id: 'family-celebrations',
    index: '02',
    title: 'Family Celebrations',
    subtitle: 'Generous Tables · Multi-Generational Warmth',
    capacity: '6 – 12 guests',
    setting: 'Main arched hall or alcove seating',
    description:
      'Milestones rooted in shared abundance. Our family-style celebration menus center around whole clay-baked biryanis, slow-simmered dals brought warm to the table in copper vessels, and heirloom desserts.',
    highlights: [
      'Family-style sharing platters crafted for unhurried conversation',
      'Balanced spice profiles accommodating every generation',
      'Personalized celebratory dessert presentation upon request',
    ],
    image: IMAGES.saffronBiryani,
    alt: 'Festive Saffron Biryani in terracotta handi surrounded by copper side vessels for sharing',
    suggestedGuests: '8',
    prefillNote: 'Family Celebration table request — shared feast menu',
  },
  {
    id: 'intimate-dinners',
    index: '03',
    title: 'Intimate Dinners',
    subtitle: 'Quiet Alcoves · Two to Four Guests',
    capacity: '2 – 4 guests',
    setting: 'Window arches overlooking Chandigarh canopy',
    description:
      'Soft amber light from hammered copper pendants, thoughtful acoustic calm, and paced courses that leave room for quiet conversation. Ideal for unhurried evenings and milestone anniversaries.',
    highlights: [
      'Seating beside the arched twilight windows',
      'Optional five-course tasting progression with zero-proof or spirit pairings',
      'Unhurried two-and-a-half-hour table pacing',
    ],
    image: IMAGES.hero,
    alt: 'Intimate evening dining tables by arched windows lit with warm copper pendant lights',
    suggestedGuests: '2',
    prefillNote: 'Intimate Dinner request — arched window table preferred',
  },
  {
    id: 'special-occasions',
    index: '04',
    title: 'Special Occasions',
    subtitle: 'Courtyard Aperitifs & Curated Gatherings',
    capacity: '14 – 28 guests',
    setting: 'Sandstone courtyard & copper bar lounge',
    description:
      'From engagement toasts to cultural salons and visiting collector dinners, our modernist sandstone courtyard transforms into an open-air evening sanctuary with passed canapés and botanical aperitifs.',
    highlights: [
      'Exclusive evening buyout of the Courtyard Aperitif Lounge',
      'Live finishing station with charred small plates & botanical cocktails',
      'Custom floral and minimalist linen styling coordinated in-house',
    ],
    image: IMAGES.courtyardBar,
    alt: 'Chandigarh modernist sandstone courtyard and copper bar counter at golden hour',
    suggestedGuests: '12+',
    prefillNote: 'Special Occasion / Courtyard Lounge gathering inquiry',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior-1',
    title: 'The Arched Dining Hall at Dusk',
    category: 'Interiors',
    caption:
      'Exposed modernist concrete arches softened by warm limewash plaster, charred teak tables, and hammered copper pendants.',
    image: IMAGES.hero,
    alt: 'NOOR dining room interior with arched windows and warm amber pendant lighting',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-plating-1',
    title: 'Finishing Beside Live Embers',
    category: 'Culinary',
    caption:
      'Every plate leaves the pass seconds after leaving the clay tandoor, dressed with fresh curry leaves and cold-pressed spice oils.',
    image: IMAGES.storyFire,
    alt: 'Chef plating a contemporary dish beside glowing clay tandoor embers',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-table-1',
    title: 'Hand-Forged Copper & Raw Cotton',
    category: 'Table & Craft',
    caption:
      'Tableware commissioned from small pottery and metalwork studios: speckled stoneware, unbleached cotton, and patinated copper.',
    image: IMAGES.tableSetting,
    alt: 'Minimalist table setting with raw cotton napkin, copper cutlery, and ceramic bud vase',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'gal-food-1',
    title: 'Paneer Khurchan',
    category: 'Culinary',
    caption:
      'Seared cottage cheese ribbons, blistered heirloom tomatoes, and crisp fenugreek in matte charcoal stoneware.',
    image: IMAGES.paneerKhurchan,
    alt: 'Paneer Khurchan in dark stoneware bowl on limestone table',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-interior-2',
    title: 'The Sandstone Courtyard Bar',
    category: 'Interiors',
    caption:
      'Inspired by Chandigarh’s architectural legacy—carved timber screens, sunlit concrete, and a curved hammered copper bar.',
    image: IMAGES.courtyardBar,
    alt: 'Courtyard aperitif lounge with carved timber screens and copper bar',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-food-2',
    title: 'Dal Noor & Flaky Paratha',
    category: 'Culinary',
    caption:
      'Twenty-four hours over fading hearth embers, served in hand-hammered copper with laminated whole-wheat bread.',
    image: IMAGES.dalNoor,
    alt: 'Dal Noor black lentils in hammered copper bowl with crisp flaky paratha',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-interior-3',
    title: 'The Monolith Private Salon',
    category: 'Interiors',
    caption:
      'Beeswax tapers, olive linen drapery, and a twelve-seat walnut table designed for long, private evenings.',
    image: IMAGES.privateDining,
    alt: 'Private dining room with beeswax tapers on a dark walnut table',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-food-3',
    title: 'Saffron Biryani in Earthen Handi',
    category: 'Culinary',
    caption:
      'Unsealed table-side to release Kashmiri saffron steam, paired with roasted garlic burhani in hammered copper.',
    image: IMAGES.saffronBiryani,
    alt: 'Saffron Biryani served in an earthen handi with copper bowl of burhani raita',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-food-4',
    title: 'Tandoori Broccoli & Smoked Almond',
    category: 'Table & Craft',
    caption:
      'Blistered emerald florets plated cleanly over velvety almond emulsion on hand-thrown speckled ivory stoneware.',
    image: IMAGES.tandooriBroccoli,
    alt: 'Tandoori Broccoli plated on handmade stoneware over smoked almond puree',
    aspectClass: 'md:col-span-2 aspect-[16/10]',
  },
];

export const SAMPLE_GUEST_NOTES: GuestNote[] = [
  {
    id: 'note-1',
    quote:
      'The Dal Noor carries the depth of an overnight hearth without feeling heavy—and breaking the pastry crust on the Saffron Biryani beside the arched windows felt quietly theatrical.',
    context: 'Evening Tasting · Sample Guestbook Entry',
    seating: 'Window Alcove · Dinner',
  },
  {
    id: 'note-2',
    quote:
      'Rarely does an Indian dining room give silence and spacing this much respect. We lingered three hours over the Monolith table with zero sense of rush.',
    context: 'Family Milestone · Sample Guestbook Entry',
    seating: 'The Monolith Salon · Private Dining',
  },
  {
    id: 'note-3',
    quote:
      'Every detail—from the hand-forged copper spoons to the charred Tandoori Broccoli over smoked almond—speaks in the same restrained, architectural voice.',
    context: 'Midday Lunch · Sample Guestbook Entry',
    seating: 'Main Hall · Lunch Service',
  },
];

export const DEMO_CONTACT = {
  brandName: 'NOOR',
  tagline: 'A modern expression of Indian cuisine.',
  addressLine1: 'SCO 14, Madhya Marg, Sector 8-C',
  addressLine2: 'Chandigarh 160009, India',
  addressNote: 'Fictional Demo Location',
  phone: '+91 172 000 0148',
  whatsappDisplay: '+91 98000 00148 (Demo Concierge)',
  email: 'concierge@noor-chandigarh.demo',
  instagramHandle: '@noor.chandigarh',
  hours: [
    { label: 'Lunch Service', value: 'Tue – Sun · 12:30 – 15:30' },
    { label: 'Dinner Service', value: 'Tue – Sun · 18:30 – 23:30' },
    { label: 'Weekly Closure', value: 'Closed Mondays' },
  ],
};
