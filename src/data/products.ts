import type { ProductCategory } from '../types/catalog';
import { buildProductWhatsAppMessage } from '../utils/contact';

/**
 * Informational Product Categories Catalog — Gnapika Computer Shopee
 *
 * Strictly informational showroom catalog — no cart, checkout, unverified
 * prices, discounts, or live stock counts. Confirm current models via phone/WhatsApp.
 */
export const productCategories: ProductCategory[] = [
  {
    id: 'prd-laptops',
    code: 'P-01',
    slug: 'laptops',
    name: 'Laptops',
    description:
      'Everyday, student, business, and creator notebooks selected for reliability, performance, and local warranty guidance.',
    examples: [
      'ASUS Zenbook 14 OLED & Vivobook series',
      'Dell & HP business notebooks',
      'Lenovo ThinkPad series',
      'Acer & Apple MacBook models',
    ],
    brands: ['ASUS', 'HP', 'Dell', 'Lenovo', 'Acer', 'Apple'],
    imageKey: 'prod-laptops',
    whatsappMessage: buildProductWhatsAppMessage('laptops'),
    order: 1,
    availability: 'available',
    featured: true,
  },
  {
    id: 'prd-interactive-panels',
    code: 'P-02',
    slug: 'interactive-flat-panels',
    name: 'Interactive flat panels',
    description:
      '4K smart digital touch boards for schools, colleges, coaching centers, clinics, and office conference rooms — supplied with mounting & setup support.',
    examples: [
      '65", 75" & 86" 4K touch display panels',
      'Built-in whiteboard & wireless screen sharing',
      'Optional OPS PC module & dual stylus pens',
      'Wall mount bracket or mobile rolling stand',
    ],
    brands: [],
    imageKey: 'prod-interactive-panel',
    whatsappMessage: buildProductWhatsAppMessage('interactive flat panels (smart digital boards)'),
    order: 2,
    availability: 'on-enquiry',
    featured: true,
  },
  {
    id: 'prd-printers',
    code: 'P-03',
    slug: 'printers-ink',
    name: 'Printers & original inks',
    description:
      'Ink-tank, monochrome laser, and multifunction office printers paired with original CMYK ink bottles, cartridges, and toners.',
    examples: [
      'HP Smart Tank & LaserJet printers',
      'Brother laser & DCP multifunction units',
      'Canon & Epson ink-tank printers',
      'Original CMYK ink bottles & toner cartridges',
    ],
    brands: ['HP', 'Brother', 'Canon', 'Epson'],
    imageKey: 'prod-printers',
    whatsappMessage: buildProductWhatsAppMessage('printers and original inks'),
    order: 3,
    availability: 'available',
    featured: true,
  },
  {
    id: 'prd-desktops',
    code: 'P-04',
    slug: 'desktop-computers',
    name: 'Desktop PCs & towers',
    description:
      'Branded business desktop towers and custom-assembled workstations for offices, billing counters, clinics, classrooms, and homes.',
    examples: [
      'Dell, HP & Acer desktop towers',
      'Lenovo compact office desktops',
      'All-in-one & billing counter setups',
      'Custom-assembled office & gaming PCs',
    ],
    brands: ['Dell', 'HP', 'Acer', 'Lenovo', 'Intel'],
    imageKey: 'prod-desktops',
    whatsappMessage: buildProductWhatsAppMessage('desktop computers'),
    order: 4,
    availability: 'available',
    featured: true,
  },
  {
    id: 'prd-components',
    code: 'P-05',
    slug: 'storage-memory-components',
    name: 'Graphics cards, SSDs & RAM',
    description:
      'Core internal hardware for faster boot times, heavy multitasking, editing, gaming builds, and dependable system upgrades.',
    examples: [
      'GeForce RTX graphics cards',
      'NVMe & SATA SSDs',
      'Laptop & desktop RAM modules',
      'External hard drives, SMPS & motherboards',
    ],
    brands: ['Intel'],
    imageKey: 'prod-components',
    whatsappMessage: buildProductWhatsAppMessage('graphics cards, SSDs, RAM, and PC components'),
    order: 5,
    availability: 'available',
    featured: false,
  },
  {
    id: 'prd-accessories',
    code: 'P-06',
    slug: 'accessories-peripherals',
    name: 'Accessories & peripherals',
    description:
      'Everyday boxed desk essentials stocked cleanly across our showroom shelves and counter displays.',
    examples: [
      'Wireless & wired keyboard/mouse combos',
      'Laptop bags & padded sleeves',
      'Headsets, USB hubs & adapters',
      'UPS backup power units & chargers',
    ],
    brands: [],
    imageKey: 'prod-accessories',
    whatsappMessage: buildProductWhatsAppMessage('computer accessories and peripherals'),
    order: 6,
    availability: 'available',
    featured: false,
  },
  {
    id: 'prd-networking',
    code: 'P-07',
    slug: 'networking-equipment',
    name: 'Networking & Wi-Fi',
    description:
      'Home and small-office connectivity gear for steady internet coverage, wired LAN desks, and shared printing.',
    examples: [
      'Dual-band Wi-Fi routers',
      'Desktop network switches',
      'Ethernet patch cables & connectors',
      'USB Wi-Fi adapters & extenders',
    ],
    brands: [],
    imageKey: 'prod-networking',
    whatsappMessage: buildProductWhatsAppMessage('networking equipment and Wi-Fi routers'),
    order: 7,
    availability: 'on-enquiry',
    featured: false,
  },
  {
    id: 'prd-monitors',
    code: 'P-08',
    slug: 'monitors',
    name: 'Monitors & displays',
    description:
      'Clear everyday workspace displays and larger screens suited for multitasking, spreadsheets, coding, and design.',
    examples: [
      '22–24 inch office monitors',
      '27 inch workspace screens',
      'IPS panels & HDMI/DP cables',
      'Dual-monitor desk configurations',
    ],
    brands: ['Dell', 'HP', 'Acer', 'ASUS', 'Lenovo'],
    imageKey: 'prod-monitors',
    whatsappMessage: buildProductWhatsAppMessage('monitors and displays'),
    order: 8,
    availability: 'on-enquiry',
    featured: false,
  },
  {
    id: 'prd-cctv',
    code: 'P-09',
    slug: 'cctv-equipment',
    name: 'CCTV & surveillance',
    description:
      'Surveillance cameras, recorders, and storage hardware for dependable shop, office, and home security.',
    examples: [
      'Dome & bullet CCTV cameras',
      'DVR & NVR recorder units',
      'Surveillance-grade hard drives',
      'Power supplies & cabling',
    ],
    brands: [],
    imageKey: 'prod-cctv',
    whatsappMessage: buildProductWhatsAppMessage('CCTV equipment'),
    order: 9,
    availability: 'on-enquiry',
    featured: false,
  },
];

