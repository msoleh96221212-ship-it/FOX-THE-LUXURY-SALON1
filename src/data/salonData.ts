import bridalSampleImg from '../assets/images/sample_bridal_couture_1796828993698.jpg';
import balayageSampleImg from '../assets/images/sample_balayage_hair_1796828995487.jpg';
import skinSpaSampleImg from '../assets/images/sample_skin_spa_1796828994892.jpg';
import nailCoutureSampleImg from '../assets/images/sample_nail_couture_1796828995626.jpg';
import mensGroomingSampleImg from '../assets/images/sample_mens_grooming_1796828995506.jpg';

// 6 Newly Generated Contextual Editorial Studio Visuals (100% unique across all 17 services)
import engagementGlamImg from '../assets/images/editorial_engagement_glam_1796832024864.jpg';
import keratinSilkImg from '../assets/images/editorial_keratin_silk_1796832027276.jpg';
import infraredSpaImg from '../assets/images/editorial_infrared_spa_1796832027456.jpg';
import collagenLiftImg from '../assets/images/editorial_collagen_lift_1796832026983.jpg';
import gelManicureImg from '../assets/images/editorial_gel_manicure_1796832026712.jpg';
import groomRitualImg from '../assets/images/editorial_groom_ritual_1796832028690.jpg';

export const WHATSAPP_NUMBER = '919541116661';
export const PHONE_DISPLAY = '+91 95411 16661';
export const PHONE_TEL_HREF = 'tel:+919541116661';

export type AppTab = 'overview' | 'services' | 'gallery' | 'reviews' | 'branches';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Validates that a user/CMS-supplied image or video URL uses a safe scheme.
 * Blocks javascript:, data:text/html, vbscript:, etc.
 */
export function isSafeMediaUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/assets/') || trimmed.startsWith('/images/')) return true;
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-zA-Z0-9+/=]+$/i.test(trimmed)) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Converts any YouTube watch, share, shorts, or embed URL into a clean YouTube embed URL,
 * or returns a direct safe MP4/HTTPS video URL.
 */
export function normalizeYouTubeUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (!isSafeMediaUrl(trimmed)) return '';

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
        const start = parsed.searchParams.get('t') || parsed.searchParams.get('start');
        const startClean = start ? parseInt(start, 10) : NaN;
        return Number.isFinite(startClean) && startClean > 0
          ? `https://www.youtube.com/embed/${id}?start=${startClean}`
          : `https://www.youtube.com/embed/${id}`;
      }
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname.startsWith('/embed/')) {
        const id = parsed.pathname.split('/')[2];
        if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
          const start = parsed.searchParams.get('start');
          return start && /^\d+$/.test(start)
            ? `https://www.youtube.com/embed/${id}?start=${start}`
            : `https://www.youtube.com/embed/${id}`;
        }
      }

      if (parsed.pathname === '/watch') {
        const id = parsed.searchParams.get('v');
        if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
          const t = parsed.searchParams.get('t') || parsed.searchParams.get('start');
          const startClean = t ? parseInt(t, 10) : NaN;
          return Number.isFinite(startClean) && startClean > 0
            ? `https://www.youtube.com/embed/${id}?start=${startClean}`
            : `https://www.youtube.com/embed/${id}`;
        }
      }

      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/')[2];
        if (id && /^[a-zA-Z0-9_-]{6,20}$/.test(id)) {
          return `https://www.youtube.com/embed/${id}`;
        }
      }
    }

    return trimmed;
  } catch {
    return '';
  }
}

/**
 * 6 Authentic Uploaded Salon Photos in /public/assets/aistudio/ (Preserved Intact)
 */
export interface RealSalonPhoto {
  id: string;
  title: string;
  caption: string;
  swapPath: string;
  src: string;
  alt: string;
  isSampleLook: boolean;
}

export const SALON_IMAGES = {
  heroInterior: {
    id: 'real-reception',
    title: 'Sanat Nagar Flagship Reception',
    caption: '3rd Floor, Sky City · Curved architectural reception lounge',
    swapPath: '/images/hero-interior.jpg',
    src: '/assets/aistudio/unnamed_f832bc2c.webp',
    alt: 'FOX — The Luxury Salon flagship reception lounge in Sanat Nagar, Srinagar',
    isSampleLook: false,
  },
  bridalGlam: {
    id: 'real-artistry',
    title: 'Live Hair & Bridal Artistry',
    caption: 'Dimensional waves and couture finishing at FOX Srinagar',
    swapPath: '/images/bridal-glam.jpg',
    src: '/assets/aistudio/unnamed__5__bf63b859.webp',
    alt: 'Senior stylist crafting dimensional waves and bridal finishes at FOX Salon Srinagar',
    isSampleLook: false,
  },
  hairArtistry: {
    id: 'real-styling-floor',
    title: 'Main Illuminated Styling Atelier',
    caption: 'Backlit mirrors, camel styling chairs & infrared hair therapy dome',
    swapPath: '/images/hair-artistry.jpg',
    src: '/assets/aistudio/unnamed__1__579116b9.webp',
    alt: 'FOX Salon main styling floor with illuminated mirrors, camel chairs, and infrared hair care equipment',
    isSampleLook: false,
  },
  skinSpa: {
    id: 'real-botanical-spa',
    title: 'Botanical Canopy & Massage Chairs',
    caption: 'Quilted zero-gravity robotic massage pedicure chairs & wash lounge',
    swapPath: '/images/skin-spa.jpg',
    src: '/assets/aistudio/unnamed__2__55ece203.webp',
    alt: 'Botanical canopy spa suite with quilted robotic massage pedicure chairs and wash lounge at FOX',
    isSampleLook: false,
  },
  nailStudio: {
    id: 'real-skeyndor-bar',
    title: 'Skeyndor Skin & Scalp Gallery',
    caption: 'Authentic Spanish clinical skincare & botanical scalp formulations',
    swapPath: '/images/nail-studio.jpg',
    src: '/assets/aistudio/unnamed__3__5b87ccc0.webp',
    alt: 'Illuminated FOX Hair, Scalp & Skeyndor Skin Care retail gallery',
    isSampleLook: false,
  },
  mensGrooming: {
    id: 'real-brand-wall',
    title: 'Signature Brushed-Gold Lounge Wall',
    caption: 'Warm illuminated FOX architectural emblem & Skeyndor display',
    swapPath: '/images/mens-grooming.jpg',
    src: '/assets/aistudio/unnamed__4__6bfd3cfd.webp',
    alt: 'Backlit brushed gold FOX — The Luxury Salon architectural wall and Skeyndor skincare bar',
    isSampleLook: false,
  },
} as const;

