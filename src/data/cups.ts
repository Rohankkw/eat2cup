export type SizeId = '3oz' | '6oz' | '9oz';

export interface CupSize {
  id: SizeId;
  ozLabel: string;
  drinkRole: string;
  ml: number;
  heightMm: number;
  rimMm: number;
  scaleFactor: number;
  basePackPrice: number; // 12-pack demo price USD
}

export interface CupFlavor {
  id: string;
  name: string;
  shortName: string;
  glazeNote: string;
  pairing: string;
  serveTemp: string;
  crunchRating: string;
  image: string;
  priceDelta: number;
  theme: {
    primaryBg: string;
    secondaryBg: string;
    accent: string;
    accentText: string;
    ink: string;
    cream: string;
    mutedOnPrimary: string;
  };
}

export interface SampleKit {
  id: string;
  title: string;
  audience: string;
  cupCount: number;
  summary: string;
  price: number;
  highlightImage: string;
}

export const CUP_SIZES: CupSize[] = [
  {
    id: '3oz',
    ozLabel: '3 OZ',
    drinkRole: 'Espresso & Cortado',
    ml: 90,
    heightMm: 72,
    rimMm: 58,
    scaleFactor: 0.83,
    basePackPrice: 14,
  },
  {
    id: '6oz',
    ozLabel: '6 OZ',
    drinkRole: 'Chai, Latte & Flat White',
    ml: 180,
    heightMm: 92,
    rimMm: 74,
    scaleFactor: 1.0,
    basePackPrice: 18,
  },
  {
    id: '9oz',
    ozLabel: '9 OZ',
    drinkRole: 'Iced Tea & Gelato Scoops',
    ml: 265,
    heightMm: 118,
    rimMm: 86,
    scaleFactor: 1.13,
    basePackPrice: 22,
  },
];

export const CUP_FLAVORS: CupFlavor[] = [
  {
    id: 'caramel-chai',
    name: 'Caramel Chai',
    shortName: 'Caramel Chai',
    glazeNote: 'Dark cocoa rim · spiced wafer',
    pairing: 'Hot Chai & Whipped Cream',
    serveTemp: 'HOT 90°C',
    crunchRating: '45 min crisp',
    image: '/cups/cup-caramel-chai.png',
    priceDelta: 0,
    theme: {
      primaryBg: '#0B4A38',
      secondaryBg: '#E9BA7D',
      accent: '#A83814',
      accentText: '#FCF6EC',
      ink: '#1D1108',
      cream: '#FCF6EC',
      mutedOnPrimary: '#CBE0D7',
    },
  },
  {
    id: 'matcha-gelato',
    name: 'Matcha Gelato',
    shortName: 'Matcha Gelato',
    glazeNote: 'Toasted waffle · Uji tea scoop',
    pairing: 'Gelato & Iced Matcha',
    serveTemp: 'ICED -4°C',
    crunchRating: '60 min crisp',
    image: '/cups/cup-matcha-icecream.png',
    priceDelta: 2,
    theme: {
      primaryBg: '#123D26',
      secondaryBg: '#C8DF98',
      accent: '#A83B10',
      accentText: '#FAFDF5',
      ink: '#131D10',
      cream: '#FAFDF5',
      mutedOnPrimary: '#C6DDD0',
    },
  },
  {
    id: 'dark-cocoa',
    name: 'Dark Cocoa',
    shortName: 'Dark Cocoa',
    glazeNote: '70% cacao shell · bittersweet glaze',
    pairing: 'Double Espresso & Mocha',
    serveTemp: 'HOT 92°C',
    crunchRating: '50 min crisp',
    image: '/cups/cup-cocoa-espresso.png',
    priceDelta: 0,
    theme: {
      primaryBg: '#26130B',
      secondaryBg: '#E4B684',
      accent: '#A83814',
      accentText: '#FDF6ED',
      ink: '#160B06',
      cream: '#FDF6ED',
      mutedOnPrimary: '#DFC7B8',
    },
  },
  {
    id: 'berry-gelato',
    name: 'Berry Cream',
    shortName: 'Berry Cream',
    glazeNote: 'Ruby cocoa rim · vanilla wafer',
    pairing: 'Sorbet & Berry Swirl',
    serveTemp: 'ICED -4°C',
    crunchRating: '60 min crisp',
    image: '/cups/cup-berry-gelato.png',
    priceDelta: 2,
    theme: {
      primaryBg: '#5C1124',
      secondaryBg: '#F3C8BD',
      accent: '#0B4A38',
      accentText: '#FFF6F4',
      ink: '#22090F',
      cream: '#FFF6F4',
      mutedOnPrimary: '#EED0D6',
    },
  },
];

export const SAMPLE_KITS: SampleKit[] = [
  {
    id: 'kit-taster-12',
    title: 'Home Taster Box',
    audience: 'Everyday Kitchen',
    cupCount: 12,
    summary: 'Three 6 oz cups of each signature flavor—built for weekend espresso and dessert pours.',
    price: 19,
    highlightImage: '/cups/cup-caramel-chai.png',
  },
  {
    id: 'kit-flight-24',
    title: 'Three-Size Flight',
    audience: 'Hosts & Events',
    cupCount: 24,
    summary: 'Eight 3 oz, eight 6 oz, and eight 9 oz waffled cups across hot tea and gelato glazes.',
    price: 36,
    highlightImage: '/cups/cup-matcha-icecream.png',
  },
  {
    id: 'kit-cafe-48',
    title: 'Cafe Counter Sample',
    audience: 'Coffee Shops & Gelaterias',
    cupCount: 48,
    summary: 'Full B2B bar trial pack in mixed sizes with cocoa moisture-seal test cards.',
    price: 64,
    highlightImage: '/cups/cup-cocoa-espresso.png',
  },
];

export const WALL_SPECS = [
  {
    title: 'Belgian Cocoa Barrier',
    detail: 'Tempered interior glaze seals boiling tea or espresso for 45+ minutes before softening.',
    metric: '45 MIN HOT',
  },
  {
    title: '4mm Diamond Waffle Wall',
    detail: 'High-pressure iron-baked biscuit crust keeps structural grip without paper sleeves.',
    metric: '4.0 MM CRUST',
  },
  {
    title: 'Zero-Waste Last Bite',
    detail: 'Every cup finishes as a crisp chocolate-rimmed cookie—no bin, liner, or plastic lid.',
    metric: '0 G TRASH',
  },
];
