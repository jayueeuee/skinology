export type AppRoute = 'home' | 'treatments' | 'equipment' | 'booking';

export type TreatmentCategory =
  | 'all'
  | 'dermatology'
  | 'cosmetology'
  | 'aesthetics-laser'
  | 'hair';

export interface TreatmentItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<TreatmentCategory, 'all'>;
  description: string;
  modalDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  src: string;
  caption: string;
  alt: string;
}

export interface EquipmentItem {
  id: string;
  badge?: string;
  title: string;
  description: string;
  src: string;
  alt: string;
  featured?: boolean;
}

export interface BookingRequest {
  id: number;
  ref: string;
  name: string;
  email: string;
  phone: string;
  treatment: string;
  date: string;
  time: string;
  message: string;
  status: 'Pending Clinic Confirmation' | 'Confirmed by Clinic';
}

export interface DoctorProfile {
  photo: string;
  photoAlt: string;
  name: string;
  role: string;
  qualifications: string;
  experienceNote: string;
  specialties: string[];
  bio: string;
}

export interface LegalSection {
  heading: string;
  body: string;
}

export const IMAGES = {
  logo: '/assets/aistudio/image_19685359.png',
  doctorPortrait: '/assets/aistudio/Screenshot_2026-12-04_231819_b5465eec.png',
  heroBg:
    'https://lh3.googleusercontent.com/aida/ALJJyrChfUiKV3CdlAibpYgwKItt4wjQQeQYdp0dpgZpOwe3ua66gROCY0g73w3FrswSolvT_FIc6BOjdfYwQnyL8lPIzxlmLw1sz1cWNGXk9yMU09sHRyqXDhm4jjqdOyHM3DbkFe_mdm6H5BkzteYROYXyF06Ew9IWXEOoTD947HOyz5jV_96yEN1sohf9xNotzs0JBRFVCTv1OklEW25n04a8hSP16jeZZ6ER_rCnOn4iq-BMU_W8lNPKs2fe',
  serumEditorial:
    'https://lh3.googleusercontent.com/aida/ALJJyrAbSBGxSyTMlWAMEo-Nve9o1AL1d6uJL3v6YeGwuPV069QY-xqvni3xHpMic8P2Nht-uc5VbxxQVXIrwQKdkL9khEFd_D6YbBfIN1mq1rLcUW6AU0hje6Sv-Kzh65qluhRS8zkZ4RL6v8Zksdediboh9J2MXPGEbY-jpKIr04KB_pAUSFVHdimLRkzgn1A54OB8oozDRcSo_ci5_GVi114JBaSPEbHu2GcbXTJxJPXR2JrIyuM8gijsDNTN3YCrTA',
  facialCleansing:
    'https://lh3.googleusercontent.com/aida/ALJJyrBq-cTKQ8zEvIzXdGpr-3P_GaucuyHY1cdXr5hoaP7jokNjjUVB3h-jg2Bvq8aqHb8T3kGMCSC6JdI9lQYDhxDL9vkcVEmK8aPTZFvoT2Jhr-tYMUB5jfzWcs3vx4uvUpgF8oMhQ3YznXOpm_vgAZ8kjwcBWPFYmTXJHtbpaiwr9PWpFmdnsT5fppN27Yhv1I_TV_se173Dua1z7zKdJik5HGs4jR_3R5GkFIijpMH0ROIJfEW0EII8lc9mopyqL18KVw',
  consultationLounge:
    'https://lh3.googleusercontent.com/aida/ALJJyrDuL1RZQP3xkx2V0-eke4LxRbcKjX7JP-u4x29_1DFe8V8r9MM8k5NNmjq-s_j14ewllW4eabsk9uIGR3LUzGCr0ctyXKEP5qhV3gqVwuVTRbtXeCvhnyewplw08o9KBlHcpv2tIjVi1iEIF-W02F-C-nf9DZhfqxiSUslBL1W2dDRgY_h1HZg1DXYu79EAXgnHFH85nhEqhQRoevn1OBxZTO9XKzuAtzUMigxPYNRrwAmFCI8Et9btY379LhirJB6CuiAenQ',
  treatmentSuite:
    'https://lh3.googleusercontent.com/aida/ALJJyrAGFvcNqWBd6CxQ39Yd5zCcJmnv_QyNbNepjpC4lQb8sU9UexE6mgocK-gzR79HFBeGORB4hMGE74DeNxDdqkDil0rY3WgKrJUHWQ29p9FifojGl0FlUBfalnV1Zh7hIqWd3TcQtb03GJgniKHc505cnmdgGBxVMpi2NfT2kcannDRpUD2at9MSsE7aqnhZXkBK-VdeeKYHCgXKUJh8gCugbRl0MUWMxCo9f8aUXQHwIN5cO3tTEOblSStm',
  skinRejuvenationLed:
    'https://lh3.googleusercontent.com/aida/ALJJyrDE3uS0pSi3-EKZm4714ym77kfHN-VPhheipQi2-xc4rNiW-PBP3L3bd0mnYT4zffHMa3fhahqG7kJV_mudjjKd1Th0Rj2Xe01urQcrSBhT4No0OqdPh70kNpGWHkSaU59xVl1anWwlapyduK-lkahffAuiPYewWEYq_WKOAt8dGQblioanl1mXq-f5K1gMehgFe96NV8eiyEXKoas_i4LKIVNZORqHKKjre2MfZwjCQMAfPz8n-TuMCvdxTja6FPE',
  laserSystem:
    'https://lh3.googleusercontent.com/aida/ALJJyrDlF9a8n7TJADnxtRPD6wEDiX1ZlXCd_6ynRiM5EbQyZ0Iwt_10PCmrAo7-DFbeha_GX5Ifoeq-7zIaYDc5vRx-aRu6pEaudlcbGfNfiXb8DxrjQtCpPqZkvz88BinZYsZzKuLu-m9J1QTd_v5ZwtOjdfjsOFeA2Lb_OPsoeR5PXUv_MNHqxTEIhDPWUr1f3TTO40rwOe0X2wMBI0Jb8UcGLfW-WofbNRhrVviDVM5uiQfgBKcXYtYFMJ0',
  acneCare:
    'https://lh3.googleusercontent.com/aida/ALJJyrDPONGVYS8ghIn3X9AaQa0CzyW1ubpZA0kOGET5yxtdoqAMgjFpiMbjZcEJNYE7O0Q6moXOr0-9A5ccXnOTIcRRXn3APAGTUqUj-oXjdA9aavLmuAfQ0nh2JpmMNyJ_a3m9u7ytGOnvFn3lsTroeNDdrTer1Gf_I5e7W6qI87LOAkHezE7mnA3uCc8DBCM31_1xWdIt8XgMktbOs1DhLOs5dD1nTeCpX51xrBa3xcDg_b3TGxi3jtAvejesyqtKRdA',
  skinBrightening:
    'https://lh3.googleusercontent.com/aida/ALJJyrDmhQY6c1NbUA-0Nofw2dlDppxQXtoGIPjnE5YPEj9dEnjSIynq7Y5erSBjARDHc3IHXxH3aDlEQk0I6Sw_wZsnYtvhNRtJAvf_Kf-SvLAd3h60UEq0KOSmL9okr-ENt5qMSawV4wNYBTdxjXreXZf3tfa7601j2lSo1i8LOV7V1gJP7TSGy6gFz_IRDIsHhtHS76qEDF3B1g5ruDi5eRziofnugXIhLlxSc7OW7wTqXF4Sq2seZGJbcm4y6jabe_Y',
  antiAging:
    'https://lh3.googleusercontent.com/aida/ALJJyrDkY69DDyOJ_qDEXgV-_ExTDkK_jdM_UgoEkKqEf7jGR2Qd4WAFxWkh7_-9qRGERxJBRQ6La-pT5yzg2fZrIp1gBVwWrGJ93Ov_kxmxUBIim5FjWSye6cB15UhODUEKQLiwqcDi1Ojmg0NECrSzb1LTPUTD-s54J8T2px_nr6U2Ma7srWCymqozCqFO5jIG413I2LzqdFVz-hGOXdEwgn0a5lGzIzd5wMUh59YlxHwHt8zufygRmOADYiun6PK3lA',
  hydrafacialUnit:
    'https://lh3.googleusercontent.com/aida/ALJJyrBEzSRJneYlcysiRpcwMupYFi-yMAFM_YRoMY2rq7jctDalI9dX_B-ZW1SLl_l7aciMZyZmfWiCMpPaLJF6o1AvLRTMiD7juLB90mcuiZxP1Zzs9QByUR8Og6p9kuiLFSPm3tsWNN9-posEktdUeScq8luftSvOg4QtkVS62bbXlgritXcvW3EaMpt5_LfaT4PNw0XpAv4zhF6Jg9gey0SIEjpVKMsKZtKxNiX9iaBRNo9V8nUOTy21bFK0qdIi4FjfJUs',
};