export const REAL_SALON_GALLERY: RealSalonPhoto[] = [
  SALON_IMAGES.heroInterior,
  SALON_IMAGES.skinSpa,
  SALON_IMAGES.hairArtistry,
  SALON_IMAGES.bridalGlam,
  SALON_IMAGES.nailStudio,
  SALON_IMAGES.mensGrooming,
];

export type ImageFallbackCategory =
  | 'bridal'
  | 'hair'
  | 'skin'
  | 'nails'
  | 'grooming'
  | 'interior';

export const CURATED_SAMPLE_IMAGES: Record<ImageFallbackCategory, string> = {
  bridal: bridalSampleImg,
  hair: balayageSampleImg,
  skin: skinSpaSampleImg,
  nails: nailCoutureSampleImg,
  grooming: mensGroomingSampleImg,
  interior: SALON_IMAGES.heroInterior.src,
};

export interface MediaLibraryAsset {
  id: string;
  label: string;
  category: ImageFallbackCategory;
  src: string;
  isRealSalonPhoto: boolean;
}

/**
 * Full 17-asset FOX Studio Media Library (6 authentic uploaded salon photos + 11 editorial looks)
 * Available everywhere inside the Partner & Staff CMS Media Picker.
 */
export const MEDIA_LIBRARY: MediaLibraryAsset[] = [
  // 6 Authentic Uploaded Salon Photos
  {
    id: 'real-reception',
    label: 'Real Salon · Sanat Nagar Flagship Reception',
    category: 'interior',
    src: SALON_IMAGES.heroInterior.src,
    isRealSalonPhoto: true,
  },
  {
    id: 'real-artistry',
    label: 'Real Salon · Live Hair & Bridal Styling',
    category: 'hair',
    src: SALON_IMAGES.bridalGlam.src,
    isRealSalonPhoto: true,
  },
  {
    id: 'real-styling-floor',
    label: 'Real Salon · Illuminated Styling Atelier',
    category: 'hair',
    src: SALON_IMAGES.hairArtistry.src,
    isRealSalonPhoto: true,
  },
  {
    id: 'real-botanical-spa',
    label: 'Real Salon · Botanical Canopy & Massage Chairs',
    category: 'skin',
    src: SALON_IMAGES.skinSpa.src,
    isRealSalonPhoto: true,
  },
  {
    id: 'real-skeyndor-bar',
    label: 'Real Salon · Skeyndor Skin & Scalp Gallery',
    category: 'skin',
    src: SALON_IMAGES.nailStudio.src,
    isRealSalonPhoto: true,
  },
  {
    id: 'real-brand-wall',
    label: 'Real Salon · Brushed-Gold FOX Brand Wall',
    category: 'interior',
    src: SALON_IMAGES.mensGrooming.src,
    isRealSalonPhoto: true,
  },
  // 11 Unique Contextual Luxury Editorial Visuals
  {
    id: 'editorial-bridal-airbrush',
    label: 'Editorial · Kashmiri Airbrush Bridal Couture',
    category: 'bridal',
    src: bridalSampleImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-engagement-glam',
    label: 'Editorial · Mehndi & Walima Evening Glam',
    category: 'bridal',
    src: engagementGlamImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-balayage',
    label: 'Editorial · Hand-Painted Global Balayage',
    category: 'hair',
    src: balayageSampleImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-keratin-silk',
    label: 'Editorial · Mirror-Silk Keratin & Nanoplastia',
    category: 'hair',
    src: keratinSilkImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-infrared-spa',
    label: 'Editorial · Botanical Scalp Detox & Infrared Spa',
    category: 'hair',
    src: infraredSpaImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-skeyndor-radiance',
    label: 'Editorial · Skeyndor Power C+ Glass-Skin Facial',
    category: 'skin',
    src: skinSpaSampleImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-collagen-lift',
    label: 'Editorial · Global Lift Anti-Aging Collagen Therapy',
    category: 'skin',
    src: collagenLiftImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-nail-extensions',
    label: 'Editorial · French Ombré & Pearl Nail Extensions',
    category: 'nails',
    src: nailCoutureSampleImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-gel-manicure',
    label: 'Editorial · Russian Cuticle & Mirror Gel Manicure',
    category: 'nails',
    src: gelManicureImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-mens-cut',
    label: 'Editorial · Executive Men’s Precision Haircut',
    category: 'grooming',
    src: mensGroomingSampleImg,
    isRealSalonPhoto: false,
  },
  {
    id: 'editorial-groom-ritual',
    label: 'Editorial · Kashmiri Groom Pre-Wedding Ritual',
    category: 'grooming',
    src: groomRitualImg,
    isRealSalonPhoto: false,
  },
];