export const activeProductCategories = [...productCategories]
  .filter((c) => c.availability !== 'unavailable')
  .sort((a, b) => a.order - b.order);

export const featuredProductCategories = activeProductCategories.filter((c) => c.featured);

/**
 * Photo-grounded showroom inventory list ("Seen inside our store") mapping
 * each real edited store photograph directly to the product types visible inside it.
 */
export const storePhotoInventory = [
  {
    id: 'inv-reception',
    code: 'ZONE 01',
    title: 'Reception & laptop wall',
    imageKey: 'reception-counter' as const,
    caption: 'Laptop showcase flanking the Gnapika emblem with boxed stock & essentials.',
    items: [
      'HP, Dell, Lenovo & ASUS boxed laptops',
      'MacBook, Dell & ThinkPad display units',
      'Wi-Fi router & compact laser printer',
      'RAM, SSDs, external drives & laptop sleeves',
      'CMYK original ink bottles & keyboard combos',
    ],
  },
  {
    id: 'inv-asus-wall',
    code: 'ZONE 02',
    title: 'ASUS & HP printer corner',
    imageKey: 'asus-display' as const,
    caption: 'Dedicated demo laptops beside stacked ink-tank and laser printer stock.',
    items: [
      'ASUS Zenbook 14 OLED & Vivobook line',
      'Two live counter demo laptops',
      'HP Smart Tank & LaserJet printer boxes',
      'Brother multifunction printer stock',
      'Wireless keyboard & mouse combo packs',
    ],
  },
  {
    id: 'inv-showroom',
    code: 'ZONE 03',
    title: 'Showroom floor & accessories',
    imageKey: 'showroom-shelf' as const,
    caption: 'Open laptop counter leading to color-grouped boxed accessories.',
    items: [
      'Open demo laptops lined for comparison',
      'Wired & wireless mice and keyboards',
      'Headsets, USB hubs & desk cables',
      'Original printer inks & toner supplies',
      'UPS backup power & boxed hardware',
    ],
  },
  {
    id: 'inv-workshop',
    code: 'ZONE 04',
    title: 'Desktops, GPUs & printers bay',
    imageKey: 'workshop-shelves' as const,
    caption: 'Tower shelving, graphics card stock, and office laser printer staging.',
    items: [
      'Dell, HP & Acer desktop PC towers',
      'GeForce RTX graphics card boxes',
      'HP & Brother laser printers',
      'RAM, storage & upgrade component bins',
      'Monitors & data-recovery test bench',
    ],
  },
];