export const DOCTOR_PROFILE: DoctorProfile = {
  photo: IMAGES.doctorPortrait,
  photoAlt: 'Lead doctor at SKINOLOGY Advanced Aesthetics & Cosmetology Centre',
  name: 'Dr. [Doctor Name]',
  role: 'Lead Aesthetic Physician & Cosmetologist',
  qualifications: '[MBBS / MD / Clinical Cosmetology — Editable Credentials]',
  experienceNote: 'Dedicated Women’s Dermatology & Aesthetic Practice',
  specialties: [
    'Medical Dermatology',
    'Clinical Cosmetology',
    'Advanced Aesthetics & Lasers',
    'Hair Restoration (PRP)',
  ],
  bio: 'Committed to evidence-based skin and hair care in a private, welcoming ladies-only sanctuary. Every consultation focuses on careful diagnosis, transparent guidance, and customized clinical protocols designed around long-term skin health and natural confidence.',
};

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'medical-dermatology',
    name: 'Medical Dermatology',
    subtitle: 'Acne, Pigmentation, & Allergy Care',
    category: 'dermatology',
    description:
      'Targeted clinical evaluation and gentle dermatological protocols for acne, stubborn pigmentation, and sensitive skin allergies.',
    modalDescription:
      'Comprehensive medical skin care addressing active acne, post-acne marks, uneven pigmentation, melasma, and recurring skin allergies. Treatment plans combine clinical-grade topical regimens with in-clinic care tailored to your skin barrier.',
    highlights: [
      'Acne & Congestion Management',
      'Pigmentation & Tone Correction',
      'Skin Allergy & Sensitivity Care',
    ],
    image: IMAGES.acneCare,
    imageAlt: 'Medical Dermatology acne and pigmentation care at SKINOLOGY',
  },
  {
    id: 'cosmetology',
    name: 'Cosmetology',
    subtitle: 'Medi-Facials, Chemical Peels, & Skin Brightening',
    category: 'cosmetology',
    description:
      'Restorative medi-facials, dermatologist-selected chemical peels, and luminous brightening rituals tailored to your skin type.',
    modalDescription:
      'Clinical cosmetology sessions designed to deeply cleanse, exfoliate, hydrate, and brighten dull skin. Each medi-facial and chemical peel is customized after assessing skin sensitivity and hydration levels.',
    highlights: [
      'Customized Medi-Facials',
      'Clinical Chemical Peels',
      'Skin Brightening & Glow Care',
    ],
    image: IMAGES.skinBrightening,
    imageAlt: 'Cosmetology medi-facial and skin brightening ritual at SKINOLOGY',
  },
  {
    id: 'advanced-aesthetics',
    name: 'Advanced Aesthetics',
    subtitle: 'Botox, Fillers, & Anti-Aging Solutions',
    category: 'aesthetics-laser',
    description:
      'Refined non-surgical rejuvenation including Botox, dermal fillers, and collagen-supporting anti-aging protocols.',
    modalDescription:
      'Subtle, balanced facial rejuvenation focused on softening dynamic lines, restoring natural volume, and supporting graceful aging. All injectable and anti-aging protocols follow a thorough doctor-led facial assessment.',
    highlights: [
      'Botox Line Softening',
      'Dermal Fillers & Contouring',
      'Anti-Aging Rejuvenation Plans',
    ],
    image: IMAGES.antiAging,
    imageAlt: 'Advanced Aesthetics Botox, fillers, and anti-aging care at SKINOLOGY',
  },
  {
    id: 'laser-treatments',
    name: 'Laser Treatments',
    subtitle: 'Permanent Hair Removal & Scar Reduction',
    category: 'aesthetics-laser',
    description:
      'Precision aesthetic laser sessions for smooth permanent hair reduction and visible scar remodeling.',
    modalDescription:
      'Modern medical-grade laser protocols engineered for comfort and safety across Indian skin tones. Sessions for permanent hair removal and acne or surgical scar reduction are mapped during your initial skin evaluation.',
    highlights: [
      'Permanent Hair Removal',
      'Acne & Texture Scar Reduction',
      'Customized Laser Settings',
    ],
    image: IMAGES.laserSystem,
    imageAlt: 'Laser Treatments permanent hair removal and scar reduction system',
  },
  {
    id: 'hair-restoration',
    name: 'Hair Restoration',
    subtitle: 'PRP Therapy & Hair Fall Control',
    category: 'hair',
    description:
      'Doctor-supervised PRP therapy and targeted scalp protocols designed to strengthen roots and curb hair thinning.',
    modalDescription:
      'Evidence-based hair restoration combining Platelet-Rich Plasma (PRP) therapy with root-nourishing scalp assessment and medical hair fall control plans tailored to women’s hair health.',
    highlights: [
      'Platelet-Rich Plasma (PRP) Therapy',
      'Hair Fall Diagnosis & Control',
      'Scalp Density & Root Support',
    ],
    image: IMAGES.skinRejuvenationLed,
    imageAlt: 'Hair Restoration PRP therapy and hair fall control at SKINOLOGY',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: IMAGES.heroBg,
    caption: 'Precision Facial Application',
    alt: 'Woman receiving a gentle brush facial application',
  },
  {
    src: IMAGES.facialCleansing,
    caption: 'Hydrating Medi-Facial Ritual',
    alt: 'Relaxing facial cleansing and massage ritual',
  },
  {
    src: IMAGES.skinRejuvenationLed,
    caption: 'Calm Light Rejuvenation',
    alt: 'LED light skin rejuvenation session',
  },
  {
    src: IMAGES.skinBrightening,
    caption: 'Brightening Serum Care',
    alt: 'Luminous brightening serum drop application',
  },
  {
    src: IMAGES.antiAging,
    caption: 'Sculpting & Anti-Aging Care',
    alt: 'Gentle facial contouring and sculpting care',
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'primary-laser',
    badge: 'Featured Clinic System',
    title: '[Editable: Primary Aesthetic Laser System]',
    description:
      'Used for permanent hair removal and scar reduction protocols, calibrated to individual skin types during your clinical evaluation.',
    src: IMAGES.laserSystem,
    alt: 'Featured aesthetic laser system inside SKINOLOGY treatment room',
    featured: true,
  },
  {
    id: 'treatment-suite',
    title: '[Editable: Integrated Treatment Suite]',
    description:
      'Private, sunlit ladies-only clinical suite designed for hygiene, comfort, and precision dermatological care.',
    src: IMAGES.treatmentSuite,
    alt: 'SKINOLOGY treatment suite with bed and aesthetic unit',
  },
  {
    id: 'hydro-workstation',
    title: '[Editable: Medi-Facial & Cosmetology Station]',
    description:
      'Dedicated cleansing, exfoliation, and hydration workstation supporting medi-facials and brightening rituals.',
    src: IMAGES.hydrafacialUnit,
    alt: 'Modern hydro-facial aesthetic workstation',
  },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:30 AM',
  '02:00 PM',
  '04:00 PM',
  '05:30 PM',
];