export interface BranchInfo {
  id: 'sanat-nagar' | 'lal-bazar' | 'sonwar-bagh' | string;
  name: string;
  shortName: string;
  tierLabel: string;
  shortAddress: string;
  fullAddress: string;
  landmark: string;
  hours: string;
  phone: string;
  searchQuery: string;
  mapsDirectionsQuery: string;
  highlights: string[];
  topoCoords: { x: number; y: number };
  geoCoordsLabel: string;
  driveFromCenter: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'sanat-nagar',
    name: 'Sanat Nagar Flagship',
    shortName: 'Sanat Nagar',
    tierLabel: 'Flagship Studio',
    shortAddress: '3rd Floor, Sky City, Rose Enclave, Gurudwara Road, Sanat Nagar',
    fullAddress:
      '3rd Floor, Sky City, Rose Enclave, Gurudwara Road (Near Industrial Estate), Sanat Nagar, Srinagar 190005',
    landmark: 'Near Industrial Estate · Sky City',
    hours: 'Open Daily, 10:00 AM – 9:00 PM',
    phone: PHONE_DISPLAY,
    searchQuery: 'FOX The Luxury Salon Sanat Nagar Srinagar',
    mapsDirectionsQuery:
      'FOX The Luxury Salon, 3rd Floor, Sky City, Rose Enclave, Gurudwara Road, Sanat Nagar, Srinagar 190005',
    highlights: [
      'Private Hijabi-Friendly Suites',
      'Robotic Massage Pedicure Chairs',
      'Dedicated Bridal Couture Studio',
    ],
    topoCoords: { x: 348, y: 472 },
    geoCoordsLabel: '34.0398° N, 74.7995° E',
    driveFromCenter: '14 min from Lal Chowk via Airport Road',
  },
  {
    id: 'lal-bazar',
    name: 'Lal Bazar Atelier',
    shortName: 'Lal Bazar',
    tierLabel: 'North Srinagar',
    shortAddress: 'Kanitar, opp. Batt Bagh, near GD Goenka School, Lal Bazar',
    fullAddress: 'Kanitar, opp. Batt Bagh, near GD Goenka School, Lal Bazar, Srinagar',
    landmark: 'Opposite Batt Bagh · Near GD Goenka School',
    hours: 'Open Daily, 10:00 AM – 9:00 PM',
    phone: PHONE_DISPLAY,
    searchQuery: 'FOX The Luxury Salon Lal Bazar Srinagar',
    mapsDirectionsQuery:
      'FOX The Luxury Salon, Kanitar, opp. Batt Bagh, near GD Goenka School, Lal Bazar, Srinagar',
    highlights: [
      'Private Ladies Styling Zone',
      'Global Color & Keratin Bar',
      'Skeyndor Clinical Skincare Lounge',
    ],
    topoCoords: { x: 525, y: 152 },
    geoCoordsLabel: '34.1296° N, 74.8214° E',
    driveFromCenter: '16 min north via Hazratbal & Nigeen Stretch',
  },
  {
    id: 'sonwar-bagh',
    name: 'Sonwar Bagh Lounge',
    shortName: 'Sonwar Bagh',
    tierLabel: 'Central Srinagar',
    shortAddress: '1st Floor, Inox, Ram Munshi Bagh, Sonwar Bagh',
    fullAddress: '1st Floor, Inox, Ram Munshi Bagh, Sonwar Bagh, Srinagar',
    landmark: '1st Floor, Inox · Ram Munshi Bagh',
    hours: 'Open Daily, 10:00 AM – 9:00 PM',
    phone: PHONE_DISPLAY,
    searchQuery: 'FOX The Luxury Salon Sonwar Bagh Srinagar',
    mapsDirectionsQuery:
      'FOX The Luxury Salon, 1st Floor, Inox, Ram Munshi Bagh, Sonwar Bagh, Srinagar',
    highlights: [
      'Express Blowout & Styling Bar',
      'Skeyndor Clinical Skin Rituals',
      'Executive Men’s Grooming Suite',
    ],
    topoCoords: { x: 648, y: 374 },
    geoCoordsLabel: '34.0695° N, 74.8418° E',
    driveFromCenter: '8 min via Residency Road & Boulevard',
  },
];

export type ServiceCategory =
  | 'Bridal & Makeup'
  | 'Hair Artistry'
  | 'Skin & Anti-Aging Spa'
  | 'Nails & Hand Spa'
  | 'Men’s Luxury Grooming';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Bridal & Makeup',
  'Hair Artistry',
  'Skin & Anti-Aging Spa',
  'Nails & Hand Spa',
  'Men’s Luxury Grooming',
];

export interface ServiceItem {
  id: string;
  code: string;
  category: ServiceCategory;
  name: string;
  description: string;
  duration: string;
  quoteLabel: 'Consultation Quote' | 'Ask for Price';
  specialist: string;
  image: string;
  fallbackCategory: ImageFallbackCategory;
  isSampleLook: boolean;
  featured?: boolean;
}

