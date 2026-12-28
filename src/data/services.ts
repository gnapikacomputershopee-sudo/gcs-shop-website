import type { ServiceItem } from '../types/catalog';
import { buildServiceWhatsAppMessage } from '../utils/contact';

/**
 * Centralized Services Catalog — Gnapika Computer Shopee
 *
 * IMPORTANT FOR FUTURE GNAPIKA DESK INTEGRATION:
 * - Every `id` (e.g. "srv-laptop-repair") is permanent and stable so it can be mapped
 *   directly to Gnapika Desk's internal service/job categories.
 * - Never scatter hardcoded service names inside UI components.
 * - Owner should verify exact active services before public launch by toggling `availability`.
 */
export const services: ServiceItem[] = [
  {
    id: 'srv-laptop-repair',
    code: '01',
    slug: 'laptop-repair',
    name: 'Laptop repair',
    group: 'repairs',
    shortDescription:
      'Hardware fault diagnosis, screen, battery, keyboard, charging port, hinge, and motherboard servicing across major laptop brands.',
    detailedDescription:
      'We inspect laptops methodically to separate simple part replacements from deeper power or display faults. Before replacing any component, we explain the issue, options, and expected turnaround clearly at the counter.',
    commonIssues: [
      'Blank, flickering, or cracked display panels',
      'Battery drain, charging port damage, and power failures',
      'Keyboard key faults, trackpad issues, and broken hinges',
      'Overheating, loud cooling fans, and thermal shutdowns',
      'Liquid exposure inspection and board-level fault checks',
    ],
    imageKey: 'reception-counter',
    whatsappMessage: buildServiceWhatsAppMessage('laptop repair'),
    order: 1,
    availability: 'available',
    featured: true,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'LAPTOP_REPAIR',
    },
  },
  {
    id: 'srv-desktop-repair',
    code: '02',
    slug: 'desktop-repair',
    name: 'Desktop repair',
    group: 'repairs',
    shortDescription:
      'Component-level fault isolation and servicing for office workstations, home desktops, and custom towers.',
    detailedDescription:
      'From systems that refuse to power on to intermittent restarts or display drops, we test power supplies, memory modules, motherboards, storage drives, and cooling systems individually so you only replace what is genuinely faulty.',
    commonIssues: [
      'System failing to power on or stuck during boot',
      'Power supply (SMPS) and motherboard failures',
      'Display signal loss, beep errors, and RAM faults',
      'Sudden restarts, freezes, and thermal throttling',
      'Internal dust cleaning and cable tidying',
    ],
    imageKey: 'workshop-shelves',
    whatsappMessage: buildServiceWhatsAppMessage('desktop repair'),
    order: 2,
    availability: 'available',
    featured: true,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'DESKTOP_REPAIR',
    },
  },
  {
    id: 'srv-hardware-upgrades',
    code: '03',
    slug: 'hardware-upgrades',
    name: 'Hardware upgrades',
    group: 'upgrades-builds',
    shortDescription:
      'Practical SSD, RAM, graphics card, and power upgrades to bring older laptops and desktops back to comfortable speed.',
    detailedDescription:
      'Before buying a new machine, an NVMe SSD or memory upgrade often solves day-to-day slowdowns at a fraction of the cost. We check compatibility for your exact model, handle data transfer where possible, and test stability after installation.',
    commonIssues: [
      'Slow boot times and sluggish application switching',
      'Low RAM capacity for multitasking or office software',
      'Running out of storage space on laptops or desktops',
      'Graphics card and SMPS upgrades for creative or gaming loads',
    ],
    imageKey: 'hardware-boxes',
    whatsappMessage: buildServiceWhatsAppMessage('hardware upgrade'),
    order: 3,
    availability: 'available',
    featured: true,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'HARDWARE_UPGRADE',
    },
  },
  {
    id: 'srv-computer-servicing',
    code: '04',
    slug: 'computer-servicing',
    name: 'Routine computer servicing',
    group: 'repairs',
    shortDescription:
      'Preventive internal cleaning, thermal paste renewal, OS health checks, and software troubleshooting.',
    detailedDescription:
      'Vijayawada heat and dust gradually clog cooling fins and dry thermal compounds. Periodic servicing keeps fans quieter, temperatures lower, and systems more reliable for daily home, student, and office workloads.',
    commonIssues: [
      'Excessive heat buildup and fan noise',
      'Operating system errors, driver conflicts, and slow startups',
      'Data backup checks prior to OS reinstallation',
      'Office workstation maintenance checks',
    ],
    imageKey: 'brand-emblem',
    whatsappMessage: buildServiceWhatsAppMessage('computer servicing and software troubleshooting'),
    order: 4,
    availability: 'available',
    featured: false,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'GENERAL_SERVICE',
    },
  },
  {
    id: 'srv-data-recovery',
    code: '05',
    slug: 'data-recovery',
    name: 'Data recovery',
    group: 'printers-data',
    shortDescription:
      'Diagnostic evaluation and recovery assistance for inaccessible hard drives, SSDs, external drives, and DVR storage.',
    detailedDescription:
      'When a drive stops mounting or important business files go missing, repeated writes can make recovery harder. Bring the storage media directly for careful inspection and honest guidance on recoverability.',
    commonIssues: [
      'Unrecognized internal or external hard drives',
      'Deleted files or accidentally formatted partitions',
      'DVR and CCTV hard drive retrieval',
      'System crashes preventing access to documents and photos',
    ],
    imageKey: 'workshop-shelves',
    whatsappMessage: buildServiceWhatsAppMessage('data recovery'),
    order: 5,
    availability: 'on-enquiry',
    featured: true,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'DATA_RECOVERY',
    },
  },
  {
    id: 'srv-custom-pc-assembly',
    code: '06',
    slug: 'custom-pc-assembly',
    name: 'Custom PC assembly',
    group: 'upgrades-builds',
    shortDescription:
      'Purpose-built desktops assembled cleanly for office billing, CAD, editing, study, or gaming workloads.',
    detailedDescription:
      'We help balance processor, motherboard, memory, storage, graphics, cooling, and power supply selections around your real workload and budget — assembled with tidy cable management and stability testing.',
    commonIssues: [
      'Office workstations built for long daily operation',
      'Editing, architecture, and 3D design systems',
      'Balanced gaming PC configurations with proper airflow',
      'Rebuilding or transferring existing hardware into a new chassis',
    ],
    imageKey: 'hardware-boxes',
    whatsappMessage: buildServiceWhatsAppMessage('custom PC assembly'),
    order: 6,
    availability: 'available',
    featured: false,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'CUSTOM_PC_BUILD',
    },
  },
  {
    id: 'srv-printer-servicing',
    code: '07',
    slug: 'printer-servicing',
    name: 'Printer servicing & ink support',
    group: 'printers-data',
    shortDescription:
      'Troubleshooting, servicing, and genuine ink/toner assistance for inkjet, ink-tank, and laser printers.',
    detailedDescription:
      'Serving home users, shops, and offices relying on Canon, HP, Epson, and Brother printers — covering paper feed jams, printhead clogs, connectivity drops, and routine upkeep.',
    commonIssues: [
      'Paper jams, roller wear, and skewed feeding',
      'Faded output, streaks, and clogged ink-tank lines',
      'USB, Wi-Fi, and network printer setup issues',
      'Cartridge, toner, and original ink guidance',
    ],
    imageKey: 'asus-display',
    whatsappMessage: buildServiceWhatsAppMessage('printer servicing'),
    order: 7,
    availability: 'available',
    featured: false,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'PRINTER_SERVICE',
    },
  },
  {
    id: 'srv-cctv-solutions',
    code: '08',
    slug: 'cctv-solutions',
    name: 'CCTV installation & maintenance',
    group: 'security-networking',
    shortDescription:
      'Surveillance camera setup, DVR/NVR configuration, storage checks, and ongoing maintenance for shops, homes, and offices.',
    detailedDescription:
      'Plan practical camera coverage without unnecessary clutter. We assist with camera placement advice, recorder setup, remote viewing configuration, hard drive checks, and troubleshooting existing CCTV installations.',
    commonIssues: [
      'New camera and DVR/NVR setup for retail or residential spaces',
      'No-signal cameras, adapter replacements, and cable faults',
      'Storage drive checks and recording playback problems',
      'Mobile remote-viewing reconfiguration',
    ],
    imageKey: 'store-entrance',
    whatsappMessage: buildServiceWhatsAppMessage('CCTV installation and maintenance'),
    order: 8,
    availability: 'on-enquiry',
    featured: true,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'CCTV_SERVICE',
    },
  },
  {
    id: 'srv-networking-solutions',
    code: '09',
    slug: 'networking-solutions',
    name: 'Networking & Wi-Fi setup',
    group: 'security-networking',
    shortDescription:
      'Router configuration, wired LAN troubleshooting, switch setup, and reliable office connectivity assistance.',
    detailedDescription:
      'Practical wired and wireless networking support for small offices, retail counters, and homes experiencing dead zones, dropped connections, or printer sharing faults.',
    commonIssues: [
      'Wi-Fi router installation and coverage optimization',
      'Structured LAN cabling troubleshooting and jack termination',
      'Office printer and file sharing setup',
      'Switch and small-office connectivity checks',
    ],
    imageKey: 'showroom-shelf',
    whatsappMessage: buildServiceWhatsAppMessage('networking and Wi-Fi setup'),
    order: 9,
    availability: 'on-enquiry',
    featured: false,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'NETWORKING',
    },
  },
  {
    id: 'srv-interactive-panels',
    code: '10',
    slug: 'interactive-panel-setup',
    name: 'Interactive flat panel setup & support',
    group: 'security-networking',
    shortDescription:
      'Wall/stand mounting, display calibration, OPS setup, and onboarding for classrooms, offices, and meeting rooms.',
    detailedDescription:
      'We supply and help set up interactive flat panels (smart digital touch boards) for schools, colleges, clinics, and conference rooms — covering bracket or mobile stand mounting, HDMI/wireless casting setup, and ongoing local support.',
    commonIssues: [
      'Smart digital board delivery, stand assembly, and wall mounting',
      'HDMI, Type-C, OPS PC module, and wireless screen-sharing setup',
      'Touch calibration, audio, and conference camera connections',
      'Troubleshooting display signal drops or firmware updates',
    ],
    imageKey: 'prod-interactive-panel',
    whatsappMessage: buildServiceWhatsAppMessage('interactive flat panel sales and installation'),
    order: 10,
    availability: 'on-enquiry',
    featured: false,
    integration: {
      supportsOnlineBooking: true,
      supportsStatusTracking: true,
      erpCategoryKey: 'INTERACTIVE_PANEL',
    },
  },
];

export const activeServices = [...services]
  .filter((s) => s.availability !== 'unavailable')
  .sort((a, b) => a.order - b.order);

export const featuredServices = activeServices.filter((s) => s.featured);

export const serviceGroups: { id: ServiceItem['group']; label: string; description: string }[] = [
  {
    id: 'repairs',
    label: 'Repairs & Servicing',
    description: 'Bench diagnostics, part replacement, and preventive care for laptops and desktops.',
  },
  {
    id: 'upgrades-builds',
    label: 'Upgrades & Builds',
    description: 'Targeted component upgrades and custom-assembled desktop configurations.',
  },
  {
    id: 'printers-data',
    label: 'Data & Printers',
    description: 'Storage inspection, data recovery guidance, and office printer servicing.',
  },
  {
    id: 'security-networking',
    label: 'Panels, CCTV & Networking',
    description: 'Interactive flat panel setup, surveillance systems, and local connectivity support.',
  },
];