export const WHY_CHOOSE_ITEMS = [
  {
    icon: 'shield-check' as const,
    title: 'Hygiene First',
    description:
      'We continue to follow strict hygiene and safety protocols to ensure a safe, sanitized environment for all our clients.',
  },
  {
    icon: 'heart-handshake' as const,
    title: 'Safe & Trusted Care',
    description:
      'Doctor-guided medical dermatology and aesthetic plans built on honest advice, gentle protocols, and transparent follow-up.',
  },
  {
    icon: 'user-check' as const,
    title: 'Expert Professionals',
    description:
      'Skilled clinical care combining dermatology, cosmetology, laser treatments, and PRP hair restoration under one roof.',
  },
  {
    icon: 'sun' as const,
    title: 'Private Ladies-Only Sanctuary',
    description:
      'A calm, comfortable clinic exclusively for ladies where every visit is unhurried, discreet, and welcoming.',
  },
  {
    icon: 'cpu' as const,
    title: 'Modern Aesthetic Equipment',
    description:
      'Carefully maintained medical laser and cosmetology equipment calibrated for safety and visible skin confidence.',
  },
];

export const REVIEW_SLOTS = [
  {
    slot: 'Editable Review Slot 01',
    quote:
      '"[Editable: Insert verified client feedback from your Google Business Profile once published.]"',
    author: '— [Client Name · Medical Dermatology]',
  },
  {
    slot: 'Editable Review Slot 02',
    quote:
      '"[Editable: Insert verified client feedback highlighting clinic comfort and care.]"',
    author: '— [Client Name · Cosmetology & Medi-Facial]',
  },
  {
    slot: 'Editable Review Slot 03',
    quote:
      '"[Editable: Connect live Google Business Profile review URL to display verified five-star ratings.]"',
    author: '— [Google Business Profile]',
  },
];