/**
 * 17 Services — 100% UNIQUE visual assigned to every single card (ZERO duplicates!)
 */
export const SERVICES: ServiceItem[] = [
  // Bridal & Makeup (4 unique images)
  {
    id: 'bridal-airbrush',
    code: '01',
    category: 'Bridal & Makeup',
    name: 'Signature Kashmiri Airbrush Bridal Couture',
    description:
      'Weightless, camera-ready airbrush complexion designed for 16-hour wear, paired with couture eye artistry, custom lash design, and veil draping.',
    duration: '180 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Leeza & Palavi',
    image: bridalSampleImg,
    fallbackCategory: 'bridal',
    isSampleLook: true,
    featured: true,
  },
  {
    id: 'bridal-hd',
    code: '02',
    category: 'Bridal & Makeup',
    name: 'Royal HD Bridal Makeup & Hair Architecture',
    description:
      'High-definition luminous skin finish with bespoke bridal hairstyling, jewelry placement, and private hijabi-friendly dressing suite access.',
    duration: '150 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Leeza & Palavi',
    image: SALON_IMAGES.bridalGlam.src,
    fallbackCategory: 'bridal',
    isSampleLook: false,
  },
  {
    id: 'engagement-mehndi',
    code: '03',
    category: 'Bridal & Makeup',
    name: 'Mehndi, Engagement & Walima Editorial Glam',
    description:
      'Soft-focus luminous glam tailored to evening lighting, complemented by sculpted Hollywood waves or floral braided couture.',
    duration: '120 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Leeza',
    image: engagementGlamImg,
    fallbackCategory: 'bridal',
    isSampleLook: true,
  },
  {
    id: 'family-party-glam',
    code: '04',
    category: 'Bridal & Makeup',
    name: 'Bespoke Party Makeup & Blowout',
    description:
      'Refined skin-first makeup and signature blowout for bridesmaids, mothers of the bride, and gala attendees.',
    duration: '75 min',
    quoteLabel: 'Ask for Price',
    specialist: 'Leeza',
    image: SALON_IMAGES.heroInterior.src,
    fallbackCategory: 'bridal',
    isSampleLook: false,
  },

  // Hair Artistry (4 unique images)
  {
    id: 'global-balayage',
    code: '05',
    category: 'Hair Artistry',
    name: 'Hand-Painted Global Balayage & Bond Gloss',
    description:
      'Seamless, sun-lit dimensional color formulated with bond-building protection for luminous depth and graceful grow-out.',
    duration: '180 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Mehak',
    image: balayageSampleImg,
    fallbackCategory: 'hair',
    isSampleLook: true,
    featured: true,
  },
  {
    id: 'keratin-smoothing',
    code: '06',
    category: 'Hair Artistry',
    name: 'Couture Keratin & Nanoplastia Smoothing',
    description:
      'Formaldehyde-conscious frizz control that restores silk elasticity, mirror gloss, and effortless manageability through Kashmir’s changing seasons.',
    duration: '150 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Mehak',
    image: keratinSilkImg,
    fallbackCategory: 'hair',
    isSampleLook: true,
  },
  {
    id: 'precision-cut',
    code: '07',
    category: 'Hair Artistry',
    name: 'Director’s Long Layers, Precision Cut & Blowout',
    description:
      'Tailored dry-and-wet geometric sculpting designed around facial bone structure, finished with an opulent salon blowout.',
    duration: '60 min',
    quoteLabel: 'Ask for Price',
    specialist: 'Shubham & Ibrahim',
    image: SALON_IMAGES.hairArtistry.src,
    fallbackCategory: 'hair',
    isSampleLook: false,
  },
  {
    id: 'infrared-hair-spa',
    code: '08',
    category: 'Hair Artistry',
    name: 'Botanical Scalp Detox & Infrared Hair Spa',
    description:
      'Deep follicular oxygenation using our rollerball infrared mist dome and restorative botanical ampoules in the wash sanctuary.',
    duration: '60 min',
    quoteLabel: 'Ask for Price',
    specialist: 'Mehak',
    image: infraredSpaImg,
    fallbackCategory: 'hair',
    isSampleLook: true,
  },

  // Skin & Anti-Aging Spa (3 unique images)
  {
    id: 'skeyndor-radiance',
    code: '09',
    category: 'Skin & Anti-Aging Spa',
    name: 'Skeyndor Clinical Power C+ & Vitamin Radiance Facial',
    description:
      'Spanish clinical skincare protocol combining stabilized antioxidant infusions, lymphatic sculpting massage, and glass-skin luminosity.',
    duration: '75 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Saiqa’s Skin Team',
    image: skinSpaSampleImg,
    fallbackCategory: 'skin',
    isSampleLook: true,
    featured: true,
  },
  {
    id: 'detox-steam-facial',
    code: '10',
    category: 'Skin & Anti-Aging Spa',
    name: 'Detox Steam & Hydra-Barrier Revival',
    description:
      'Gentle enzymatic exfoliation, ultrasonic pore purification, and intense hyaluronic hydration crafted for dry mountain air.',
    duration: '60 min',
    quoteLabel: 'Ask for Price',
    specialist: 'Saiqa’s Skin Team',
    image: SALON_IMAGES.nailStudio.src,
    fallbackCategory: 'skin',
    isSampleLook: false,
  },
  {
    id: 'anti-aging-collagen',
    code: '11',
    category: 'Skin & Anti-Aging Spa',
    name: 'Global Lift Anti-Aging Collagen Therapy',
    description:
      'Pro-collagen peptide infusion and lifting facial contour massage that visibly firms, smooths fine lines, and restores bounce.',
    duration: '90 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Saiqa’s Skin Team',
    image: collagenLiftImg,
    fallbackCategory: 'skin',
    isSampleLook: true,
  },

  // Nails & Hand Spa (3 unique images)
  {
    id: 'couture-extensions',
    code: '12',
    category: 'Nails & Hand Spa',
    name: 'Soft-Gel & Acrylic Couture Nail Extensions',
    description:
      'Feather-light architectural extensions with French ombré, chrome glaze, or bridal minimal pearl detailing.',
    duration: '90 min',
    quoteLabel: 'Ask for Price',
    specialist: 'FOX Nail Atelier',
    image: nailCoutureSampleImg,
    fallbackCategory: 'nails',
    isSampleLook: true,
    featured: true,
  },
  {
    id: 'robotic-pedicure',
    code: '13',
    category: 'Nails & Hand Spa',
    name: 'Botanical Canopy Robotic Massage Chair Pedicure',
    description:
      'Full-body zero-gravity robotic chair massage beneath our lush greenery canopy with volcanic mineral soak and botanical butter wrap.',
    duration: '60 min',
    quoteLabel: 'Ask for Price',
    specialist: 'FOX Nail Atelier',
    image: SALON_IMAGES.skinSpa.src,
    fallbackCategory: 'nails',
    isSampleLook: false,
  },
  {
    id: 'gel-manicure',
    code: '14',
    category: 'Nails & Hand Spa',
    name: 'Russian Cuticle Refinement & Gel Polish',
    description:
      'Precision dry cuticle care, strengthening builder overlay, and 3-week mirror-gloss gel color.',
    duration: '45 min',
    quoteLabel: 'Ask for Price',
    specialist: 'FOX Nail Atelier',
    image: gelManicureImg,
    fallbackCategory: 'nails',
    isSampleLook: true,
  },

  // Men’s Luxury Grooming (3 unique images)
  {
    id: 'mens-executive-cut',
    code: '15',
    category: 'Men’s Luxury Grooming',
    name: 'Executive Precision Haircut, Wash & Styling',
    description:
      'Bespoke scissor-over-comb architecture or seamless taper fade finished with invigorating scalp wash and matte couture finish.',
    duration: '45 min',
    quoteLabel: 'Ask for Price',
    specialist: 'Malkit',
    image: mensGroomingSampleImg,
    fallbackCategory: 'grooming',
    isSampleLook: true,
    featured: true,
  },
  {
    id: 'beard-sculpture',
    code: '16',
    category: 'Men’s Luxury Grooming',
    name: 'Beard Architecture & Essential Oil Hot Towel Ritual',
    description:
      'Razor-sharp cheek and neckline detailing softened with eucalyptus steam towels and cedarwood conditioning elixir.',
    duration: '30 min',
    quoteLabel: 'Ask for Price',
    specialist: 'Malkit',
    image: SALON_IMAGES.mensGrooming.src,
    fallbackCategory: 'grooming',
    isSampleLook: false,
  },
  {
    id: 'groom-couture-pkg',
    code: '17',
    category: 'Men’s Luxury Grooming',
    name: 'The Kashmiri Groom Pre-Wedding Ritual',
    description:
      'Complete grooming preparation: precision haircut, beard sculpting, Skeyndor clarifying facial, hand refinement, and wedding-day styling.',
    duration: '150 min',
    quoteLabel: 'Consultation Quote',
    specialist: 'Malkit & Shubham',
    image: groomRitualImg,
    fallbackCategory: 'grooming',
    isSampleLook: true,
  },
];

