import type { ImageMetadata } from 'astro';
import type { MediaKey } from '../types/catalog';

import receptionBrandWall from '../assets/edited/reception-brand-wall.jpg';
import storeExterior from '../assets/edited/store-exterior.jpg';
import storeEntrance from '../assets/edited/store-entrance.jpg';
import brandEmblemCurated from '../assets/edited/brand-emblem-clean.jpg';
import asusDisplay from '../assets/edited/product-display.jpg';
import showroomShelf from '../assets/edited/showroom-interior.jpg';
import workshopShelves from '../assets/edited/workshop-bench.jpg';
import hardwareBoxes from '../assets/edited/hardware-towers-clean.jpg';

import prodInteractivePanel from '../assets/products/prod-interactive-panel.jpg';
import prodLaptops from '../assets/products/prod-laptops.jpg';
import prodPrinters from '../assets/products/prod-printers.jpg';
import prodDesktops from '../assets/products/prod-desktops.jpg';
import prodComponents from '../assets/products/prod-components.jpg';
import prodAccessories from '../assets/products/prod-accessories.jpg';
import prodNetworking from '../assets/products/prod-networking.jpg';
import prodMonitors from '../assets/products/prod-monitors.jpg';
import prodCctv from '../assets/products/prod-cctv.jpg';

export interface MediaAsset {
  src: ImageMetadata;
  alt: string;
  objectPosition?: string;
  /** True when the image was retouched with AI object removal while preserving the real store layout. */
  editedClean: boolean;
}

/**
 * Single source of truth for all public website photography.
 * - Real shop photos live in `src/assets/edited/` (used for Hero, Store Zones, Workshop, Gallery, Contact).
 * - Dedicated catalogue product photos live in `src/assets/products/` (used for Product category cards & listings).
 */
export const mediaAssets: Record<MediaKey, MediaAsset> = {
  'reception-counter': {
    src: receptionBrandWall,
    alt: 'Clean interior reception counter at Gnapika Computer Shopee in Vijayawada showing the circular gold-and-brown brand emblem, display laptops on wooden shelves, and a minimalist matte black laptop on the desk.',
    objectPosition: '50% 45%',
    editedClean: true,
  },
  'brand-emblem': {
    src: brandEmblemCurated,
    alt: 'Spotless close-up of the Gnapika Computer Shopee circular brushed-gold emblem flanked by displayed Apple, Dell, and ThinkPad laptops.',
    objectPosition: '50% 48%',
    editedClean: true,
  },
  'store-exterior': {
    src: storeExterior,
    alt: 'Clean storefront of Gnapika Computer Shopee showing Sales and Services, contact numbers, and HP, Dell, Acer, ASUS, Lenovo, and Apple brand marks.',
    objectPosition: '50% 42%',
    editedClean: true,
  },
  'store-entrance': {
    src: storeEntrance,
    alt: 'Illuminated evening view of Gnapika Computer Shopee showing the clean main signboard, warm LED-framed twin glass entrance doors, potted plants, spotless marble steps, and bright stocked interior.',
    objectPosition: '50% 48%',
    editedClean: true,
  },
  'asus-display': {
    src: asusDisplay,
    alt: 'Clean, fully stocked ASUS and HP display wall inside Gnapika Computer Shopee featuring raised 3D ASUS lettering, laptop-only Zenbook display panel, two open demo laptops, neatly packed lower shelves, and aligned HP and Brother printer boxes.',
    objectPosition: '50% 58%',
    editedClean: true,
  },
  'showroom-shelf': {
    src: showroomShelf,
    alt: 'Spotless, fully stocked showroom interior of Gnapika Computer Shopee featuring marble flooring, aligned display laptops, ASUS showcase shelving, and a color-grouped wall of accessories behind the counter.',
    objectPosition: '50% 52%',
    editedClean: true,
  },
  'workshop-shelves': {
    src: workshopShelves,
    alt: 'Clean, fully stocked repair workshop inside Gnapika Computer Shopee with aligned desktop PC towers, laser printers, RTX graphics card boxes, uniform storage bins, and tidy anti-static service benches.',
    objectPosition: '50% 52%',
    editedClean: true,
  },
  'hardware-boxes': {
    src: hardwareBoxes,
    alt: 'Neatly aligned black desktop PC towers, graphics card boxes, and clean anti-static laptop service mat inside the Gnapika Computer Shopee workshop.',
    objectPosition: '50% 48%',
    editedClean: true,
  },
  'prod-interactive-panel': {
    src: prodInteractivePanel,
    alt: '75-inch 4K interactive flat panel smart digital board mounted on a matte black mobile rolling stand with a docked stylus pen in a bright minimalist studio.',
    objectPosition: '50% 48%',
    editedClean: true,
  },
  'prod-laptops': {
    src: prodLaptops,
    alt: 'Two open modern laptops — a matte silver 14-inch ultrabook and a graphite-black 15.6-inch notebook — displayed cleanly on a concrete studio plinth.',
    objectPosition: '50% 52%',
    editedClean: true,
  },
  'prod-printers': {
    src: prodPrinters,
    alt: 'Clean multifunction color laser printer resting neatly on a minimalist dark glass surface ready for office or home printing.',
    objectPosition: '50% 50%',
    editedClean: false,
  },
  'prod-desktops': {
    src: prodDesktops,
    alt: 'Compact matte-black business desktop PC tower paired with a thin-bezel 24-inch IPS monitor, slim wireless keyboard, and mouse on a pale concrete surface.',
    objectPosition: '50% 50%',
    editedClean: true,
  },
  'prod-components': {
    src: prodComponents,
    alt: 'Close-up of DDR4 desktop RAM memory modules installed alongside a CPU socket on a computer motherboard.',
    objectPosition: '50% 50%',
    editedClean: false,
  },
  'prod-accessories': {
    src: prodAccessories,
    alt: 'Tidy desktop accessories arrangement including an ergonomic wireless mouse, compact studio speaker, over-ear headphones on a wooden stand, and USB card reader hub.',
    objectPosition: '50% 55%',
    editedClean: false,
  },
  'prod-networking': {
    src: prodNetworking,
    alt: 'Matte-black multi-antenna dual-band Wi-Fi router for reliable home and small-office wireless connectivity.',
    objectPosition: '50% 50%',
    editedClean: false,
  },
  'prod-monitors': {
    src: prodMonitors,
    alt: 'Clean dual-monitor daylight workspace setup displaying layout and productivity software side by side.',
    objectPosition: '50% 50%',
    editedClean: false,
  },
  'prod-cctv': {
    src: prodCctv,
    alt: 'Two weather-resistant white CCTV bullet surveillance cameras neatly wall-mounted beside a clean junction box on textured concrete.',
    objectPosition: '58% 68%',
    editedClean: false,
  },
};
