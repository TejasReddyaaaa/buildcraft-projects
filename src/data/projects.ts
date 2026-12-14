export type ProjectCategory = 'minor' | 'major';

export type DomainId =
  | 'ai-ml'
  | 'full-stack'
  | 'data-science'
  | 'cybersecurity'
  | 'iot-systems'
  | 'mobile-apps';

export interface ProjectDomain {
  id: DomainId;
  name: string;
  shortName: string;
  bestFor: string;
  description: string;
  deliverablesNote: string;
  techStack: string;
  accentHex: string;
  minorIdeas: string[];
  majorIdeas: string[];
  sampleTopics: string[];
  minorRange: string;
  majorRange: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  domainId: DomainId;
  domainLabel: string;
  priceRange: string;
  stack: string;
  deliveryDays: string;
  summary: string;
  image?: string;
  blueprintCode?: string;
  deliverables: string[];
  idealFor: string;
}

export interface PricingPlan {
  id: 'minor' | 'major';
  name: string;
  priceRange: string;
  negotiableNote: string;
  tagline: string;
  delivery: string;
  recommended?: boolean;
  includes: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface StudentOutcome {
  id: string;
  quote: string;
  name: string;
  role: string;
  institution: string;
  projectType: string;
}

export const CONTACT_EMAIL = 'aat245813@gmail.com';
export const DEFAULT_WHATSAPP_NUMBER = '917650922999';

export const MINOR_PRICE_RANGE = '₹450';
export const MAJOR_PRICE_RANGE = '₹750';

export const CUSTOMER_QUOTATIONS = [
  {
    id: 'quote-hero',
    text: 'Great projects do not just clear your review—they turn your final semester into your strongest career proof.',
    caption: 'Working source code, complete setup guide, and direct viva mentorship.',
  },
  {
    id: 'quote-pricing',
    text: 'Basic Minor projects at ₹450 and Major systems at ₹750—always negotiable based on your exact domain and modules.',
    caption: 'Direct developer support via WhatsApp & Email. Zero social-media clutter.',
  },
  {
    id: 'quote-slot',
    text: 'Do not wait until submission week to debug broken code. Lock your project slot today and present with certainty.',
    caption: 'Fast confirmation within 15 minutes on WhatsApp or aat245813@gmail.com.',
  },
];

export const PROJECT_DOMAINS: ProjectDomain[] = [
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    shortName: 'AI & ML',
    bestFor: 'B.Tech CSE, AI/DS, IT & MCA',
    description:
      'Predictive models, computer vision classifiers, and NLP applications wrapped in clean web interfaces ready for live demonstration.',
    deliverablesNote:
      'Includes trained model weights, dataset, accuracy/confusion-matrix charts & live prediction UI.',
    techStack: 'Python · PyTorch · Scikit-Learn · FastAPI',
    accentHex: '#10B981',
    minorIdeas: [
      'Student Placement & Salary Predictor',
      'Spam Email & Fake Review Classifier',
      'Handwritten Digit & OCR Scanner',
    ],
    majorIdeas: [
      'AI Disease Risk & Symptom Triage System',
      'Deepfake & Fake News Verification Engine',
      'Smart Resume Matcher & Mock Interview Scorer',
    ],
    sampleTopics: [
      'AI Disease Risk & Symptom Triage System',
      'Deepfake & Fake News Verification Engine',
      'Smart Resume Matcher & Mock Interview Scorer',
    ],
    minorRange: MINOR_PRICE_RANGE,
    majorRange: MAJOR_PRICE_RANGE,
  },
  {
    id: 'full-stack',
    name: 'Full-Stack Web Engineering',
    shortName: 'Full-Stack',
    bestFor: 'B.Tech CSE, IT, BCA & B.Sc CS',
    description:
      'End-to-end role-based web applications with secure authentication, relational or NoSQL databases, and responsive admin dashboards.',
    deliverablesNote:
      'Includes frontend + backend source, SQL/MongoDB schema, ER & DFD diagrams, and API walkthrough.',
    techStack: 'React · Node.js · Express · MongoDB / SQL',
    accentHex: '#38BDF8',
    minorIdeas: [
      'College Event & Workshop Registration Portal',
      'Online Library Book Issue & Fine Tracker',
      'Hostel Complaint & Maintenance Desk',
    ],
    majorIdeas: [
      'Smart Campus Attendance & Grade Portal',
      'Multi-Vendor E-Commerce Store & Admin Panel',
      'Hospital Appointment, Billing & EMR Platform',
    ],
    sampleTopics: [
      'Smart Campus Attendance & Grade Portal',
      'Multi-Vendor E-Commerce Store & Admin Panel',
      'Hospital Appointment, Billing & EMR Platform',
    ],
    minorRange: MINOR_PRICE_RANGE,
    majorRange: MAJOR_PRICE_RANGE,
  },
  {
    id: 'data-science',
    name: 'Data Science & Analytics',
    shortName: 'Data Science',
    bestFor: 'AI/DS, CSE, Data Analytics & MBA Tech',
    description:
      'Interactive business intelligence dashboards, time-series forecasting pipelines, and anomaly monitors built on real-world datasets.',
    deliverablesNote:
      'Includes cleaned CSV datasets, EDA notebooks, interactive chart dashboards & exportable reports.',
    techStack: 'Python · Pandas · Plotly · Streamlit / React',
    accentHex: '#2DD4BF',
    minorIdeas: [
      'Personal Budget & Expense Analytics Tracker',
      'IPL / Sports Match Performance Explorer',
      'E-Commerce Sales & KPI Visual Dashboard',
    ],
    majorIdeas: [
      'Credit Card Fraud & Anomaly Detection Suite',
      'Retail Inventory & Demand Forecasting Engine',
      'Urban Air Quality & Traffic Pattern Analyzer',
    ],
    sampleTopics: [
      'Credit Card Fraud & Anomaly Detection Suite',
      'Retail Inventory & Demand Forecasting Engine',
      'Urban Air Quality & Traffic Pattern Analyzer',
    ],
    minorRange: MINOR_PRICE_RANGE,
    majorRange: MAJOR_PRICE_RANGE,
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Cloud',
    shortName: 'Cyber & Cloud',
    bestFor: 'Cybersecurity, Network Engineering & CSE',
    description:
      'Practical security tooling covering phishing detection, encrypted storage, password auditing, and live log anomaly monitoring.',
    deliverablesNote:
      'Includes threat test cases, encryption/JWT workflow diagrams, audit log exporter & viva security notes.',
    techStack: 'Python · Node.js · AES-256 / JWT · Docker',
    accentHex: '#F59E0B',
    minorIdeas: [
      'Real-Time Phishing URL & Domain Scanner',
      'Password Strength & Breach Risk Auditor',
      'Steganography Image Text Encoder Tool',
    ],
    majorIdeas: [
      'Zero-Trust AES Encrypted Cloud File Vault',
      'Network Traffic Intrusion & DDoS Monitor',
      'Role-Hardened Multi-Factor Auth Gateway',
    ],
    sampleTopics: [
      'Zero-Trust AES Encrypted Cloud File Vault',
      'Network Traffic Intrusion & DDoS Monitor',
      'Role-Hardened Multi-Factor Auth Gateway',
    ],
    minorRange: MINOR_PRICE_RANGE,
    majorRange: MAJOR_PRICE_RANGE,
  },
  {
    id: 'iot-systems',
    name: 'IoT & Smart Systems',
    shortName: 'IoT & Smart',
    bestFor: 'ECE, EEE, Mechatronics & IoT Tracks',
    description:
      'Live sensor telemetry monitors and automated alert hubs that run seamlessly with ESP32/Arduino hardware or a built-in live simulator.',
    deliverablesNote:
      'Includes hardware wiring diagram, ESP32/MQTT code, live web telemetry dashboard & built-in simulator mode.',
    techStack: 'ESP32 / MQTT · Node.js · React Telemetry',
    accentHex: '#34D399',
    minorIdeas: [
      'Smart Room Temperature & Humidity Monitor',
      'Automated Streetlight & Motion Energy Saver',
      'Water Tank Level Alert Telemetry Dashboard',
    ],
    majorIdeas: [
      'Smart Agriculture Soil & Auto-Irrigation Hub',
      'Campus Solar & Power Load Monitoring Grid',
      'Smart Parking Slot Detection & Booking System',
    ],
    sampleTopics: [
      'Smart Agriculture Soil & Auto-Irrigation Hub',
      'Campus Solar & Power Load Monitoring Grid',
      'Smart Parking Slot Detection & Booking System',
    ],
    minorRange: MINOR_PRICE_RANGE,
    majorRange: MAJOR_PRICE_RANGE,
  },
  {
    id: 'mobile-apps',
    name: 'Mobile App Development',
    shortName: 'Mobile Apps',
    bestFor: 'B.Tech CSE, IT, BCA & Mobile Computing',
    description:
      'Cross-platform Android & iOS applications with offline storage, real-time notifications, and clean responsive screens ready to demo on your phone.',
    deliverablesNote:
      'Includes full Flutter / React Native source, ready-to-install Android APK, Firebase setup & UI screens.',
    techStack: 'Flutter · React Native · Firebase',
    accentHex: '#60A5FA',
    minorIdeas: [
      'Daily Study Planner & Habit Streak App',
      'Smart Medicine & Water Reminder App',
      'Campus Notice Board & Timetable Viewer',
    ],
    majorIdeas: [
      'Live Campus Bus Tracker & Emergency SOS App',
      'Peer-to-Peer Study Notes & Book Exchange App',
      'Local Service Booking & Technician Finder App',
    ],
    sampleTopics: [
      'Live Campus Bus Tracker & Emergency SOS App',
      'Peer-to-Peer Study Notes & Book Exchange App',
      'Local Service Booking & Technician Finder App',
    ],
    minorRange: MINOR_PRICE_RANGE,
    majorRange: MAJOR_PRICE_RANGE,
  },
];

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanDigits = phoneNumber.replace(/\D/g, '') || DEFAULT_WHATSAPP_NUMBER;
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-attendance-portal',
    title: 'Smart Campus Attendance & Grade Portal',
    category: 'major',
    categoryLabel: 'Major Project',
    domainId: 'full-stack',
    domainLabel: 'Full-Stack Web',
    priceRange: MAJOR_PRICE_RANGE,
    stack: 'React · Node.js · MongoDB',
    deliveryDays: '3–4 Days',
    summary:
      'Role-based student, faculty, and admin portal with QR attendance marking, automated shortage alerts, and downloadable semester grade sheets.',
    image: '/src/assets/images/project_campus_portal_1797082208551.jpg',
    deliverables: [
      'Complete frontend & backend source code',
      'Step-by-step setup guide & live walkthrough',
      'Complete report draft, ER/DFD diagrams & PPT',
      'Direct WhatsApp viva & customization support',
    ],
    idealFor: 'Final-year B.Tech, BCA, and MCA major project reviews',
  },
  {
    id: 'clinic-appointment-system',
    title: 'AI Triage & Clinic Appointment System',
    category: 'major',
    categoryLabel: 'Major Project',
    domainId: 'ai-ml',
    domainLabel: 'AI & Machine Learning',
    priceRange: MAJOR_PRICE_RANGE,
    stack: 'Python · FastAPI · React · Scikit-Learn',
    deliveryDays: '3–5 Days',
    summary:
      'Symptom severity classifier paired with doctor slot booking, patient records, automated token generation, and downloadable PDF reports.',
    image: '/src/assets/images/project_health_booking_1797082206514.jpg',
    deliverables: [
      'Trained ML pipeline + full web dashboard code',
      'Dataset, accuracy metrics & confusion matrix',
      'Architecture diagrams & documentation template',
      '1-on-1 code explanation before your viva',
    ],
    idealFor: 'Final-year CSE, AI/DS, and IT capstone evaluations',
  },
  {
    id: 'personal-expense-analytics',
    title: 'Financial Anomaly & Expense Analytics Suite',
    category: 'minor',
    categoryLabel: 'Basic / Minor',
    domainId: 'data-science',
    domainLabel: 'Data Science',
    priceRange: MINOR_PRICE_RANGE,
    stack: 'Python · React · Interactive Charts',
    deliveryDays: '24–48 Hours',
    summary:
      'Clean spending & anomaly visualization dashboard with monthly forecasting trends, category threshold alerts, and CSV report exports.',
    image: '/src/assets/images/project_smart_analytics_1797082208756.jpg',
    deliverables: [
      'Clean, well-commented working source code',
      '3-minute step-by-step local installation guide',
      'Abstract, synopsis outline & viva Q&A sheet',
      'Direct WhatsApp setup & troubleshooting support',
    ],
    idealFor: 'Basic semester assignments & minor project submissions',
  },
  {
    id: 'commerce-recommendation-engine',
    title: 'Smart E-Commerce Store with Product Recommender',
    category: 'major',
    categoryLabel: 'Major Project',
    domainId: 'full-stack',
    domainLabel: 'Full-Stack Web',
    priceRange: MAJOR_PRICE_RANGE,
    stack: 'React · Node.js · Recommendation Engine',
    deliveryDays: '3–4 Days',
    summary:
      'Modern multi-category online retail system featuring collaborative product recommendations, cart workflows, order history, and admin inventory controls.',
    image: '/src/assets/images/project_commerce_store_1797082209634.jpg',
    deliverables: [
      'Full-stack storefront + admin dashboard source code',
      'Database schema & sample catalog pre-loaded',
      'Complete documentation + presentation slides',
      'End-to-end WhatsApp support until submission',
    ],
    idealFor: 'Final-year software engineering & web major projects',
  },
  {
    id: 'phishing-threat-scanner',
    title: 'Real-Time Phishing URL & Threat Analyzer',
    category: 'minor',
    categoryLabel: 'Basic / Minor',
    domainId: 'cybersecurity',
    domainLabel: 'Cybersecurity & Cloud',
    priceRange: MINOR_PRICE_RANGE,
    stack: 'Python · FastAPI · Security Heuristics',
    deliveryDays: '24–48 Hours',
    summary:
      'Inspects suspicious URLs for lexical patterns, SSL anomalies, and domain spoofing with a clear risk breakdown and downloadable audit log.',
    blueprintCode: 'SEC-450',
    deliverables: [
      'Complete detection engine & clean web UI code',
      'Sample test dataset & setup instructions',
      'Minor project report structure + 20 viva Q&As',
      'Direct WhatsApp support until full demo runs',
    ],
    idealFor: 'Cybersecurity & network lab basic/minor projects',
  },
  {
    id: 'smart-iot-telemetry',
    title: 'IoT Smart Agriculture & Sensor Telemetry Hub',
    category: 'minor',
    categoryLabel: 'Basic / Minor',
    domainId: 'iot-systems',
    domainLabel: 'IoT & Smart Systems',
    priceRange: MINOR_PRICE_RANGE,
    stack: 'MQTT / WebSocket · Node.js · React',
    deliveryDays: '24–48 Hours',
    summary:
      'Live soil moisture, temperature, and automated irrigation threshold dashboard—works with real ESP32 hardware or built-in live sensor simulator.',
    blueprintCode: 'IOT-450',
    deliverables: [
      'Complete dashboard + live hardware/simulator bridge',
      'Circuit wiring guide + local setup instructions',
      'Minor project synopsis & viva preparation notes',
      'Direct WhatsApp guidance for demo day',
    ],
    idealFor: 'ECE, EEE, and IoT specialization basic/minor projects',
  },
  {
    id: 'campus-mobile-companion',
    title: 'Cross-Platform Campus Companion & Bus Tracker',
    category: 'major',
    categoryLabel: 'Major Project',
    domainId: 'mobile-apps',
    domainLabel: 'Mobile Apps',
    priceRange: MAJOR_PRICE_RANGE,
    stack: 'Flutter / React Native · Firebase',
    deliveryDays: '3–5 Days',
    summary:
      'Student mobile application featuring live shuttle schedules, department notices, assignment reminders, and instant faculty contact directories.',
    blueprintCode: 'MOB-750',
    deliverables: [
      'Complete cross-platform mobile source code & APK',
      'Firebase backend setup guide & demo credentials',
      'Full final-year report template & PPT deck',
      '1-on-1 WhatsApp walkthrough & viva prep',
    ],
    idealFor: 'Final-year mobile computing & cross-platform major projects',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'minor',
    name: 'Basic / Minor Projects',
    priceRange: MINOR_PRICE_RANGE,
    negotiableNote: 'Negotiable based on project domain & scope',
    tagline:
      'Clean, submission-ready semester minor builds across any of our 6 domains—complete with setup guide and direct developer help.',
    delivery: 'Delivered in 24–48 hours',
    includes: [
      'Complete working source code matched to your domain',
      'Step-by-step local setup guide & environment checklist',
      'Database schema, datasets, or live simulator included',
      'Abstract, synopsis outline & viva Q&A preparation sheet',
      'Direct WhatsApp & email support until full execution',
    ],
    ctaLabel: 'Book Minor Slot (₹450)',
  },
  {
    id: 'major',
    name: 'Major Projects',
    priceRange: MAJOR_PRICE_RANGE,
    negotiableNote: 'Negotiable based on project domain & modules',
    tagline:
      'Complete final-year capstone systems across AI/ML, Full-Stack, Data Science, Cyber, IoT, or Mobile—end-to-end guided.',
    delivery: 'Delivered in 3–5 days',
    recommended: true,
    includes: [
      'Full-scale major project with multi-module architecture',
      'Custom title, college branding & requested feature tweaks',
      'Complete project report draft, ER/DFD diagrams & PPT deck',
      '1-on-1 live code explanation session before external viva',
      'Priority WhatsApp & email support right through final submission',
    ],
    ctaLabel: 'Book Major Slot (₹750)',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Book Your Slot & Pick a Domain',
    description:
      'Select Basic/Minor (₹450) or Major (₹750), choose your domain, and reserve your slot via WhatsApp or email. Final rates stay negotiable by domain.',
  },
  {
    number: '02.',
    title: 'Preview Live Demo & Finalize Rate',
    description:
      'Within 15 minutes on WhatsApp, we send working demo previews matching your syllabus and agree on a student-friendly price for your modules.',
  },
  {
    number: '03.',
    title: 'Receive Complete Code & Setup Guide',
    description:
      'Get clean, well-structured source files, datasets/databases, documentation templates, and a clear setup guide that runs smoothly on your laptop.',
  },
  {
    number: '04.',
    title: '1-on-1 Viva & Submission Support',
    description:
      'We walk you through the architecture and key code modules over WhatsApp or email so you answer every faculty review question with confidence.',
  },
];