export interface Artisan {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experienceNote: string;
  signatureService: string;
  image: string;
  fallbackCategory: ImageFallbackCategory;
  isSampleLook: boolean;
  imageAlt: string;
  monogram: string;
}

export const ARTISANS: Artisan[] = [
  {
    id: 'mehak',
    name: 'Mehak',
    role: 'Senior Hair Artistry & Global Color Specialist',
    specialty:
      'Hand-painted balayage, seamless global color, long layers, keratin smoothing & corrective glossing.',
    experienceNote: 'Celebrated for global color & long layers',
    signatureService: 'Hand-Painted Global Balayage & Bond Gloss',
    image: SALON_IMAGES.bridalGlam.src,
    fallbackCategory: 'hair',
    isSampleLook: false,
    imageAlt: 'Mehak crafting dimensional balayage waves at FOX Salon Srinagar',
    monogram: 'M',
  },
  {
    id: 'leeza',
    name: 'Leeza',
    role: 'Lead Bridal & Editorial Makeup Artist',
    specialty:
      'HD & airbrush Kashmiri bridal couture, party glam, luminous skin architecture & timeless Nikah/Walima artistry.',
    experienceNote: 'Signature bridal & party glam artistry',
    signatureService: 'Signature Kashmiri Airbrush Bridal Couture',
    image: bridalSampleImg,
    fallbackCategory: 'bridal',
    isSampleLook: true,
    imageAlt: 'Editorial Kashmiri bridal makeup artistry showcase led by Leeza',
    monogram: 'L',
  },
  {
    id: 'shubham-ibrahim',
    name: 'Shubham & Ibrahim',
    role: 'Master Hair Stylists & Cut Directors',
    specialty:
      'Architectural layers, face-framing precision haircuts, runway blowouts & structural keratin transformations.',
    experienceNote: 'Precision scissor mastery & movement',
    signatureService: 'Director’s Long Layers, Precision Cut & Blowout',
    image: SALON_IMAGES.hairArtistry.src,
    fallbackCategory: 'hair',
    isSampleLook: false,
    imageAlt: 'Main FOX styling studio led by Shubham and Ibrahim',
    monogram: 'S·I',
  },
  {
    id: 'palavi',
    name: 'Palavi',
    role: 'Bridal Hair & Couture Styling',
    specialty:
      'Traditional Kashmiri bridal hair architecture, intricate dupatta draping, floral updos & sculpted waves.',
    experienceNote: 'Couture bridal hair from Nikah to Rukhsati',
    signatureService: 'Royal HD Bridal Makeup & Hair Architecture',
    image: engagementGlamImg,
    fallbackCategory: 'bridal',
    isSampleLook: true,
    imageAlt: 'Couture sculpted bridal waves and hair styling led by Palavi',
    monogram: 'P',
  },
  {
    id: 'malkit',
    name: 'Malkit',
    role: 'Precision Haircuts & Grooming',
    specialty:
      'Bespoke precision haircuts, seamless fades, beard architecture & pre-wedding groom rituals.',
    experienceNote: 'Unrivaled detailing & sharp geometry',
    signatureService: 'Executive Precision Haircut, Wash & Styling',
    image: mensGroomingSampleImg,
    fallbackCategory: 'grooming',
    isSampleLook: true,
    imageAlt: 'Executive precision grooming look led by Malkit',
    monogram: 'MK',
  },
  {
    id: 'saiqa',
    name: 'Saiqa',
    role: 'Client Experience & Salon Manager',
    specialty:
      'Private hijabi-friendly suite reservations, multi-day bridal itinerary planning & white-glove client hospitality.',
    experienceNote: 'Warm hospitality across Srinagar studios',
    signatureService: 'Skeyndor Clinical Power C+ & Vitamin Radiance Facial',
    image: SALON_IMAGES.skinSpa.src,
    fallbackCategory: 'skin',
    isSampleLook: false,
    imageAlt: 'Botanical spa sanctuary curated under Saiqa’s hospitality leadership',
    monogram: 'SQ',
  },
];