const CLINIC_COORDS = '19.57822906459013,74.47130310009375';
const CLINIC_MAPS_SHORTLINK = 'https://maps.app.goo.gl/W7njapUCaqYavSfy5';

export const CLINIC_INFO = {
  fullName: 'SKINOLOGY — Advanced Aesthetics & Cosmetology Centre',
  subtitle: 'Advanced Aesthetics & Cosmetology Centre',
  reopeningDate: 'Friday, 15th May 2026',
  clienteleNote: 'Exclusively for Ladies',
  safetyNote:
    'We continue to follow strict hygiene and safety protocols to ensure a safe environment for all our clients.',
  email: 'jayrahane3115@gmail.com',
  phoneDisplay: '+91 80551 95567',
  whatsappRaw: '918055195567',
  whatsappDisplay: '8055195567',
  instagramHandle: '@_skinologyaesthetics',
  instagramUrl: 'https://instagram.com/_skinologyaesthetics',
  locationShort: 'B.G. Vikhe Patil Plaza',
  locationFull: 'B.G. Vikhe Patil Plaza',
  hours: 'Monday – Saturday · 10:00 AM – 7:00 PM',
  mapsSearchUrl: CLINIC_MAPS_SHORTLINK,
  mapsDirectionsUrl: CLINIC_MAPS_SHORTLINK,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${CLINIC_COORDS}&t=&z=17&ie=UTF8&iwloc=&output=embed`,
};

export function buildWhatsAppBookingUrl(params?: {
  name?: string;
  treatment?: string;
  date?: string;
  time?: string;
  message?: string;
}): string {
  const lines = [
    'Hello SKINOLOGY Advanced Aesthetics & Cosmetology Centre,',
    'I would like to book an appointment.',
  ];
  if (params?.name?.trim()) lines.push(`Name: ${params.name.trim()}`);
  if (params?.treatment?.trim())
    lines.push(`Treatment: ${params.treatment.trim()}`);
  if (params?.date?.trim()) lines.push(`Preferred Date: ${params.date.trim()}`);
  if (params?.time?.trim()) lines.push(`Preferred Time: ${params.time.trim()}`);
  if (params?.message?.trim()) lines.push(`Notes: ${params.message.trim()}`);

  return `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${encodeURIComponent(
    lines.join('\n'),
  )}`;
}

export function formatBookingEmailText(req: BookingRequest): string {
  const lines = [
    'New Appointment Request — SKINOLOGY Advanced Aesthetics & Cosmetology Centre',
    '------------------------------------------------------------',
    `Reference ID: ${req.ref}`,
    `Client Name: ${req.name}`,
    `Email Address: ${req.email}`,
    `Contact Number: ${req.phone}`,
    `Preferred Service: ${req.treatment}`,
    `Preferred Date: ${req.date}`,
    `Preferred Time: ${req.time}`,
  ];
  if (req.message) {
    lines.push(`Additional Message: ${req.message}`);
  }
  lines.push(
    '------------------------------------------------------------',
    `Clinic Address: ${CLINIC_INFO.locationFull}`,
  );
  return lines.join('\n');
}

export function buildEmailBookingUrl(req: BookingRequest): string {
  const subject = `SKINOLOGY Appointment Request (${req.ref}) — ${req.treatment} — ${req.name}`;
  const body = formatBookingEmailText(req);
  return `mailto:${CLINIC_INFO.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export const LEGAL_CONTENT: Record<
  'Privacy Policy' | 'Terms and Conditions',
  { lastUpdated: string; intro: string; sections: LegalSection[] }
> = {
  'Privacy Policy': {
    lastUpdated: 'Effective May 2026',
    intro:
      'SKINOLOGY Advanced Aesthetics & Cosmetology Centre (B.G. Vikhe Patil Plaza) respects your privacy and safeguards every personal and clinical detail you share with us.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you request an appointment through our website or WhatsApp (+91 80551 95567), we collect your name, phone number, email address, preferred service category, preferred date/time, and any skin or hair concerns you voluntarily share.',
      },
      {
        heading: '2. How Your Information Is Used',
        body: 'Your details are used solely to coordinate consultations, confirm or reschedule appointments, prepare doctor-led clinical assessments, and share essential pre-care or post-care instructions.',
      },
      {
        heading: '3. Medical Confidentiality & Clinical Photos',
        body: 'Consultation records and treatment histories are maintained strictly for clinical continuity. Before-and-after clinical photographs are taken only for medical progress tracking and are never used for educational or social media display without your explicit written consent.',
      },
      {
        heading: '4. Data Sharing & Direct Communication',
        body: 'SKINOLOGY never sells, rents, or trades client contact information to third parties. Appointment requests are transmitted directly to our clinic email (jayrahane3115@gmail.com) or WhatsApp desk (+91 80551 95567) solely for scheduling and clinical coordination.',
      },
      {
        heading: '5. Your Rights & Contact',
        body: 'You may request access to, correction of, or deletion of your contact records at any time by emailing jayrahane3115@gmail.com or messaging our clinic desk on WhatsApp at +91 80551 95567.',
      },
    ],
  },
  'Terms and Conditions': {
    lastUpdated: 'Effective May 2026',
    intro:
      'By scheduling a consultation or visiting SKINOLOGY Advanced Aesthetics & Cosmetology Centre at B.G. Vikhe Patil Plaza, you agree to the following clinic guidelines and service terms.',
    sections: [
      {
        heading: '1. Ladies-Only Clinic Policy',
        body: 'SKINOLOGY operates exclusively as a ladies-only skincare, cosmetology, and aesthetic centre to ensure maximum comfort, privacy, and a serene clinical experience for all our female clients.',
      },
      {
        heading: '2. Consultation-First Clinical Protocol',
        body: 'All services—including Medical Dermatology, Cosmetology (Medi-Facials & Chemical Peels), Advanced Aesthetics (Botox, Fillers, Anti-Aging), Laser Treatments, and PRP Hair Restoration—are recommended and performed only after an in-person clinical evaluation by our doctor.',
      },
      {
        heading: '3. Appointment Requests, Rescheduling & Cancellations',
        body: 'Online, email, and WhatsApp booking requests remain pending until confirmed by our clinic coordinator. If you need to reschedule or cancel a confirmed slot, please inform us via WhatsApp (+91 80551 95567) at least 12 hours in advance so we can accommodate other clients.',
      },
      {
        heading: '4. Individual Results & Medical Disclosure',
        body: 'Aesthetic and dermatological outcomes vary depending on skin type, hair biology, medical history, and adherence to prescribed post-care. Clients must accurately disclose allergies, ongoing medications, pregnancy, or prior procedures before any treatment.',
      },
      {
        heading: '5. Hygiene, Safety & Jurisdiction',
        body: 'We adhere strictly to clinical sterilization and hygiene protocols for every session and reserve the right to defer a procedure if medically unadvisable on the day of visit. These terms are governed by the applicable laws of Maharashtra, India.',
      },
    ],
  },
};
