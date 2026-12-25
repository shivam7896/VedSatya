export interface IngredientItem {
  id: string;
  index: string;
  name: string;
  latinName: string;
  partUsed: string;
  traditionalContext: string;
  referenceNote: string;
  /** Visual archetype for the procedural 3D specimen fallback when no GLB is supplied */
  specimenType: 'root' | 'pepper' | 'leaf' | 'botanical';
  accentHex: string;
  modelUrl?: string;
}

export interface FormulationSpec {
  label: string;
  value: string;
  note?: string;
}

export interface TrustCredential {
  id: string;
  eyebrow: string;
  title: string;
  detail: string;
  status: string;
}

/**
 * VedSatya Pharmaceuticals Pvt. Ltd. — S.P.R Capsule (Sciatica Pain Relief)
 * Grounded strictly in the supplied product artwork. Unconfirmed details
 * (retail price, full ingredient list beyond Nagabala & Kali Mirch, AYUSH license no.,
 * and phone number) remain clearly labeled placeholders ready for final lock.
 */
export const SITE_CONFIG = {
  brand: {
    prefix: 'Ved',
    suffix: 'Satya',
    name: 'VedSatya',
    fullName: 'VedSatya Pharmaceuticals Pvt. Ltd.',
    monogram: 'VS',
    tagline: 'Ayurveda. Science. Trust. Relief.',
    mission: 'Committed to Natural Healing & Better Living',
    shortDescription:
      'VedSatya Pharmaceuticals Pvt. Ltd. — Ayurvedic proprietary healthcare formulations guided by natural heritage, modern discipline, and transparent product communication.',
    email: 'info@vedsatyapharma.com',
    phone: '+91 XXXXX XXXXX (Replace with live customer care)',
    website: 'www.vedsatyapharma.com',
    location: 'Registered address — to be configured',
  },

  nav: [
    { label: 'Home', href: '#hero' },
    { label: 'The Science', href: '#sciatica' },
    { label: 'Ayurveda', href: '#ayurveda' },
    { label: 'Ingredients', href: '#ingredients' },
    { label: 'S.P.R Capsule', href: '#formula' },
  ],

  product: {
    id: 'spr-capsule-30',
    name: 'S.P.R Capsule',
    subtitle: 'Sciatica Pain Relief — Ayurvedic Proprietary Medicine',
    category: 'Ayurvedic Proprietary Medicine · 30 Veg Capsules',
    price: null as number | null,
    priceDisplay: 'Price Upon Release',
    currency: 'INR',
    packageSize: '30 Veg Capsules',
    dosageForm: 'Vegetarian Capsules (White HDPE Bottle)',
    directions:
      '1 Capsule twice a day after meal with lukewarm water, or as directed by a physician.',
    dimensions: 'Bottle dimensions — pending final packaging spec',
    manufacturer: 'Marketed by VedSatya Pharmaceuticals Pvt. Ltd.',
    licenseInfo: 'AYUSH license & batch details — add verified number before launch',
    shippingNote: 'Shipping, delivery timelines, and return policy to be configured before launch.',
    disclaimer:
      'Educational overview only. Sciatica can arise from different underlying causes; consult a qualified physician or Ayurvedic practitioner for proper evaluation and guidance.',
    highlights: [
      'Relieves Nerve Pain',
      'Reduces Inflammation',
      'Eases Muscle Spasm',
      'Improves Mobility',
    ],
    specs: [
      {
        label: 'Product Name',
        value: 'S.P.R Capsule — Sciatica Pain Relief',
        note: 'Ayurvedic Proprietary Medicine',
      },
      {
        label: 'Package & Form',
        value: '30 Veg Capsules · Matte-white HDPE bottle with ribbed cap',
        note: '100% Natural Ingredients · No Chemical Preservatives',
      },
      {
        label: 'Recommended Use',
        value: '1 Capsule twice a day after meal with lukewarm water, or as directed by Physician.',
      },
      {
        label: 'Highlighted Herbs',
        value: 'Nagabala & Kali Mirch featured in product artwork.',
        note: 'Add complete approved label composition in src/config/site.ts',
      },
      {
        label: 'Where It Works',
        value: 'Lower Back · Buttock Area · Back of Thigh · Calf Muscles · Foot',
      },
      {
        label: 'Marketed By',
        value: 'VedSatya Pharmaceuticals Pvt. Ltd. · info@vedsatyapharma.com',
        note: 'Enter verified AYUSH license & batch code before live launch',
      },
    ] as FormulationSpec[],
  },

  hero: {
    eyebrow: 'VedSatya · Ayurveda. Science. Trust. Relief.',
    headlineTop: 'Rediscover',
    headlineAccent: 'the Freedom',
    headlineBottom: 'to Move.',
    supporting:
      'Introducing S.P.R Capsule — natural Ayurvedic support for sciatica pain, nerve discomfort, and everyday mobility.',
    primaryCta: 'Discover S.P.R Capsule',
    secondaryCta: 'Explore the Science',
  },

  sciatica: {
    eyebrow: '02 · Understanding Sciatica',
    headline: 'When Every Step',
    headlineAccent: 'Becomes a Challenge.',
    supporting:
      'Sciatica occurs when the sciatic nerve — the longest nerve in the body — becomes compressed or irritated, causing discomfort from the lower back through the hips, buttocks, legs, and sometimes down to the foot.',
    caveat:
      'Important context: Sciatica can have different underlying causes. Symptoms and severity vary widely from person to person, and consulting a qualified physician helps identify the right path forward.',
    symptoms: [
      {
        title: 'Lower back & buttock pain',
        detail: 'Deep aching or pressure across the lumbar spine and gluteal region.',
      },
      {
        title: 'Radiating leg or foot pain',
        detail: 'Discomfort traveling along the posterior thigh, calf muscles, and foot.',
      },
      {
        title: 'Tingling or numbness',
        detail: 'Pins-and-needles awareness following the course of the sciatic nerve.',
      },
      {
        title: 'Muscle weakness & stiffness',
        detail: 'Difficulty walking or standing for extended periods without discomfort.',
      },
    ],
  },

  science: {
    eyebrow: '03 · The Science Behind the Pain',
    headline: 'Understanding the Source',
    headlineAccent: 'of Discomfort.',
    supporting:
      'From the lumbar nerve roots to the lower leg, visualizing where nerve compression occurs helps explain why symptoms radiate along the entire pathway.',
    callouts: [
      {
        code: '01 · LOWER BACK',
        title: 'Lumbar Nerve Roots',
        detail: 'Targeted focus on supporting lower back comfort and easing pressure around emerging nerves.',
      },
      {
        code: '02 · BUTTOCK & THIGH',
        title: 'Sciatic Nerve Pathway',
        detail: 'Where sacral nerve fibers converge and course through the gluteal region and hamstring.',
      },
      {
        code: '03 · CALF & FOOT',
        title: 'Radiating Relief Focus',
        detail: 'Addressing tightness, tingling, and mobility limits along the lower limb.',
      },
    ],
    footnote:
      'Simplified educational visualization only — not a diagnostic model. Individual anatomy and clinical presentations differ.',
  },

  ayurveda: {
    eyebrow: '04 · The VedSatya Approach',
    headline: 'Ayurveda. Science.',
    headlineAccent: 'Trust & Thoughtful Relief.',
    supporting:
      'Committed to natural healing and better living — uniting traditional Ayurvedic botanicals with clean modern standards and transparent communication.',
    pillars: [
      {
        num: 'I',
        title: 'Calms & Supports',
        body: 'Formulated to soothe irritated nerve pathways, reduce inflammation around the sciatic region, and ease everyday muscle tension.',
      },
      {
        num: 'II',
        title: '100% Natural Ingredients',
        body: 'Crafted as an Ayurvedic proprietary medicine with no chemical preservatives and a non-habit-forming botanical profile.',
      },
      {
        num: 'III',
        title: 'Built for Everyday Mobility',
        body: 'Designed to complement healthy posture, gentle movement, and physician guidance for lasting daily comfort.',
      },
    ],
  },

  /**
   * Key herbs confirmed from the uploaded VedSatya artwork (Nagabala & Kali Mirch),
   * plus clearly marked configurable slots for the remaining full-label ingredients.
   */
  ingredients: [
    {
      id: 'ingredient-01',
      index: '01',
      name: 'Nagabala',
      latinName: 'Sida veronicaefolia · Highlighted Root',
      partUsed: 'Medicinal Root',
      traditionalContext:
        'As featured in the S.P.R Capsule overview, Nagabala helps support the body by reducing inflammation and swelling around the sciatic nerve pathway.',
      referenceNote: 'Add exact extract quantity (mg) and Ayurvedic Pharmacopoeia citation from final approved label.',
      specimenType: 'root',
      accentHex: '#C59A55',
    },
    {
      id: 'ingredient-02',
      index: '02',
      name: 'Kali Mirch',
      latinName: 'Piper nigrum · Highlighted Botanical',
      partUsed: 'Dried Peppercorn / Fruit',
      traditionalContext:
        'Featured for enhancing blood circulation to affected areas and supporting natural recovery and bioavailability within classical Ayurvedic preparations.',
      referenceNote: 'Add exact extract quantity (mg) and verified monograph reference from final label.',
      specimenType: 'pepper',
      accentHex: '#1F7D34',
    },
    {
      id: 'ingredient-03',
      index: '03',
      name: 'Additional Label Botanical 03',
      latinName: 'Pending complete ingredient sheet',
      partUsed: 'Leaf / Aerial Part (Replaceable Slot)',
      traditionalContext:
        'Reserved for the next confirmed botanical listed on the full S.P.R Capsule bottle label. No unverified herbs have been assumed.',
      referenceNote: 'Replace in src/config/site.ts once full label artwork is provided.',
      specimenType: 'leaf',
      accentHex: '#228B3B',
    },
    {
      id: 'ingredient-04',
      index: '04',
      name: 'Additional Label Botanical 04',
      latinName: 'Pending complete ingredient sheet',
      partUsed: 'Extract / Whole Herb (Replaceable Slot)',
      traditionalContext:
        'Reserved for any remaining verified botanical from the approved manufacturing formula, paired with an optional custom Draco GLB model.',
      referenceNote: 'Replace in src/config/site.ts with exact approved ingredient details.',
      specimenType: 'botanical',
      accentHex: '#248CE0',
    },
  ] as IngredientItem[],

  trust: {
    eyebrow: '07 · Why Choose S.P.R Capsule',
    headline: 'Trust Begins',
    headlineAccent: 'With Transparency.',
    supporting:
      'Every VedSatya product pillar pairs classical Ayurvedic integrity with honest labeling. Add your verified AYUSH license and batch QC documents before live launch.',
    credentials: [
      {
        id: 'ayurvedic',
        eyebrow: 'Composition',
        title: '100% Ayurvedic',
        detail: 'Natural ingredients with no chemical preservatives, formulated as an Ayurvedic proprietary medicine.',
        status: 'Highlighted on pack',
      },
      {
        id: 'safety',
        eyebrow: 'Daily Profile',
        title: 'Non-Habit Forming',
        detail: 'Designed for gentle, consistent wellness routines as directed by your physician or practitioner.',
        status: 'Pack positioning',
      },
      {
        id: 'ayush',
        eyebrow: 'Regulatory',
        title: 'AYUSH License & QC',
        detail: 'Enter verified manufacturing license number, GMP certification, and batch testing reports.',
        status: 'Add verified license no.',
      },
      {
        id: 'reviews',
        eyebrow: 'Community',
        title: 'Authentic Stories',
        detail: 'Connect genuine, consent-verified customer experiences once distribution scales.',
        status: 'No fake reviews included',
      },
    ] as TrustCredential[],
  },

  finale: {
    eyebrow: '08 · S.P.R Capsule · 30 Veg Capsules',
    headline: 'Your Journey Toward',
    headlineAccent: 'Better Movement',
    headlineEnd: 'Starts Here.',
    supporting:
      'Natural Ayurvedic support from VedSatya Pharmaceuticals — crafted for comfort, mobility, and everyday living.',
    primaryCta: 'Explore S.P.R Capsule',
    secondaryCta: 'View Formula Details',
  },
};