export interface BridalRitualOption {
  id: string;
  name: string;
  subtitle: string;
  specialist: string;
  category: 'Bridal Couture' | 'Pre-Bridal Prep' | 'Finishing & Family';
}

export const BRIDAL_RITUAL_OPTIONS: BridalRitualOption[] = [
  {
    id: 'airbrush-makeup',
    name: 'Airbrush Couture Bridal Makeup',
    subtitle: '16-hour luminous waterproof complexion, couture eye artistry & private suite',
    specialist: 'Leeza',
    category: 'Bridal Couture',
  },
  {
    id: 'hd-makeup',
    name: 'Signature HD Bridal Makeup',
    subtitle: 'Skin-like high-definition finish, luxury custom lashes & touch-up kit',
    specialist: 'Leeza',
    category: 'Bridal Couture',
  },
  {
    id: 'bridal-hair-drape',
    name: 'Bridal Hair Architecture & Veil Draping',
    subtitle: 'Structured bridal updo or sculpted waves, floral setting & jewelry pinning',
    specialist: 'Palavi',
    category: 'Bridal Couture',
  },
  {
    id: 'pre-bridal-skin',
    name: 'Pre-Bridal Skin & Detox Steam Therapy',
    subtitle: 'Multi-session Skeyndor clinical radiance, detox steam & hydration barrier prep',
    specialist: 'Saiqa’s Skin Team',
    category: 'Pre-Bridal Prep',
  },
  {
    id: 'global-color-keratin',
    name: 'Global Hair Color / Keratin Smoothing',
    subtitle: 'Seamless balayage dimension and mirror-gloss smoothing prior to wedding shoots',
    specialist: 'Mehak',
    category: 'Pre-Bridal Prep',
  },
  {
    id: 'acrylic-nails',
    name: 'Acrylic / Soft-Gel Nail Extensions & Massage Chair Pedicure',
    subtitle: 'Bridal French ombré extensions paired with our botanical canopy robotic chair ritual',
    specialist: 'FOX Nail Atelier',
    category: 'Finishing & Family',
  },
  {
    id: 'mehndi-engagement',
    name: 'Mehndi, Engagement or Walima Editorial Look',
    subtitle: 'Dedicated pre-wedding or reception makeup and couture styling',
    specialist: 'Leeza & Palavi',
    category: 'Finishing & Family',
  },
];

export interface ClientReview {
  id: string;
  author: string;
  branch: string;
  rating: number;
  service: string;
  artistMentioned: string;
  quote: string;
  source: 'verified' | 'client';
  pinned?: boolean;
  createdAt?: string;
}

