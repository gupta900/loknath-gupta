export type Language = 'en' | 'hi';

export interface SkillItem {
  index: string;
  category: 'forklift' | 'inventory' | 'leadership';
  categoryLabel: Record<Language, string>;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface WorkflowStep {
  id: string;
  number: string;
  label: Record<Language, string>;
  short: Record<Language, string>;
  checks: Record<Language, string[]>;
  record: Record<Language, string>;
}

export interface ExperienceItem {
  id: string;
  sector: 'warehouse' | 'forklift' | 'manufacturing';
  sectorLabel: Record<Language, string>;
  period: string;
  role: Record<Language, string>;
  company: string;
  location: Record<Language, string>;
  summary: Record<Language, string>;
  highlights: Record<Language, string[]>;
}

export interface CredentialItem {
  year: string;
  category: 'technical' | 'management' | 'degree';
  categoryLabel: Record<Language, string>;
  title: string;
  institution: string;
}

export const PROFILE = {
  name: 'Loknath Gupta',
  phoneDisplay: '+91 9339563608',
  phoneRaw: '+919339563608',
  whatsappNumber: '919339563608',
  email: 'loknathgp123@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/loknath-gupta-39a852168',
  linkedinDisplay: 'linkedin.com/in/loknath-gupta-39a852168',
  portfolioUrl: 'https://loknath-gupta.netlify.app',
  portfolioDisplay: 'loknath-gupta.netlify.app',
  cvPath: '/assets/aistudio/Loknath_Gupta_Warehouse_Supervisor_CV_With_Photo_ce854dff.pdf',
  cvFileName: 'Loknath_Gupta_Warehouse_Supervisor_CV.pdf',
  portraitPath: '/images/loknath-portrait.jpg',
  dob: '20/09/1982',
  nationality: {
    en: 'Indian',
    hi: 'भारतीय',
  },
  baseLocation: {
    en: 'Kolkata, India',
    hi: 'कोलकाता, भारत',
  },
};

export const UI_COPY = {
  nav: {
    about: { en: 'About', hi: 'परिचय' },
    skills: { en: 'Skills', hi: 'कौशल' },
    experience: { en: 'Experience', hi: 'अनुभव' },
    credentials: { en: 'Credentials', hi: 'योग्यता' },
    contact: { en: 'Contact', hi: 'संपर्क' },
    downloadCv: { en: 'Download CV', hi: 'CV डाउनलोड' },
  },
  hero: {
    kicker: {
      en: 'Warehouse Supervisor · Store In-Charge · Forklift Operations',
      hi: 'वेयरहाउस सुपरवाइज़र · स्टोर इंचार्ज · फोर्कलिफ्ट ऑपरेटर',
    },
    headline: {
      en: 'Disciplined warehouse control, safe forklift handling & accurate dispatch.',
      hi: 'व्यवस्थित वेयरहाउस संचालन, सुरक्षित फोर्कलिफ्ट हैंडलिंग और सटीक डिस्पैच।',
    },
    summary: {
      en: 'Warehouse and operations professional with hands-on experience across raw-material stores, granite loading with cranes and forklifts, spice-production inventory, and shop-floor supervision in India and Uganda.',
      hi: 'भारत और युगांडा में रॉ-मटेरियल स्टोर, क्रेन व फोर्कलिफ्ट से ग्रेनाइट लोडिंग, स्पाइस-प्रोडक्शन इन्वेंटरी और प्रोडक्शन सुपरविज़न का व्यावहारिक अनुभव रखने वाले वेयरहाउस एवं ऑपरेशन्स प्रोफेशनल।',
    },
    primaryCta: {
      en: 'Download Resume PDF',
      hi: 'रिज़्यूमे PDF डाउनलोड करें',
    },
    secondaryCta: {
      en: 'Hire or Contact',
      hi: 'संपर्क करें',
    },
    portraitCaption: {
      en: 'Kolkata, India · Experience across Bengaluru, Kolkata & Kampala, Uganda',
      hi: 'कोलकाता, भारत · बेंगलुरु, कोलकाता एवं कंपाला (युगांडा) का कार्य अनुभव',
    },
    stats: [
      {
        value: '2018–2026',
        label: {
          en: 'Continuous supervision & store tenure',
          hi: 'निरंतर सुपरविज़न एवं स्टोर अनुभव',
        },
      },
      {
        value: '5 Roles',
        label: {
          en: 'Manufacturing, granite, spice & export stores',
          hi: 'मैन्युफैक्चरिंग, ग्रेनाइट, स्पाइस व एक्सपोर्ट स्टोर',
        },
      },
      {
        value: '3 Regions',
        label: {
          en: 'Kampala (Uganda), Bengaluru & Kolkata',
          hi: 'कंपाला (युगांडा), बेंगलुरु एवं कोलकाता',
        },
      },
      {
        value: '3 Languages',
        label: {
          en: 'Hindi (Native) · English · German (A1)',
          hi: 'हिंदी (मातृभाषा) · अंग्रेज़ी · जर्मन (A1)',
        },
      },
    ],
  },
  marquee: {
    en: [
      'FIFO Stock Control',
      'Forklift & Crane Handling',
      'Inward & Outward Registers',
      'Physical Stock Reconciliation',
      'Safe Stacking & Load Placement',
      'Dispatch & Transit Documentation',
      'SAP MM Training',
      'Workforce Coordination',
    ],
    hi: [
      'FIFO स्टॉक कंट्रोल',
      'फोर्कलिफ्ट एवं क्रेन हैंडलिंग',
      'इनवर्ड व आउटवर्ड रजिस्टर',
      'फिज़िकल स्टॉक मिलान',
      'सुरक्षित स्टैकिंग एवं लोड प्लेसमेंट',
      'डिस्पैच व ट्रांज़िट डॉक्यूमेंटेशन',
      'SAP MM प्रशिक्षण',
      'टीम समन्वय',
    ],
  },
  workflow: {
    kicker: {
      en: 'Daily Operations Discipline',
      hi: 'दैनिक कार्यप्रणाली',
    },
    heading: {
      en: 'Floor workflow from receiving bay to dispatched truck.',
      hi: 'रिसीविंग बे से डिस्पैच ट्रक तक का कार्य-प्रवाह।',
    },
    sub: {
      en: 'Select any stage below to review the safety checks, stacking standards, and records maintained on every shift.',
      hi: 'हर शिफ्ट में अपनाए जाने वाले सुरक्षा नियम, स्टैकिंग मानक और रिकॉर्ड देखने के लिए किसी भी चरण पर क्लिक करें।',
    },
    recordLabel: {
      en: 'Record maintained',
      hi: 'रखे जाने वाले रिकॉर्ड',
    },
  },
  skills: {
    kicker: { en: 'Core Capabilities', hi: 'मुख्य दक्षताएँ' },
    heading: {
      en: 'Built for high-accuracy stores and safe heavy handling.',
      hi: 'सटीक स्टोर रिकॉर्ड और सुरक्षित मटेरियल हैंडलिंग।',
    },
    filters: {
      all: { en: 'All Capabilities', hi: 'सभी कौशल' },
      forklift: { en: 'Forklift & Dispatch', hi: 'फोर्कलिफ्ट व डिस्पैच' },
      inventory: { en: 'Inventory & Stores', hi: 'इन्वेंटरी व स्टोर' },
      leadership: { en: 'Leadership & Tools', hi: 'नेतृत्व व टूल्स' },
    },
  },
  experience: {
    kicker: { en: 'Career History', hi: 'कार्य अनुभव' },
    heading: {
      en: 'Five operational roles across India and East Africa.',
      hi: 'भारत और पूर्वी अफ्रीका में पाँच प्रमुख भूमिकाएँ।',
    },
    filters: {
      all: { en: 'All Roles', hi: 'सभी भूमिकाएँ' },
      warehouse: { en: 'Warehouse & Store', hi: 'वेयरहाउस व स्टोर' },
      forklift: { en: 'Forklift & Granite', hi: 'फोर्कलिफ्ट व ग्रेनाइट' },
      manufacturing: { en: 'Manufacturing', hi: 'मैन्युफैक्चरिंग' },
    },
    viewDetails: { en: 'View Role Summary', hi: 'विस्तार से देखें' },
    close: { en: 'Close', hi: 'बंद करें' },
  },
  credentials: {
    kicker: { en: 'Education & Certifications', hi: 'शिक्षा एवं प्रमाण-पत्र' },
    heading: {
      en: 'ERP training, postgraduate degrees, and practical credentials.',
      hi: 'ERP प्रशिक्षण, स्नातकोत्तर डिग्री और व्यावसायिक प्रमाण-पत्र।',
    },
    filters: {
      all: { en: 'All Credentials', hi: 'सभी योग्यताएँ' },
      technical: { en: 'Technical & ERP', hi: 'तकनीकी व ERP' },
      management: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
      degree: { en: 'Academic Degrees', hi: 'शैक्षणिक डिग्री' },
    },
    languagesTitle: { en: 'Languages & Personal Profile', hi: 'भाषाएँ एवं व्यक्तिगत विवरण' },
    slideshow: {
      title: { en: 'Certificate Slideshow', hi: 'प्रमाण-पत्र स्लाइडशो' },
      play: { en: 'Auto-play', hi: 'ऑटो-प्ले' },
      pause: { en: 'Pause', hi: 'रोकें' },
      viewLarge: { en: 'Full View', hi: 'बड़ा देखें' },
      prev: { en: 'Previous certificate', hi: 'पिछला प्रमाण-पत्र' },
      next: { en: 'Next certificate', hi: 'अगला प्रमाण-पत्र' },
      addScan: { en: 'Preview Scan', hi: 'फोटो जोड़ें' },
      removeScan: { en: 'Remove Photo', hi: 'फोटो हटाएँ' },
      addCustom: { en: 'Add Certificate', hi: 'नया सर्टिफिकेट' },
      awardedTo: { en: 'Awarded to', hi: 'प्रदत्त' },
      issuedBy: { en: 'Issued by', hi: 'संस्थान' },
      scanHint: {
        en: 'Use “Preview Scan” or “Add Certificate” to preview your certificate photos here in this browser.',
        hi: 'यहाँ अपने सर्टिफिकेट की फोटो देखने के लिए “फोटो जोड़ें” या “नया सर्टिफिकेट” बटन उपयोग करें।',
      },
      recordSummary: {
        en: 'Credential record from CV',
        hi: 'CV से दर्ज प्रमाण-पत्र विवरण',
      },
    },
  },
  contact: {
    kicker: { en: 'Direct Hiring Contact', hi: 'सीधा संपर्क' },
    heading: {
      en: 'Ready for warehouse supervision & forklift operations roles.',
      hi: 'वेयरहाउस सुपरवाइज़र और फोर्कलिफ्ट ऑपरेटर पद के लिए उपलब्ध।',
    },
    lead: {
      en: 'Available for discussion regarding permanent supervision, store in-charge, or material handling roles in India or overseas.',
      hi: 'भारत या विदेश में वेयरहाउस सुपरवाइज़र, स्टोर इंचार्ज या फोर्कलिफ्ट मटेरियल हैंडलिंग भूमिकाओं के लिए सीधे संपर्क करें।',
    },
    formTitle: { en: 'Send a direct inquiry', hi: 'सीधा संदेश भेजें' },
    formSub: {
      en: 'Opens your email client or WhatsApp with a pre-filled hiring message — free and instant.',
      hi: 'यह आपके ईमेल या व्हाट्सऐप में तैयार संदेश खोल देता है — तुरंत और निःशुल्क।',
    },
    sendEmail: { en: 'Send via Email', hi: 'ईमेल से भेजें' },
    sendWhatsapp: { en: 'Send via WhatsApp', hi: 'व्हाट्सऐप से भेजें' },
    copyMessage: { en: 'Copy Message', hi: 'संदेश कॉपी करें' },
  },
};

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: 'receiving',
    number: '01',
    label: { en: 'Receiving & Inspection', hi: 'माल प्राप्ति एवं जाँच' },
    short: { en: 'Count, check quality, verify paperwork', hi: 'गिनती, गुणवत्ता जाँच और दस्तावेज़ मिलान' },
    checks: {
      en: [
        'Cross-check delivered raw materials, packaging supplies, or finished goods against challan and purchase documents.',
        'Inspect physical condition, batch dates, moisture or breakage, and log shortages immediately.',
        'Coordinate safe unloading clearance with drivers, helpers, and equipment operators.',
      ],
      hi: [
        'प्राप्त रॉ-मटेरियल, पैकेजिंग सामग्री और तैयार माल का चालान व दस्तावेज़ों से मिलान।',
        'सामान की स्थिति, बैच डेट, टूट-फूट या कमी की जाँच कर तुरंत रिपोर्टिंग।',
        'ड्राइवर, हेल्पर और ऑपरेटर के साथ सुरक्षित अनलोडिंग समन्वय।',
      ],
    },
    record: { en: 'Inward Register & Short/Damage Report', hi: 'इनवर्ड रजिस्टर एवं शॉर्टेज रिपोर्ट' },
  },
  {
    id: 'putaway',
    number: '02',
    label: { en: 'FIFO Putaway & Storage', hi: 'FIFO स्टोरेज एवं स्थान' },
    short: { en: 'Orderly bays, hygiene & easy retrieval', hi: 'व्यवस्थित लोकेशन, स्वच्छता और आसान निकासी' },
    checks: {
      en: [
        'Assign clear rack, floor, or yard locations to speed up picking and reduce misplacement.',
        'Rotate older batches forward following strict FIFO and hygiene guidelines for spice and packaging stores.',
        'Maintain clear aisles, housekeeping, and dry, well-ventilated storage conditions.',
      ],
      hi: [
        'आसान पिकिंग और सही पहचान के लिए स्पष्ट रैक, फ्लोर या यार्ड लोकेशन तय करना।',
        'स्पाइस व पैकेजिंग स्टोर में FIFO और स्वच्छता नियमों का सख्ती से पालन।',
        'गलियारे (आइल) खाली रखना, साफ़-सफ़ाई और सुरक्षित स्टोरेज मानक।',
      ],
    },
    record: { en: 'Stock Location Map & Housekeeping Log', hi: 'स्टॉक लोकेशन शीट एवं हाउसकीपिंग लॉग' },
  },
  {
    id: 'handling',
    number: '03',
    label: { en: 'Forklift & Crane Handling', hi: 'फोर्कलिफ्ट व क्रेन हैंडलिंग' },
    short: { en: 'Balanced loads & safe stacking', hi: 'संतुलित लोड और सुरक्षित स्टैकिंग' },
    checks: {
      en: [
        'Verify load center, pallet integrity, sling placement, and clearance before lifting granite slabs, blocks, or heavy pallets.',
        'Coordinate ground spotters and operators during loading and unloading maneuvers.',
        'Enforce safe stacking height limits to protect materials and shop-floor staff.',
      ],
      hi: [
        'ग्रेनाइट स्लैब, ब्लॉक या भारी पैलेट उठाने से पहले लोड संतुलन, पैलेट और रास्ते की जाँच।',
        'लोडिंग-अनलोडिंग के समय स्पॉटर और ऑपरेटरों के बीच स्पष्ट समन्वय।',
        'सामग्री और कर्मचारियों की सुरक्षा के लिए सुरक्षित स्टैकिंग सीमा का पालन।',
      ],
    },
    record: { en: 'Safe Handling & Load Placement Check', hi: 'सेफ हैंडलिंग व लोड प्लेसमेंट जाँच' },
  },
  {
    id: 'reconcile',
    number: '04',
    label: { en: 'Stock Reconciliation', hi: 'फिज़िकल स्टॉक मिलान' },
    short: { en: 'Physical counts vs register balances', hi: 'रजिस्टर और वास्तविक स्टॉक का मिलान' },
    checks: {
      en: [
        'Conduct routine physical stock counts and verify quantities against inward/outward registers.',
        'Investigate and report variances, shortages, or slow-moving stock to prevent production stoppages.',
        'Maintain daily MS Excel summaries and structured operational updates for management.',
      ],
      hi: [
        'नियमित फिज़िकल काउंटिंग कर इनवर्ड/आउटवर्ड रजिस्टर से वास्तविक मात्रा का मिलान।',
        'कमी या अंतर की तुरंत पहचान व रिपोर्टिंग ताकि प्रोडक्शन न रुके।',
        'मैनेजमेंट के लिए दैनिक MS Excel और ऑपरेशन्स रिपोर्ट तैयार करना।',
      ],
    },
    record: { en: 'Daily Stock Reconciliation & Excel Report', hi: 'दैनिक स्टॉक मिलान व Excel रिपोर्ट' },
  },
  {
    id: 'dispatch',
    number: '05',
    label: { en: 'Verified Dispatch', hi: 'सत्यापित डिस्पैच' },
    short: { en: 'Pick accuracy, securing & handover', hi: 'सही पिकिंग, लोड सुरक्षा और हैंडओवर' },
    checks: {
      en: [
        'Match picked quantities, batch numbers, and destination labels against dispatch orders.',
        'Check load placement, blocking, and vehicle readiness prior to release.',
        'Verify transit documentation and coordinate smooth handover with dispatch and transport teams.',
      ],
      hi: [
        'डिस्पैच ऑर्डर के अनुसार पिकिंग मात्रा, बैच नंबर और लेबल की अंतिम पुष्टि।',
        'गाड़ी रवाना होने से पहले लोड प्लेसमेंट और वाहन सुरक्षा की जाँच।',
        'ट्रांज़िट दस्तावेज़ सत्यापित कर ट्रांसपोर्ट टीम के साथ सही हैंडओवर।',
      ],
    },
    record: { en: 'Outward Register & Transit Handover Sheet', hi: 'आउटवर्ड रजिस्टर व ट्रांज़िट हैंडओवर' },
  },
];