export const STUDENT_OUTCOMES: StudentOutcome[] = [
  {
    id: 'outcome-1',
    quote:
      'Our external viva was five days away and we needed an AI & ML major project that actually ran live. They delivered the AI Triage system at ₹750, walked through every model metric on WhatsApp, and our team earned an A grade.',
    name: 'Rohan Deshmukh',
    role: 'B.Tech CSE Final Year',
    institution: 'Pune Institute of Engineering',
    projectType: 'Major Project · AI & ML · ₹750',
  },
  {
    id: 'outcome-2',
    quote:
      'I booked a Basic Minor project slot for Data Science at ₹450. The setup guide had the analytics dashboard running on my laptop in ten minutes, and the viva sheet covered almost every question my faculty asked.',
    name: 'Ananya Nair',
    role: 'BCA 3rd Year Student',
    institution: 'Christ Nagar College, Bengaluru',
    projectType: 'Basic / Minor · Data Science · ₹450',
  },
  {
    id: 'outcome-3',
    quote:
      'Our team needed an IoT telemetry dashboard with custom sensor alerts. They negotiated a fair student rate for our domain, delivered early, and supported every demo test over WhatsApp before presentation day.',
    name: 'Karthik Reddy',
    role: 'B.Tech ECE Student',
    institution: 'Osmania University Affiliated College',
    projectType: 'Basic / Minor · IoT Systems · ₹450',
  },
];