export const VERIFIED_PUBLIC_REVIEWS: ClientReview[] = [
  {
    id: 'pub-1',
    author: 'Sanat Nagar Client',
    branch: 'Sanat Nagar Flagship',
    rating: 5,
    service: 'Global Hair Color & Long Layers',
    artistMentioned: 'Mehak',
    quote:
      'Mehak did an incredible job with my global hair color and long layers—soft, natural movement without compromising hair health. The Sanat Nagar flagship is spotless and feels genuinely international.',
    source: 'verified',
    pinned: true,
  },
  {
    id: 'pub-2',
    author: 'Bridal & Party Client',
    branch: 'Sanat Nagar Flagship',
    rating: 5,
    service: 'Bridal & Party Makeup + Hair',
    artistMentioned: 'Leeza & Palavi',
    quote:
      'Leeza’s party and bridal makeup stayed luminous and effortless all evening, and Palavi’s bridal hair styling and draping held flawlessly. Truly the benchmark for wedding glam in Srinagar.',
    source: 'verified',
  },
  {
    id: 'pub-3',
    author: 'Regular Salon Guest',
    branch: 'Sanat Nagar Flagship',
    rating: 5,
    service: 'Haircut & Precision Styling',
    artistMentioned: 'Shubham & Ibrahim',
    quote:
      'Shubham and Ibrahim listen carefully before touching a single strand. Consistent precision cuts, great blowouts, and zero rush—easily my go-to studio in Kashmir.',
    source: 'verified',
  },
  {
    id: 'pub-4',
    author: 'Lal Bazar Outlet Guest',
    branch: 'Lal Bazar Atelier',
    rating: 5,
    service: 'Precision Haircut & Grooming',
    artistMentioned: 'Malkit',
    quote:
      'Malkit’s attention to detail on haircuts and grooming is unmatched. Both the Sanat Nagar and Lal Bazar outlets maintain the same refined hygiene, calm ambiance, and welcoming standard.',
    source: 'verified',
  },
  {
    id: 'pub-5',
    author: 'Hijabi Suite Guest',
    branch: 'Sanat Nagar Flagship',
    rating: 5,
    service: 'Private Suite & Spa Lounge',
    artistMentioned: 'Saiqa',
    quote:
      'Saiqa’s warmth and hospitality make every appointment effortless. The private hijabi-friendly space, chilled AC lounge, and robotic massage chairs make you feel completely cared for.',
    source: 'verified',
  },
  {
    id: 'pub-6',
    author: 'Lal Bazar & Sanat Nagar Patron',
    branch: 'Lal Bazar Atelier',
    rating: 5,
    service: 'Skeyndor Skin Ritual & Hair Spa',
    artistMentioned: 'Mehak & Saiqa',
    quote:
      'Authentic Skeyndor skincare products, serene luxury interiors, and attentive specialists who recommend only what your hair and skin truly need.',
    source: 'verified',
  },
];

export interface TransformationCase {
  id: string;
  title: string;
  ritual: string;
  artist: string;
  duration: string;
  image: string;
  beforeImage?: string;
  fallbackCategory: ImageFallbackCategory;
  isSampleLook: boolean;
  beforeLabel: string;
  afterLabel: string;
  beforeFilter: string;
  afterFilter: string;
  summary: string;
}

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: 'balayage-keratin',
    title: 'Dimensional Honey Balayage & Mirror Keratin',
    ritual: 'Global Balayage + Bond Repair Gloss',
    artist: 'Mehak',
    duration: '3 hrs',
    image: keratinSilkImg,
    fallbackCategory: 'hair',
    isSampleLook: true,
    beforeLabel: 'Before · Dull, Unbalanced Tone',
    afterLabel: 'After · FOX Mirror Gloss Balayage',
    beforeFilter: 'saturate(0.32) contrast(0.86) brightness(0.88) sepia(0.18)',
    afterFilter: 'saturate(1.08) contrast(1.05) brightness(1.02)',
    summary:
      'Lifted dull winter undertones into seamless honey-champagne dimension while sealing the cuticle for glass-like reflection.',
  },
  {
    id: 'bridal-airbrush-look',
    title: 'Kashmiri Airbrush Bridal Luminosity',
    ritual: 'Airbrush Couture Makeup + Veil Draping',
    artist: 'Leeza & Palavi',
    duration: '3 hrs',
    image: bridalSampleImg,
    fallbackCategory: 'bridal',
    isSampleLook: true,
    beforeLabel: 'Before · Soft Bare Prep',
    afterLabel: 'After · Luminous Couture Finish',
    beforeFilter: 'saturate(0.35) contrast(0.88) brightness(0.84)',
    afterFilter: 'saturate(1.08) contrast(1.04) brightness(1.03)',
    summary:
      'Weightless airbrush skin prep and champagne-shimmer eyes designed to photograph flawlessly under both daylight Nikah and evening Walima lighting.',
  },
  {
    id: 'botanical-rejuvenation',
    title: 'Botanical Canopy Spa & Skeyndor Luminosity',
    ritual: 'Infrared Hair Spa + Robotic Chair Ritual',
    artist: 'Saiqa’s Skin Team',
    duration: '90 min',
    image: collagenLiftImg,
    fallbackCategory: 'skin',
    isSampleLook: true,
    beforeLabel: 'Before · Mountain Air Fatigue',
    afterLabel: 'After · Skeyndor Clinical Radiance',
    beforeFilter: 'saturate(0.35) contrast(0.9) brightness(0.82)',
    afterFilter: 'saturate(1.12) contrast(1.04) brightness(1.03)',
    summary:
      'Deep scalp hydration and Skeyndor barrier repair inside our tranquil botanical suite designed for total nervous-system unwinding.',
  },
];

export interface ReelCard {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  embedUrl: string;
  thumbnail: string;
}