export const SKILLS: SkillItem[] = [
  {
    index: '01',
    category: 'forklift',
    categoryLabel: { en: 'Forklift & Dispatch', hi: 'फोर्कलिफ्ट व डिस्पैच' },
    title: { en: 'Forklift & Crane Material Handling', hi: 'फोर्कलिफ्ट एवं क्रेन मटेरियल हैंडलिंग' },
    description: {
      en: 'Hands-on support in safe handling of granite slabs, blocks, and palletized loads using forklifts and cranes with load placement checks.',
      hi: 'ग्रेनाइट स्लैब, ब्लॉक और पैलेट लोड की फोर्कलिफ्ट व क्रेन द्वारा सुरक्षित हैंडलिंग और लोड प्लेसमेंट जाँच।',
    },
  },
  {
    index: '02',
    category: 'inventory',
    categoryLabel: { en: 'Inventory & Stores', hi: 'इन्वेंटरी व स्टोर' },
    title: { en: 'Warehouse & Store Operations', hi: 'वेयरहाउस एवं स्टोर संचालन' },
    description: {
      en: 'End-to-end control of raw materials, packaging supplies, and finished goods covering receiving, issuing, location marking, and picking.',
      hi: 'रॉ-मटेरियल, पैकेजिंग सामग्री और तैयार माल की प्राप्ति, इश्यूइंग, लोकेशन और पिकिंग का पूर्ण प्रबंधन।',
    },
  },
  {
    index: '03',
    category: 'inventory',
    categoryLabel: { en: 'Inventory & Stores', hi: 'इन्वेंटरी व स्टोर' },
    title: { en: 'FIFO & Stock Reconciliation', hi: 'FIFO एवं स्टॉक मिलान' },
    description: {
      en: 'Routine physical stock counts reconciled against inward/outward registers, FIFO rotation, and timely discrepancy reporting.',
      hi: 'इनवर्ड/आउटवर्ड रजिस्टर के साथ नियमित फिज़िकल काउंट, FIFO पालन और किसी भी अंतर की समय पर रिपोर्टिंग।',
    },
  },
  {
    index: '04',
    category: 'forklift',
    categoryLabel: { en: 'Forklift & Dispatch', hi: 'फोर्कलिफ्ट व डिस्पैच' },
    title: { en: 'Loading, Unloading & Dispatch', hi: 'लोडिंग, अनलोडिंग व डिस्पैच' },
    description: {
      en: 'Coordinating helpers, equipment operators, and dispatch teams while verifying transit documentation and vehicle handover.',
      hi: 'ट्रांज़िट दस्तावेज़ों की जाँच और हैंडओवर के साथ लोडिंग, अनलोडिंग एवं डिस्पैच टीम का समन्वय।',
    },
  },
  {
    index: '05',
    category: 'forklift',
    categoryLabel: { en: 'Forklift & Dispatch', hi: 'फोर्कलिफ्ट व डिस्पैच' },
    title: { en: 'Safe Stacking & Space Utilization', hi: 'सुरक्षित स्टैकिंग व स्थान उपयोग' },
    description: {
      en: 'Organizing floor layouts and rack locations for safe stacking heights, quick retrieval, housekeeping, and accident-free movement.',
      hi: 'तेज़ निकासी, हाउसकीपिंग और सुरक्षित स्टैकिंग के लिए वेयरहाउस स्थान का सुनियोजित उपयोग।',
    },
  },
  {
    index: '06',
    category: 'inventory',
    categoryLabel: { en: 'Inventory & Stores', hi: 'इन्वेंटरी व स्टोर' },
    title: { en: 'Quality Checks & Hygiene Standards', hi: 'गुणवत्ता जाँच एवं स्वच्छता मानक' },
    description: {
      en: 'Preserving material integrity in spice-production and export stores through incoming inspection, cleanliness, and storage discipline.',
      hi: 'स्पाइस-प्रोडक्शन और एक्सपोर्ट स्टोर में साफ़-सफ़ाई, जाँच और सही भंडारण से सामग्री की गुणवत्ता सुरक्षा।',
    },
  },
  {
    index: '07',
    category: 'leadership',
    categoryLabel: { en: 'Leadership & Tools', hi: 'नेतृत्व व टूल्स' },
    title: { en: 'Production & Workforce Supervision', hi: 'प्रोडक्शन एवं टीम सुपरविज़न' },
    description: {
      en: 'Task allocation across shift workers, monitoring output and material flow, and bridging communication between stores and production.',
      hi: 'शिफ्ट कर्मचारियों को कार्य आवंटन, आउटपुट निगरानी और स्टोर व प्रोडक्शन टीम के बीच सुचारु तालमेल।',
    },
  },
  {
    index: '08',
    category: 'leadership',
    categoryLabel: { en: 'Leadership & Tools', hi: 'नेतृत्व व टूल्स' },
    title: { en: 'SAP MM, MS Excel & Daily Reports', hi: 'SAP MM, MS Excel एवं दैनिक रिपोर्ट' },
    description: {
      en: 'SAP MM trained (Cloud Learn) with proficient daily operational reporting, register tracking, and documentation in MS Excel and MS Word.',
      hi: 'SAP MM (Cloud Learn) प्रशिक्षित तथा MS Excel व MS Word में दैनिक ऑपरेशनल रिपोर्टिंग और डॉक्यूमेंटेशन।',
    },
  },
  {
    index: '09',
    category: 'leadership',
    categoryLabel: { en: 'Leadership & Tools', hi: 'नेतृत्व व टूल्स' },
    title: { en: 'Visual Signage & Documentation', hi: 'विज़ुअल साइनेज व डॉक्यूमेंटेशन' },
    description: {
      en: 'Trained in Adobe Photoshop & Illustrator to create clear bay labels, safety reminders, and structured operational handouts.',
      hi: 'Adobe Photoshop एवं Illustrator के ज्ञान से स्पष्ट लोकेशन लेबल, सुरक्षा बोर्ड और दस्तावेज़ तैयार करने की क्षमता।',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'a-one',
    sector: 'warehouse',
    sectorLabel: { en: 'Warehouse & Store', hi: 'वेयरहाउस व स्टोर' },
    period: '2025 – 2026',
    role: { en: 'Warehouse Manager', hi: 'वेयरहाउस मैनेजर' },
    company: 'A One Manufacturing Industries Limited',
    location: { en: 'Kampala, Uganda', hi: 'कंपाला, युगांडा' },
    summary: {
      en: 'Led daily warehouse operations for raw materials, packaging supplies, and finished goods in an international manufacturing facility.',
      hi: 'अंतरराष्ट्रीय मैन्युफैक्चरिंग यूनिट में रॉ-मटेरियल, पैकेजिंग और तैयार माल के दैनिक वेयरहाउस संचालन का नेतृत्व।',
    },
    highlights: {
      en: [
        'Coordinated daily warehouse activities for raw materials, packaging supplies, and finished goods.',
        'Organized receiving, storage, picking, and dispatch while maintaining clear stock records and orderly locations.',
        'Assigned tasks to warehouse workers and monitored safe handling, housekeeping, and space utilization.',
        'Worked with production and dispatch teams to support timely material availability and shipment preparation.',
      ],
      hi: [
        'रॉ-मटेरियल, पैकेजिंग सामग्री और तैयार माल से जुड़ी दैनिक वेयरहाउस गतिविधियों का समन्वय।',
        'स्पष्ट स्टॉक रिकॉर्ड और व्यवस्थित लोकेशन के साथ रिसीविंग, स्टोरेज, पिकिंग और डिस्पैच की व्यवस्था।',
        'कर्मचारियों को कार्य सौंपकर सुरक्षित हैंडलिंग, हाउसकीपिंग और स्थान उपयोग की निगरानी।',
        'समय पर सामग्री उपलब्धता और शिपमेंट तैयारी के लिए प्रोडक्शन व डिस्पैच टीमों के साथ तालमेल।',
      ],
    },
  },
  {
    id: 'sharma-spice',
    sector: 'warehouse',
    sectorLabel: { en: 'Warehouse & Store', hi: 'वेयरहाउस व स्टोर' },
    period: '08/2023 – 05/2026',
    role: { en: 'Store In-Charge', hi: 'स्टोर इंचार्ज' },
    company: 'Sharma Spice / Ashok Prakash Sharma & Subodh Prakash Sharma',
    location: { en: 'Kolkata, India', hi: 'कोलकाता, भारत' },
    summary: {
      en: 'Controlled raw-material and finished-product inventory for spice production with strict FIFO, hygiene, and register accuracy.',
      hi: 'स्पाइस प्रोडक्शन के लिए FIFO, स्वच्छता और सटीक रजिस्टर रिकॉर्ड के साथ रॉ-मटेरियल व तैयार माल स्टोर का नियंत्रण।',
    },
    highlights: {
      en: [
        'Controlled raw-material and finished-product stocks for spice production, including receiving, issuing, and storage.',
        'Updated inward/outward registers, checked physical stock against records, and reported shortages or discrepancies.',
        'Followed FIFO, cleanliness, and hygiene practices to help preserve material quality.',
        'Coordinated material requirements with production and dispatch teams to prevent avoidable delays.',
      ],
      hi: [
        'स्पाइस प्रोडक्शन के लिए रॉ-मटेरियल व फिनिश्ड स्टॉक की रिसीविंग, इश्यूइंग और स्टोरेज का नियंत्रण।',
        'इनवर्ड/आउटवर्ड रजिस्टर अपडेट करना, फिज़िकल स्टॉक का रिकॉर्ड से मिलान और कमी की रिपोर्टिंग।',
        'सामग्री की गुणवत्ता बनाए रखने हेतु FIFO, साफ़-सफ़ाई और स्वच्छता नियमों का पालन।',
        'अनावश्यक देरी रोकने के लिए प्रोडक्शन और डिस्पैच टीमों के साथ सामग्री आवश्यकताओं का समन्वय।',
      ],
    },
  },
  {
    id: 'ganpati-export',
    sector: 'warehouse',
    sectorLabel: { en: 'Warehouse & Store', hi: 'वेयरहाउस व स्टोर' },
    period: '06/2022 – 06/2023',
    role: { en: 'Warehouse Operations Supervisor', hi: 'वेयरहाउस ऑपरेशन्स सुपरवाइज़र' },
    company: 'Ganpati Export Pvt. Ltd.',
    location: { en: 'India', hi: 'भारत' },
    summary: {
      en: 'Supervised warehouse space layout, stock accuracy counts, safe stacking, and export dispatch documentation.',
      hi: 'वेयरहाउस लेआउट, स्टॉक सटीकता काउंट, सुरक्षित स्टैकिंग और डिस्पैच डॉक्यूमेंटेशन का सुपरविज़न।',
    },
    highlights: {
      en: [
        'Organized warehouse space and stock locations for goods, with attention to safe stacking and easy retrieval.',
        'Monitored stock movement, physical counts, and warehouse documentation to support inventory accuracy.',
        'Coordinated with dispatch and internal teams to prepare materials for timely movement.',
      ],
      hi: [
        'सुरक्षित स्टैकिंग और आसान निकासी के लिए वेयरहाउस स्थान व स्टॉक लोकेशन का आयोजन।',
        'इन्वेंटरी सटीकता हेतु स्टॉक मूवमेंट, फिज़िकल काउंट और वेयरहाउस डॉक्यूमेंटेशन की निगरानी।',
        'समय पर सामग्री मूवमेंट के लिए डिस्पैच और आंतरिक टीमों के साथ समन्वय।',
      ],
    },
  },
  {
    id: 'rashi-dispatch',
    sector: 'forklift',
    sectorLabel: { en: 'Forklift & Granite', hi: 'फोर्कलिफ्ट व ग्रेनाइट' },
    period: '05/2021 – 05/2022',
    role: { en: 'Loading & Dispatch Team Supervisor', hi: 'लोडिंग एवं डिस्पैच टीम सुपरवाइज़र' },
    company: 'Rashi Granite Exports India Pvt. Ltd.',
    location: { en: 'Bengaluru, India', hi: 'बेंगलुरु, भारत' },
    summary: {
      en: 'Directed heavy granite slab and block loading using cranes and forklifts, verifying load placement and transit paperwork.',
      hi: 'क्रेन और फोर्कलिफ्ट से भारी ग्रेनाइट स्लैब व ब्लॉक लोडिंग का निर्देशन, लोड प्लेसमेंट और ट्रांज़िट दस्तावेज़ों का सत्यापन।',
    },
    highlights: {
      en: [
        'Directed loading and unloading of granite slabs and blocks, coordinating workers and equipment operators.',
        'Supported safe handling using cranes and forklifts, with checks on load placement and movement procedures.',
        'Verified dispatch details and transit documentation and coordinated handover with dispatch teams.',
      ],
      hi: [
        'कर्मचारियों और उपकरण ऑपरेटरों के समन्वय से ग्रेनाइट स्लैब व ब्लॉक की लोडिंग-अनलोडिंग का निर्देशन।',
        'क्रेन और फोर्कलिफ्ट के माध्यम से सुरक्षित हैंडलिंग, लोड प्लेसमेंट और मूवमेंट प्रक्रियाओं की जाँच।',
        'डिस्पैच विवरण और ट्रांज़िट डॉक्यूमेंटेशन का सत्यापन एवं डिस्पैच टीम के साथ हैंडओवर।',
      ],
    },
  },
  {
    id: 'rashi-mfg',
    sector: 'manufacturing',
    sectorLabel: { en: 'Manufacturing', hi: 'मैन्युफैक्चरिंग' },
    period: '04/2018 – 04/2021',
    role: { en: 'Manufacturing Supervisor', hi: 'मैन्युफैक्चरिंग सुपरवाइज़र' },
    company: 'Rashi Granite Exports India Pvt. Ltd.',
    location: { en: 'Bengaluru, India', hi: 'बेंगलुरु, भारत' },
    summary: {
      en: 'Supervised granite cutting and polishing shop-floor operations, work allocation, product quality, and daily production reports.',
      hi: 'ग्रेनाइट कटिंग एवं पॉलिशिंग शॉप-फ्लोर, कार्य आवंटन, उत्पाद गुणवत्ता और दैनिक प्रोडक्शन रिपोर्ट का सुपरविज़न।',
    },
    highlights: {
      en: [
        'Supervised granite cutting and polishing activities and coordinated work allocation across production staff.',
        'Monitored output, material flow, and product quality against operational requirements.',
        'Prepared daily production updates and supported safe, organized shop-floor operations.',
      ],
      hi: [
        'ग्रेनाइट कटिंग और पॉलिशिंग गतिविधियों का सुपरविज़न एवं प्रोडक्शन स्टाफ में कार्य आवंटन।',
        'आउटपुट, मटेरियल फ्लो और उत्पाद गुणवत्ता की मानकों के अनुरूप निगरानी।',
        'दैनिक प्रोडक्शन अपडेट तैयार करना और सुरक्षित, व्यवस्थित शॉप-फ्लोर संचालन में सहयोग।',
      ],
    },
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    year: '2024',
    category: 'technical',
    categoryLabel: { en: 'Technical & ERP', hi: 'तकनीकी व ERP' },
    title: 'SAP MM',
    institution: 'Cloud Learn',
  },
  {
    year: '2023',
    category: 'management',
    categoryLabel: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
    title: 'TEFL',
    institution: 'TEFL Org, United Kingdom (Online)',
  },
  {
    year: '2023',
    category: 'management',
    categoryLabel: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
    title: 'Business English',
    institution: 'CMCM, Singapore (Online)',
  },
  {
    year: '2022–2023',
    category: 'technical',
    categoryLabel: { en: 'Technical & ERP', hi: 'तकनीकी व ERP' },
    title: 'MERN Stack Developer',
    institution: 'Acesoftech Academy',
  },
  {
    year: '2022–2023',
    category: 'management',
    categoryLabel: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
    title: 'Pre-Primary Teacher Training',
    institution: 'APTTI',
  },
  {
    year: '2022',
    category: 'management',
    categoryLabel: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
    title: 'Customer Relationship Management (CRM)',
    institution: 'CMCM, Singapore (Online)',
  },
  {
    year: '2022',
    category: 'degree',
    categoryLabel: { en: 'Academic Degree', hi: 'शैक्षणिक डिग्री' },
    title: 'M.A. English',
    institution: 'Swami Vivekananda Subharti University',
  },
  {
    year: '2018',
    category: 'technical',
    categoryLabel: { en: 'Technical & ERP', hi: 'तकनीकी व ERP' },
    title: 'Graphic Design: Adobe Photoshop & Adobe Illustrator',
    institution: 'Micro Pro',
  },
  {
    year: '2016–2018',
    category: 'degree',
    categoryLabel: { en: 'Academic Degree', hi: 'शैक्षणिक डिग्री' },
    title: 'M.A. History',
    institution: 'Swami Vivekananda Subharti University',
  },
  {
    year: '2015',
    category: 'management',
    categoryLabel: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
    title: 'German Communicative Course, A1 Level',
    institution: 'Ramakrishna Mission',
  },
  {
    year: '2011',
    category: 'management',
    categoryLabel: { en: 'Management & Comms', hi: 'प्रबंधन व संवाद' },
    title: 'Aviation & Hospitality Management',
    institution: 'IIAP',
  },
];