export const VIDEO_REELS: ReelCard[] = [
  {
    id: 'sanat-nagar-tour',
    title: 'Sanat Nagar Flagship Tour',
    subtitle: 'Sky City Reception, Private Suites & Spa Lounge',
    duration: '01:15',
    embedUrl: 'https://www.youtube.com/embed/Hf6abfL1la4',
    thumbnail: SALON_IMAGES.heroInterior.src,
  },
  {
    id: 'balayage-craft',
    title: 'Global Balayage by Mehak',
    subtitle: 'Seamless Dimension & Keratin Finishing',
    duration: '00:48',
    embedUrl: 'https://www.youtube.com/embed/Hf6abfL1la4?start=12',
    thumbnail: SALON_IMAGES.bridalGlam.src,
  },
  {
    id: 'botanical-spa',
    title: 'Botanical Canopy & Massage Chairs',
    subtitle: 'Robotic Pedicure & Scalp Oxygenation',
    duration: '00:54',
    embedUrl: 'https://www.youtube.com/embed/Hf6abfL1la4?start=24',
    thumbnail: SALON_IMAGES.skinSpa.src,
  },
  {
    id: 'styling-floor',
    title: 'Inside the Styling Atelier',
    subtitle: 'Illuminated Mirrors & Infrared Hair Therapy',
    duration: '00:42',
    embedUrl: 'https://www.youtube.com/embed/Hf6abfL1la4?start=36',
    thumbnail: SALON_IMAGES.hairArtistry.src,
  },
];

export interface OverviewCmsData {
  heroScheduleLabel: string;
  heroBranchesLabel: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroImage: string;
  suiteBadge: string;
  suiteTitle: string;
  suiteDescription: string;
  suiteHostLine: string;
  suiteImage: string;
}

export interface QuizQuestionCms {
  step1Prompt: string;
  step2Prompt: string;
  step3Prompt: string;
}

export interface VipPassCmsData {
  privePerks: string[];
  giftExperiences: string[];
  accessTierLabel: string;
  passPhone: string;
}

export interface SalonCmsData {
  overview: OverviewCmsData;
  services: ServiceItem[];
  quizPrompts: QuizQuestionCms;
  artisans: Artisan[];
  transformations: TransformationCase[];
  videoReels: ReelCard[];
  realGallery: RealSalonPhoto[];
  reviews: ClientReview[];
  vipPass: VipPassCmsData;
  branches: BranchInfo[];
}

export const DEFAULT_CMS_DATA: SalonCmsData = {
  overview: {
    heroScheduleLabel: '10 AM – 9 PM IST',
    heroBranchesLabel: 'Sanat Nagar · Lal Bazar · Sonwar Bagh',
    heroHeadline: 'Bespoke Hair Artistry, Bridal Couture & Quiet Rejuvenation',
    heroSubtitle:
      'Kashmir’s premier unisex luxury salon across Srinagar—celebrated for international global color, Kashmiri bridal couture, Skeyndor clinical skincare, and private hijabi-friendly suites.',
    heroImage: SALON_IMAGES.heroInterior.src,
    suiteBadge: 'Private Hijabi-Friendly Sanctuary',
    suiteTitle: 'Enclosed Suites & Robotic Massage Spa Lounge',
    suiteDescription:
      'Exclusively female-staffed hijabi styling rooms, spotless AC lounges, Skeyndor clinical skin rituals, and zero-gravity massage pedicure chairs.',
    suiteHostLine: 'Hosted by Saiqa · Sanat Nagar & Lal Bazar',
    suiteImage: SALON_IMAGES.skinSpa.src,
  },
  services: SERVICES,
  quizPrompts: {
    step1Prompt: '01. What is your primary hair or skin focus today?',
    step2Prompt: '02. What occasion are you preparing for?',
    step3Prompt: '03. Which signature finish speaks to you?',
  },
  artisans: ARTISANS,
  transformations: TRANSFORMATIONS,
  videoReels: VIDEO_REELS,
  realGallery: REAL_SALON_GALLERY,
  reviews: VERIFIED_PUBLIC_REVIEWS,
  vipPass: {
    privePerks: [
      'Priority weekend & festive season appointment slots across all 3 studios',
      'Complimentary 1-on-1 bridal & color diagnostic consultation with Leeza or Mehak',
      'Preferred access to our AC relaxation lounge & robotic massage chairs',
      'Dedicated private hijabi-friendly suite coordination with Saiqa',
    ],
    giftExperiences: [
      'Bridal Couture Sanctuary',
      'Global Balayage & Gloss',
      'Skeyndor Clinical Glow',
      'Botanical Spa & Massage Chair',
    ],
    accessTierLabel: 'By Personal Invitation',
    passPhone: PHONE_DISPLAY,
  },
  branches: BRANCHES,
};

export function getSrinagarSalonStatus(now: Date = new Date()): {
  isOpen: boolean;
  statusText: string;
  detailText: string;
  istTimeFormatted: string;
} {
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const istDate = new Date(utcMs + 5.5 * 3_600_000);
  const hour = istDate.getHours();
  const minute = istDate.getMinutes();
  const totalMinutes = hour * 60 + minute;

  const openMinutes = 10 * 60;
  const closeMinutes = 21 * 60;
  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const istTimeFormatted = `${h12}:${String(minute).padStart(2, '0')} ${ampm} IST`;

  if (isOpen) {
    return {
      isOpen: true,
      statusText: 'Open Now',
      detailText: '10:00 AM – 9:00 PM IST',
      istTimeFormatted,
    };
  }
  return {
    isOpen: false,
    statusText: 'Currently Closed',
    detailText: 'Opens Daily at 10:00 AM IST',
    istTimeFormatted,
  };
}
