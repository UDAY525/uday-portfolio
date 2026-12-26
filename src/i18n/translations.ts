export type LangCode = 'en' | 'hi' | 'te' | 'es' | 'fr' | 'de' | 'ja' | 'zh' | 'pt' | 'ar'

export interface LanguageMeta {
  code: LangCode
  short: string
  nativeName: string
  englishName: string
  dir?: 'ltr' | 'rtl'
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', short: 'EN', nativeName: 'English', englishName: 'English' },
  { code: 'hi', short: 'HI', nativeName: 'हिन्दी', englishName: 'Hindi' },
  { code: 'te', short: 'TE', nativeName: 'తెలుగు', englishName: 'Telugu' },
  { code: 'es', short: 'ES', nativeName: 'Español', englishName: 'Spanish' },
  { code: 'fr', short: 'FR', nativeName: 'Français', englishName: 'French' },
  { code: 'de', short: 'DE', nativeName: 'Deutsch', englishName: 'German' },
  { code: 'ja', short: 'JA', nativeName: '日本語', englishName: 'Japanese' },
  { code: 'zh', short: 'ZH', nativeName: '中文', englishName: 'Chinese' },
  { code: 'pt', short: 'PT', nativeName: 'Português', englishName: 'Portuguese' },
  { code: 'ar', short: 'AR', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
]

export interface TranslationDict {
  nav: {
    identity: string
    experience: string
    projects: string
    stack: string
    contact: string
    resume: string
    dropMail: string
    audioOn: string
    mute: string
    mailMe: string
  }
  hero: {
    nextVibe: string
    viewArmory: string
    scrollExplore: string
    keepScrolling: string
    rail: [string, string, string, string, string]
    slides: {
      prefix: string
      title: string
      subtitle: string
    }[]
  }
  stats: {
    leetcode: string
    features: string
    conversion: string
    cgpa: string
    view: string
  }
  experience: {
    badge: string
    titleA: string
    titleB: string
    subtitle: string
  }
  projects: {
    badge: string
    titleA: string
    titleB: string
    subtitle: string
    allRepos: string
    filters: {
      all: string
      fullStack: string
      backendAi: string
      realtimeTools: string
    }
    code: string
    live: string
    inspect: string
    modalStack: string
    viewSource: string
    openDemo: string
  }
  stack: {
    badge: string
    titleA: string
    titleB: string
    subtitle: string
    core: string
    proficient: string
    working: string
  }
  contact: {
    badge: string
    titleA: string
    titleB: string
    subtitle: string
    primaryDispatch: string
    emailLabel: string
    openMailApp: string
    copyEmail: string
    copied: string
    composerTag: string
    ready: string
    sendTitle: string
    sendSub: string
    nameLabel: string
    emailInputLabel: string
    subjectLabel: string
    messageLabel: string
    launchBtn: string
    draftOpened: string
  }
  footer: {
    builtWith: string
    backToTop: string
  }
}

const EN: TranslationDict = {
  nav: {
    identity: 'IDENTITY',
    experience: 'EXPERIENCE',
    projects: 'PROJECTS',
    stack: 'TECH STACK',
    contact: 'CONTACT',
    resume: 'RESUME',
    dropMail: 'DROP MAIL',
    audioOn: 'AUDIO ON',
    mute: 'SOUND',
    mailMe: 'MAIL ME',
  },
  hero: {
    nextVibe: 'NEXT VIBE',
    viewArmory: 'VIEW ARMORY',
    scrollExplore: 'SCROLL TO EXPLORE',
    keepScrolling: 'KEEP SCROLLING',
    rail: ['UDAY', 'SOFTWARE', 'FULL-STACK', 'BACKEND', 'AI ENG'],
    slides: [
      { prefix: 'I AM', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Platform Engineer at Mattel Technologies · NIT Silchar (9.39 CGPA)' },
      { prefix: 'I AM A', title: 'SOFTWARE ENGINEER', subtitle: 'Reverse-engineering mission-critical systems, taming high-concurrency flash sales, and shipping resilient code.' },
      { prefix: 'I AM A', title: 'FULL-STACK ENGINEER', subtitle: 'Owning the entire arc from database schema and cloud infrastructure to SEO-optimized SSR interfaces that convert.' },
      { prefix: 'I AM A', title: 'BACKEND ENGINEER', subtitle: 'Engineering GraphQL federation layers, REST APIs, webhooks, Kafka/RabbitMQ pipelines, and Redis caching.' },
      { prefix: 'I AM AN', title: 'AI ENGINEER', subtitle: 'Building agentic AI workflows, LLM-powered automation pipelines, event-driven triage systems, and intelligent tooling.' },
    ],
  },
  stats: {
    leetcode: 'LeetCode Solved',
    features: 'Features Shipped',
    conversion: 'Conversion Lift',
    cgpa: 'CGPA / 10',
    view: 'VIEW',
  },
  experience: {
    badge: '02 // EXPERIENCE TIMELINE',
    titleA: 'Mission',
    titleB: 'Flight Log',
    subtitle: 'From foundational computer science at NIT Silchar to stabilizing flagship global e-commerce platforms under high-concurrency flash sales.',
  },
  projects: {
    badge: '03 // PROJECT ARMORY',
    titleA: 'Built in the',
    titleB: 'Lab',
    subtitle: 'Selected builds pulled straight from my resume and GitHub—full-stack platforms, AI workflows, commerce engines, and real-time developer tools.',
    allRepos: 'ALL 49 REPOS',
    filters: { all: 'ALL', fullStack: 'Full-Stack', backendAi: 'Backend & AI', realtimeTools: 'Real-Time & Tools' },
    code: 'CODE',
    live: 'LIVE',
    inspect: 'INSPECT',
    modalStack: 'SYSTEM ARCHITECTURE & STACK',
    viewSource: 'VIEW SOURCE',
    openDemo: 'OPEN LIVE DEMO',
  },
  stack: {
    badge: '04 // TECH ARSENAL',
    titleA: 'Frameworks &',
    titleB: 'Stack',
    subtitle: 'Every language, runtime, database, messaging queue, cloud platform, and AI tool I reach for when shipping reliable software.',
    core: 'CORE DAILY',
    proficient: 'PROFICIENT',
    working: 'WORKING',
  },
  contact: {
    badge: '05 // OPEN CHANNEL',
    titleA: 'Drop Me a',
    titleB: 'Mail',
    subtitle: 'Have a role, product idea, or engineering challenge worth building? Open a direct channel—I typically respond quickly.',
    primaryDispatch: 'PRIMARY DISPATCH',
    emailLabel: 'EMAIL ADDRESS',
    openMailApp: 'OPEN MAIL APP',
    copyEmail: 'COPY EMAIL',
    copied: 'COPIED!',
    composerTag: 'TRANSMISSION COMPOSER',
    ready: 'READY',
    sendTitle: 'Send a Direct Message',
    sendSub: 'Draft your note below and launch it straight in your mail client pre-addressed to Uday.',
    nameLabel: 'YOUR NAME',
    emailInputLabel: 'YOUR EMAIL',
    subjectLabel: 'SUBJECT',
    messageLabel: 'MESSAGE',
    launchBtn: 'LAUNCH MAIL CLIENT',
    draftOpened: 'MAIL DRAFT OPENED ✓',
  },
  footer: {
    builtWith: 'ENGINEERED WITH REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION',
    backToTop: 'BACK TO TOP',
  },
}

const HI: TranslationDict = {
  nav: { identity: 'परिचय', experience: 'अनुभव', projects: 'प्रोजेक्ट्स', stack: 'टेक स्टैक', contact: 'संपर्क', resume: 'रिज़्यूमे', dropMail: 'मेल भेजें', audioOn: 'ध्वनि चालू', mute: 'ध्वनि', mailMe: 'मेल करें' },
  hero: {
    nextVibe: 'अगला मोड',
    viewArmory: 'प्रोजेक्ट्स देखें',
    scrollExplore: 'स्क्रॉल करें',
    keepScrolling: 'नीचे स्क्रॉल करें',
    rail: ['उदय', 'सॉफ़्टवेयर', 'फुल-स्टैक', 'बैकएंड', 'AI'],
    slides: [
      { prefix: 'मैं हूँ', title: 'UDAY', subtitle: 'बिक्किना उदय सत्यनारायण · Mattel Technologies में प्लेटफ़ॉर्म इंजीनियर · NIT सिलचर (9.39 CGPA)' },
      { prefix: 'मैं एक हूँ', title: 'SOFTWARE ENGINEER', subtitle: 'हाई-ट्रैफ़िक ई-कॉमर्स और मिशन-क्रिटिकल सिस्टम को स्थिर और तेज़ बनाने वाला इंजीनियर।' },
      { prefix: 'मैं एक हूँ', title: 'FULL-STACK ENGINEER', subtitle: 'डेटाबेस और क्लाउड से लेकर तेज़ SSR वेब इंटरफ़ेस तक संपूर्ण उत्पाद निर्माण।' },
      { prefix: 'मैं एक हूँ', title: 'BACKEND ENGINEER', subtitle: 'GraphQL, REST API, वेबहुक, Kafka/RabbitMQ और Redis कैशिंग के साथ स्केलेबल बैकएंड।' },
      { prefix: 'मैं एक हूँ', title: 'AI ENGINEER', subtitle: 'एजेंटिक AI वर्कफ़्लो, LLM ऑटोमेशन पाइपलाइन और स्मार्ट डेवलपर टूल्स का निर्माण।' },
    ],
  },
  stats: { leetcode: 'LeetCode हल किए', features: 'फ़ीचर्स लॉन्च', conversion: 'कन्वर्ज़न वृद्धि', cgpa: 'CGPA / 10', view: 'देखें' },
  experience: { badge: '02 // अनुभव समयरेखा', titleA: 'करियर', titleB: 'यात्रा', subtitle: 'NIT सिलचर से लेकर वैश्विक ई-कॉमर्स प्लेटफ़ॉर्म की प्लेटफ़ॉर्म इंजीनियरिंग तक।' },
  projects: {
    badge: '03 // प्रोजेक्ट आर्मरी', titleA: 'लैब में', titleB: 'निर्मित',
    subtitle: 'मेरे रिज़्यूमे और GitHub से चुने गए प्रमुख प्रोजेक्ट्स — फुल-स्टैक, AI और रियल-टाइम टूल्स।',
    allRepos: 'सभी 49 रिपॉज़िटरी',
    filters: { all: 'सभी', fullStack: 'फुल-स्टैक', backendAi: 'बैकएंड और AI', realtimeTools: 'रियल-टाइम व टूल्स' },
    code: 'कोड', live: 'लाइव', inspect: 'विवरण', modalStack: 'आर्किटेक्चर और टेक स्टैक', viewSource: 'सोर्स देखें', openDemo: 'लाइव डेमो',
  },
  stack: { badge: '04 // टेक आर्सनल', titleA: 'फ़्रेमवर्क और', titleB: 'स्टैक', subtitle: 'वे सभी भाषाएँ, फ़्रेमवर्क, डेटाबेस और AI टूल्स जिनसे मैं रोज़ काम करता हूँ।', core: 'मुख्य दैनिक', proficient: 'दक्ष', working: 'कार्यकारी' },
  contact: {
    badge: '05 // सीधा संपर्क', titleA: 'मुझे एक', titleB: 'मेल भेजें',
    subtitle: 'कोई अवसर, विचार या सहयोग? सीधा संदेश भेजें — मैं जल्दी जवाब देता हूँ।',
    primaryDispatch: 'मुख्य संपर्क', emailLabel: 'ईमेल पता', openMailApp: 'मेल ऐप खोलें', copyEmail: 'ईमेल कॉपी करें', copied: 'कॉपी हो गया!',
    composerTag: 'संदेश कंपोज़र', ready: 'तैयार', sendTitle: 'सीधा संदेश भेजें', sendSub: 'अपना संदेश लिखें और तुरंत अपने ईमेल ऐप में खोलें।',
    nameLabel: 'आपका नाम', emailInputLabel: 'आपका ईमेल', subjectLabel: 'विषय', messageLabel: 'संदेश', launchBtn: 'मेल ऐप लॉन्च करें', draftOpened: 'मेल ड्राफ़्ट खुल गया ✓',
  },
  footer: { builtWith: 'REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION के साथ निर्मित', backToTop: 'शीर्ष पर जाएँ' },
}

const TE: TranslationDict = {
  nav: { identity: 'పరిచయం', experience: 'అనుభవం', projects: 'ప్రాజెక్ట్స్', stack: 'టెక్ స్టాక్', contact: 'సంప్రదించండి', resume: 'రెజ్యూమే', dropMail: 'మెయిల్ పంపండి', audioOn: 'సౌండ్ ఆన్', mute: 'సౌండ్', mailMe: 'మెయిల్' },
  hero: {
    nextVibe: 'తదుపరి వైబ్',
    viewArmory: 'ప్రాజెక్ట్స్ చూడండి',
    scrollExplore: 'స్క్రోల్ చేయండి',
    keepScrolling: 'మరింత చూడండి',
    rail: ['ఉదయ్', 'సాఫ్ట్‌వేర్', 'ఫుల్-స్టాక్', 'బ్యాకెండ్', 'AI'],
    slides: [
      { prefix: 'నేను', title: 'UDAY', subtitle: 'బిక్కిన ఉదయ్ సత్యనారాయణ · Mattel Technologies ప్లాట్‌ఫారమ్ ఇంజనీర్ · NIT సిల్చర్ (9.39 CGPA)' },
      { prefix: 'నేను ఒక', title: 'SOFTWARE ENGINEER', subtitle: 'హై-ట్రాఫిక్ ఈ-కామర్స్ మరియు మిషన్-క్రిటికల్ సిస్టమ్స్‌ను సమర్థవంతంగా నిర్మించే ఇంజనీర్.' },
      { prefix: 'నేను ఒక', title: 'FULL-STACK ENGINEER', subtitle: 'డేటాబేస్ మరియు క్లౌడ్ నుండి SEO-ఆప్టిమైజ్డ్ SSR ఇంటర్‌ఫేస్‌ల వరకు పూర్తి స్థాయి డెవలప్‌మెంట్.' },
      { prefix: 'నేను ఒక', title: 'BACKEND ENGINEER', subtitle: 'GraphQL, REST APIలు, వెబ్‌హుక్స్, Kafka/RabbitMQ మరియు Redis క్యాషింగ్‌తో బలమైన బ్యాకెండ్.' },
      { prefix: 'నేను ఒక', title: 'AI ENGINEER', subtitle: 'ఏజెంటిక్ AI వర్క్‌ఫ్లోలు, LLM ఆటోమేషన్ పైప్‌లైన్లు మరియు స్మార్ట్ డెవలపర్ టూల్స్ నిర్మాణం.' },
    ],
  },
  stats: { leetcode: 'LeetCode సమస్యలు', features: 'ఫీచర్లు', conversion: 'కన్వర్షన్ పెరుగుదల', cgpa: 'CGPA / 10', view: 'చూడండి' },
  experience: { badge: '02 // అనుభవ కాలక్రమం', titleA: 'కెరీర్', titleB: 'ప్రయాణం', subtitle: 'NIT సిల్చర్ నుండి గ్లోబల్ ఈ-కామర్స్ ప్లాట్‌ఫారమ్‌ల వరకు నా ఇంజనీరింగ్ ప్రయాణం.' },
  projects: {
    badge: '03 // ప్రాజెక్ట్ ఆర్మోరీ', titleA: 'ల్యాబ్‌లో', titleB: 'నిర్మించినవి',
    subtitle: 'నా రెజ్యూమే మరియు GitHub నుండి ఎంపిక చేసిన ఫుల్-స్టాక్, AI మరియు రియల్-టైమ్ ప్రాజెక్ట్స్.',
    allRepos: 'మొత్తం 49 రిపోలు',
    filters: { all: 'అన్నీ', fullStack: 'ఫుల్-స్టాక్', backendAi: 'బ్యాకెండ్ & AI', realtimeTools: 'రియల్-టైమ్ & టూల్స్' },
    code: 'కోడ్', live: 'లైవ్', inspect: 'చూడండి', modalStack: 'ఆర్కిటెక్చర్ & టెక్ స్టాక్', viewSource: 'సోర్స్ చూడండి', openDemo: 'లైవ్ డెమో',
  },
  stack: { badge: '04 // టెక్ ఆర్సెనల్', titleA: 'ఫ్రేమ్‌వర్క్స్ &', titleB: 'స్టాక్', subtitle: 'నేను నమ్మకమైన సాఫ్ట్‌వేర్ రూపొందించడానికి ఉపయోగించే భాషలు, డేటాబేస్‌లు మరియు AI టూల్స్.', core: 'ప్రధానమైనవి', proficient: 'నైపుణ్యం', working: 'అనుభవం' },
  contact: {
    badge: '05 // ఓపెన్ ఛానల్', titleA: 'నాకు ఒక', titleB: 'మెయిల్ పంపండి',
    subtitle: 'కొత్త అవకాశం, ప్రాజెక్ట్ ఆలోచన లేదా చర్చ కోసం నేరుగా మెయిల్ పంపండి.',
    primaryDispatch: 'ప్రధాన సంప్రదింపు', emailLabel: 'ఈమెయిల్ చిరునామా', openMailApp: 'మెయిల్ యాప్', copyEmail: 'కాపీ చేయండి', copied: 'కాపీ అయింది!',
    composerTag: 'మెసేజ్ కంపోజర్', ready: 'సిద్ధం', sendTitle: 'నేరుగా సందేశం పంపండి', sendSub: 'మీ సందేశాన్ని వ్రాసి నేరుగా మీ మెయిల్ యాప్‌లో తెరవండి.',
    nameLabel: 'మీ పేరు', emailInputLabel: 'మీ ఈమెయిల్', subjectLabel: 'విషయం', messageLabel: 'సందేశం', launchBtn: 'మెయిల్ యాప్ తెరవండి', draftOpened: 'మెయిల్ డ్రాఫ్ట్ తెరవబడింది ✓',
  },
  footer: { builtWith: 'REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION తో నిర్మించబడింది', backToTop: 'పైకి వెళ్ళండి' },
}

const ES: TranslationDict = {
  nav: { identity: 'PERFIL', experience: 'EXPERIENCIA', projects: 'PROYECTOS', stack: 'TECNOLOGÍAS', contact: 'CONTACTO', resume: 'CV', dropMail: 'ESCRÍBEME', audioOn: 'AUDIO ON', mute: 'SONIDO', mailMe: 'CORREO' },
  hero: {
    nextVibe: 'SIGUIENTE',
    viewArmory: 'VER PROYECTOS',
    scrollExplore: 'DESPLAZA PARA VER',
    keepScrolling: 'SIGUE BAJANDO',
    rail: ['UDAY', 'SOFTWARE', 'FULL-STACK', 'BACKEND', 'IA'],
    slides: [
      { prefix: 'SOY', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Platform Engineer en Mattel Technologies · NIT Silchar (9.39 CGPA)' },
      { prefix: 'SOY', title: 'SOFTWARE ENGINEER', subtitle: 'Ingeniería de sistemas críticos, estabilizando ventas masivas de alta concurrencia y código resiliente.' },
      { prefix: 'SOY', title: 'FULL-STACK ENGINEER', subtitle: 'Desde bases de datos y nube hasta interfaces SSR optimizadas para SEO y conversión.' },
      { prefix: 'SOY', title: 'BACKEND ENGINEER', subtitle: 'Capas GraphQL, APIs REST, webhooks, pipelines Kafka/RabbitMQ y caché Redis.' },
      { prefix: 'SOY', title: 'AI ENGINEER', subtitle: 'Flujos agénticos de IA, automatizaciones con LLMs y herramientas inteligentes de producción.' },
    ],
  },
  stats: { leetcode: 'LeetCode resueltos', features: 'Funciones lanzadas', conversion: 'Aumento conversión', cgpa: 'CGPA / 10', view: 'VER' },
  experience: { badge: '02 // TRAYECTORIA', titleA: 'Registro de', titleB: 'Vuelo', subtitle: 'Desde NIT Silchar hasta plataformas globales de e-commerce de alta concurrencia.' },
  projects: {
    badge: '03 // ARMERÍA', titleA: 'Creado en el', titleB: 'Lab',
    subtitle: 'Proyectos destacados de mi CV y GitHub: full-stack, IA y herramientas en tiempo real.',
    allRepos: 'LOS 49 REPOS',
    filters: { all: 'TODOS', fullStack: 'Full-Stack', backendAi: 'Backend e IA', realtimeTools: 'Tiempo Real' },
    code: 'CÓDIGO', live: 'DEMO', inspect: 'VER MÁS', modalStack: 'ARQUITECTURA Y STACK', viewSource: 'VER CÓDIGO', openDemo: 'ABRIR DEMO',
  },
  stack: { badge: '04 // ARSENAL TECH', titleA: 'Frameworks y', titleB: 'Stack', subtitle: 'Cada lenguaje, base de datos, cola de mensajes y herramienta de IA que utilizo.', core: 'DIARIO', proficient: 'AVANZADO', working: 'PRÁCTICA' },
  contact: {
    badge: '05 // CANAL ABIERTO', titleA: 'Envíame un', titleB: 'Correo',
    subtitle: '¿Tienes un reto, idea o puesto? Abre un canal directo y te responderé pronto.',
    primaryDispatch: 'CANAL PRINCIPAL', emailLabel: 'CORREO ELECTRÓNICO', openMailApp: 'ABRIR CORREO', copyEmail: 'COPIAR', copied: '¡COPIADO!',
    composerTag: 'REDACTOR', ready: 'LISTO', sendTitle: 'Enviar mensaje directo', sendSub: 'Redacta tu nota y ábrela directamente en tu cliente de correo.',
    nameLabel: 'TU NOMBRE', emailInputLabel: 'TU CORREO', subjectLabel: 'ASUNTO', messageLabel: 'MENSAJE', launchBtn: 'ABRIR CLIENTE', draftOpened: 'BORRADOR ABIERTO ✓',
  },
  footer: { builtWith: 'HECHO CON REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION', backToTop: 'SUBIR' },
}

const FR: TranslationDict = {
  nav: { identity: 'IDENTITÉ', experience: 'PARCOURS', projects: 'PROJETS', stack: 'TECH STACK', contact: 'CONTACT', resume: 'CV', dropMail: 'ÉCRIRE', audioOn: 'AUDIO ON', mute: 'SON', mailMe: 'E-MAIL' },
  hero: {
    nextVibe: 'SUIVANT',
    viewArmory: 'VOIR PROJETS',
    scrollExplore: 'DÉFILER',
    keepScrolling: 'CONTINUER',
    rail: ['UDAY', 'SOFTWARE', 'FULL-STACK', 'BACKEND', 'IA'],
    slides: [
      { prefix: 'JE SUIS', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Platform Engineer chez Mattel Technologies · NIT Silchar (9.39 CGPA)' },
      { prefix: 'JE SUIS', title: 'SOFTWARE ENGINEER', subtitle: 'Systèmes critiques, gestion de pics de trafic et ingénierie logicielle résiliente.' },
      { prefix: 'JE SUIS', title: 'FULL-STACK ENGINEER', subtitle: 'De la base de données et du cloud jusqu’aux interfaces SSR orientées conversion.' },
      { prefix: 'JE SUIS', title: 'BACKEND ENGINEER', subtitle: 'GraphQL, APIs REST, webhooks, Kafka/RabbitMQ et mise en cache Redis.' },
      { prefix: 'JE SUIS', title: 'AI ENGINEER', subtitle: 'Workflows IA agentiques, automatisation LLM et outils intelligents.' },
    ],
  },
  stats: { leetcode: 'LeetCode résolus', features: 'Fonctionnalités', conversion: 'Conversion +', cgpa: 'CGPA / 10', view: 'VOIR' },
  experience: { badge: '02 // EXPÉRIENCE', titleA: 'Journal de', titleB: 'Vol', subtitle: 'De NIT Silchar aux plateformes e-commerce mondiales à fort trafic.' },
  projects: {
    badge: '03 // ARMURERIE', titleA: 'Créé au', titleB: 'Labo',
    subtitle: 'Sélection de projets tirés de mon CV et GitHub : full-stack, IA et temps réel.',
    allRepos: '49 DÉPÔTS',
    filters: { all: 'TOUS', fullStack: 'Full-Stack', backendAi: 'Backend & IA', realtimeTools: 'Temps Réel' },
    code: 'CODE', live: 'LIVE', inspect: 'DÉTAILS', modalStack: 'ARCHITECTURE & STACK', viewSource: 'SOURCE', openDemo: 'VOIR DÉMO',
  },
  stack: { badge: '04 // ARSENAL TECH', titleA: 'Frameworks &', titleB: 'Stack', subtitle: 'Langages, bases de données, files de messages, cloud et outils IA maîtrisés.', core: 'CŒUR', proficient: 'CONFIRMÉ', working: 'PRATIQUE' },
  contact: {
    badge: '05 // CANAL OUVERT', titleA: 'Envoyez un', titleB: 'Mail',
    subtitle: 'Une opportunité ou un projet à construire ? Écrivez-moi directement.',
    primaryDispatch: 'CONTACT PRINCIPAL', emailLabel: 'ADRESSE E-MAIL', openMailApp: 'OUVRIR MAIL', copyEmail: 'COPIER', copied: 'COPIÉ !',
    composerTag: 'COMPOSITEUR', ready: 'PRÊT', sendTitle: 'Envoyer un message', sendSub: 'Rédigez votre note et ouvrez-la directement dans votre messagerie.',
    nameLabel: 'VOTRE NOM', emailInputLabel: 'VOTRE E-MAIL', subjectLabel: 'SUJET', messageLabel: 'MESSAGE', launchBtn: 'OUVRIR MAIL', draftOpened: 'BROUILLON OUVERT ✓',
  },
  footer: { builtWith: 'CONÇU AVEC REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION', backToTop: 'HAUT' },
}

const DE: TranslationDict = {
  nav: { identity: 'PROFIL', experience: 'ERFAHRUNG', projects: 'PROJEKTE', stack: 'TECH STACK', contact: 'KONTAKT', resume: 'LEBENSLAUF', dropMail: 'MAIL', audioOn: 'AUDIO AN', mute: 'TON', mailMe: 'E-MAIL' },
  hero: {
    nextVibe: 'WEITER',
    viewArmory: 'PROJEKTE',
    scrollExplore: 'SCROLLEN',
    keepScrolling: 'WEITER SCROLLEN',
    rail: ['UDAY', 'SOFTWARE', 'FULL-STACK', 'BACKEND', 'KI'],
    slides: [
      { prefix: 'ICH BIN', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Platform Engineer bei Mattel Technologies · NIT Silchar (9.39 CGPA)' },
      { prefix: 'ICH BIN', title: 'SOFTWARE ENGINEER', subtitle: 'Stabile Architektur für hochlastige E-Commerce-Systeme und resiliente Software.' },
      { prefix: 'ICH BIN', title: 'FULL-STACK ENGINEER', subtitle: 'Vom Datenbankschema über Cloud-Systeme bis zu schnellen SSR-Oberflächen.' },
      { prefix: 'ICH BIN', title: 'BACKEND ENGINEER', subtitle: 'GraphQL, REST-APIs, Webhooks, Kafka/RabbitMQ und Redis-Caching.' },
      { prefix: 'ICH BIN', title: 'AI ENGINEER', subtitle: 'Agentische KI-Workflows, LLM-Pipelines und intelligente Entwickler-Tools.' },
    ],
  },
  stats: { leetcode: 'LeetCode gelöst', features: 'Features geliefert', conversion: 'Conversion-Plus', cgpa: 'CGPA / 10', view: 'ÖFFNEN' },
  experience: { badge: '02 // ERFAHRUNG', titleA: 'Karriere-', titleB: 'Logbuch', subtitle: 'Von der NIT Silchar bis zu globalen E-Commerce-Plattformen.' },
  projects: {
    badge: '03 // PROJEKT-ARMORY', titleA: 'Gebaut im', titleB: 'Labor',
    subtitle: 'Ausgewählte Full-Stack-, KI- und Echtzeit-Projekte aus Lebenslauf und GitHub.',
    allRepos: 'ALLE 49 REPOS',
    filters: { all: 'ALLE', fullStack: 'Full-Stack', backendAi: 'Backend & KI', realtimeTools: 'Echtzeit & Tools' },
    code: 'CODE', live: 'LIVE', inspect: 'DETAILS', modalStack: 'ARCHITEKTUR & STACK', viewSource: 'QUELLCODE', openDemo: 'LIVE-DEMO',
  },
  stack: { badge: '04 // TECH ARSENAL', titleA: 'Frameworks &', titleB: 'Stack', subtitle: 'Alle Sprachen, Datenbanken, Queues, Cloud- und KI-Tools für zuverlässige Software.', core: 'KERN', proficient: 'SICHER', working: 'PRAXIS' },
  contact: {
    badge: '05 // DIREKTKONTAKT', titleA: 'Schreib mir', titleB: 'eine Mail',
    subtitle: 'Ein spannendes Projekt oder eine Stelle? Ich antworte in der Regel schnell.',
    primaryDispatch: 'HAUPTKONTAKT', emailLabel: 'E-MAIL-ADRESSE', openMailApp: 'MAIL ÖFFNEN', copyEmail: 'KOPIEREN', copied: 'KOPIERT!',
    composerTag: 'NACHRICHT', ready: 'BEREIT', sendTitle: 'Direkte Nachricht senden', sendSub: 'Verfasse deine Nachricht und öffne sie direkt im E-Mail-Programm.',
    nameLabel: 'DEIN NAME', emailInputLabel: 'DEINE E-MAIL', subjectLabel: 'BETREFF', messageLabel: 'NACHRICHT', launchBtn: 'MAIL STARTEN', draftOpened: 'ENTWURF GEÖFFNET ✓',
  },
  footer: { builtWith: 'ENTWICKELT MIT REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION', backToTop: 'NACH OBEN' },
}

const JA: TranslationDict = {
  nav: { identity: '紹介', experience: '経歴', projects: '制作物', stack: '技術スタック', contact: '連絡', resume: '履歴書', dropMail: 'メール', audioOn: '音声ON', mute: 'サウンド', mailMe: '送信' },
  hero: {
    nextVibe: '次の視点',
    viewArmory: '制作物を見る',
    scrollExplore: 'スクロールして探索',
    keepScrolling: 'さらに下へ',
    rail: ['UDAY', 'SOFTWARE', 'FULL-STACK', 'BACKEND', 'AI'],
    slides: [
      { prefix: '私は', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Mattel Technologies プラットフォームエンジニア · NIT Silchar (9.39 CGPA)' },
      { prefix: '私は', title: 'SOFTWARE ENGINEER', subtitle: '高トラフィックECやミッションクリティカルなシステムを支える堅牢なソフトウェア開発。' },
      { prefix: '私は', title: 'FULL-STACK ENGINEER', subtitle: 'DB設計やクラウド基盤からSEOに強い高速SSR UIまで一貫して実装。' },
      { prefix: '私は', title: 'BACKEND ENGINEER', subtitle: 'GraphQL・REST API・Webhook・Kafka/RabbitMQ・Redisによる高スケーラブル基盤。' },
      { prefix: '私は', title: 'AI ENGINEER', subtitle: 'エージェンティックAIワークフローやLLM自動化パイプラインの構築。' },
    ],
  },
  stats: { leetcode: 'LeetCode 解決', features: '実装機能数', conversion: 'CVR 向上', cgpa: 'CGPA / 10', view: '表示' },
  experience: { badge: '02 // 経歴タイムライン', titleA: 'ミッション', titleB: 'ログ', subtitle: 'NIT SilcharからグローバルECプラットフォーム開発まで。' },
  projects: {
    badge: '03 // プロジェクト', titleA: 'ラボで', titleB: '制作',
    subtitle: '履歴書とGitHubから厳選したフルスタック・AI・リアルタイム開発実績。',
    allRepos: '全49リポジトリ',
    filters: { all: 'すべて', fullStack: 'フルスタック', backendAi: 'バックエンド & AI', realtimeTools: 'リアルタイム' },
    code: 'コード', live: 'デモ', inspect: '詳細', modalStack: 'アーキテクチャ & 技術', viewSource: 'ソース表示', openDemo: 'デモを開く',
  },
  stack: { badge: '04 // 技術一覧', titleA: 'フレームワーク &', titleB: 'スタック', subtitle: '信頼性の高いソフトウェア構築に使用する言語・DB・クラウド・AIツール。', core: '主要', proficient: '熟練', working: '実務' },
  contact: {
    badge: '05 // お問い合わせ', titleA: 'メールを', titleB: '送る',
    subtitle: '採用やコラボレーションのご相談はこちらからお気軽にどうぞ。',
    primaryDispatch: '主な連絡先', emailLabel: 'メールアドレス', openMailApp: 'メールを開く', copyEmail: 'コピー', copied: 'コピー済!',
    composerTag: 'メッセージ作成', ready: '準備完了', sendTitle: '直接メッセージを送る', sendSub: '下書きを作成し、お使いのメールアプリですぐに開けます。',
    nameLabel: 'お名前', emailInputLabel: 'メールアドレス', subjectLabel: '件名', messageLabel: '本文', launchBtn: 'メールを起動', draftOpened: '下書きを開きました ✓',
  },
  footer: { builtWith: 'REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION で構築', backToTop: 'トップへ' },
}

const ZH: TranslationDict = {
  nav: { identity: '简介', experience: '经历', projects: '项目', stack: '技术栈', contact: '联系', resume: '简历', dropMail: '发邮件', audioOn: '音效开', mute: '声音', mailMe: '邮件' },
  hero: {
    nextVibe: '切换视角',
    viewArmory: '查看项目',
    scrollExplore: '向下滚动',
    keepScrolling: '继续浏览',
    rail: ['UDAY', '软件', '全栈', '后端', 'AI'],
    slides: [
      { prefix: '我是', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Mattel Technologies 平台工程师 · NIT Silchar (9.39 CGPA)' },
      { prefix: '我是', title: 'SOFTWARE ENGINEER', subtitle: '专注高并发电商系统稳定性与核心架构重构，交付可靠代码。' },
      { prefix: '我是', title: 'FULL-STACK ENGINEER', subtitle: '覆盖数据库与云基础设施，直至高转化率 SSR 前端体验。' },
      { prefix: '我是', title: 'BACKEND ENGINEER', subtitle: '构建 GraphQL、REST API、Webhook、Kafka/RabbitMQ 与 Redis 缓存系统。' },
      { prefix: '我是', title: 'AI ENGINEER', subtitle: '打造 Agentic AI 工作流、LLM 自动化管线与智能开发工具。' },
    ],
  },
  stats: { leetcode: 'LeetCode 已解', features: '交付功能', conversion: '转化提升', cgpa: 'GPA / 10', view: '查看' },
  experience: { badge: '02 // 职业经历', titleA: '任务', titleB: '日志', subtitle: '从 NIT Silchar 到全球高并发电商平台工程实践。' },
  projects: {
    badge: '03 // 项目库', titleA: '实验室', titleB: '作品',
    subtitle: '精选自简历与 GitHub 的全栈、AI 工作流与实时工具项目。',
    allRepos: '全部 49 仓库',
    filters: { all: '全部', fullStack: '全栈', backendAi: '后端与 AI', realtimeTools: '实时工具' },
    code: '源码', live: '演示', inspect: '详情', modalStack: '系统架构与技术栈', viewSource: '查看源码', openDemo: '打开演示',
  },
  stack: { badge: '04 // 技术栈', titleA: '框架与', titleB: '工具', subtitle: '日常构建可靠软件所用的语言、数据库、消息队列、云平台与 AI 工具。', core: '核心', proficient: '熟练', working: '掌握' },
  contact: {
    badge: '05 // 联系通道', titleA: '给我发', titleB: '邮件',
    subtitle: '有职位机会、产品想法或技术合作？欢迎直接联系我。',
    primaryDispatch: '主要方式', emailLabel: '电子邮箱', openMailApp: '打开邮件', copyEmail: '复制邮箱', copied: '已复制！',
    composerTag: '消息编写', ready: '就绪', sendTitle: '发送直达消息', sendSub: '填写内容后直接调用本地邮件客户端。',
    nameLabel: '姓名', emailInputLabel: '邮箱', subjectLabel: '主题', messageLabel: '内容', launchBtn: '启动邮件客户端', draftOpened: '已打开草稿 ✓',
  },
  footer: { builtWith: '基于 REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION 构建', backToTop: '返回顶部' },
}

const PT: TranslationDict = {
  nav: { identity: 'PERFIL', experience: 'EXPERIÊNCIA', projects: 'PROJETOS', stack: 'TECH STACK', contact: 'CONTATO', resume: 'CV', dropMail: 'E-MAIL', audioOn: 'ÁUDIO ON', mute: 'SOM', mailMe: 'ENVIAR' },
  hero: {
    nextVibe: 'PRÓXIMO',
    viewArmory: 'VER PROJETOS',
    scrollExplore: 'ROLE PARA EXPLORAR',
    keepScrolling: 'CONTINUE',
    rail: ['UDAY', 'SOFTWARE', 'FULL-STACK', 'BACKEND', 'IA'],
    slides: [
      { prefix: 'EU SOU', title: 'UDAY', subtitle: 'Bikkina Uday Sathyanarayana · Platform Engineer na Mattel Technologies · NIT Silchar (9.39 CGPA)' },
      { prefix: 'EU SOU', title: 'SOFTWARE ENGINEER', subtitle: 'Engenharia de sistemas críticos e estabilidade em e-commerce de alta concorrência.' },
      { prefix: 'EU SOU', title: 'FULL-STACK ENGINEER', subtitle: 'Do banco de dados e nuvem até interfaces SSR focadas em SEO e conversão.' },
      { prefix: 'EU SOU', title: 'BACKEND ENGINEER', subtitle: 'GraphQL, APIs REST, webhooks, Kafka/RabbitMQ e cache Redis.' },
      { prefix: 'EU SOU', title: 'AI ENGINEER', subtitle: 'Fluxos agênticos de IA, automações com LLM e ferramentas inteligentes.' },
    ],
  },
  stats: { leetcode: 'LeetCode resolvidos', features: 'Features entregues', conversion: 'Alta conversão', cgpa: 'CGPA / 10', view: 'VER' },
  experience: { badge: '02 // TRAJETÓRIA', titleA: 'Diário de', titleB: 'Voo', subtitle: 'Da NIT Silchar até plataformas globais de e-commerce.' },
  projects: {
    badge: '03 // PROJETOS', titleA: 'Feito no', titleB: 'Lab',
    subtitle: 'Projetos reais do currículo e GitHub: full-stack, IA e tempo real.',
    allRepos: '49 REPOSITÓRIOS',
    filters: { all: 'TODOS', fullStack: 'Full-Stack', backendAi: 'Backend & IA', realtimeTools: 'Tempo Real' },
    code: 'CÓDIGO', live: 'DEMO', inspect: 'DETALHES', modalStack: 'ARQUITETURA & STACK', viewSource: 'VER CÓDIGO', openDemo: 'ABRIR DEMO',
  },
  stack: { badge: '04 // TECH ARSENAL', titleA: 'Frameworks &', titleB: 'Stack', subtitle: 'Linguagens, bancos de dados, filas, nuvem e IA que uso no dia a dia.', core: 'PRINCIPAL', proficient: 'AVANÇADO', working: 'PRÁTICA' },
  contact: {
    badge: '05 // CANAL ABERTO', titleA: 'Mande um', titleB: 'E-mail',
    subtitle: 'Tem uma vaga, ideia ou desafio técnico? Envie uma mensagem direta.',
    primaryDispatch: 'CONTATO PRINCIPAL', emailLabel: 'ENDEREÇO DE E-MAIL', openMailApp: 'ABRIR E-MAIL', copyEmail: 'COPIAR', copied: 'COPIADO!',
    composerTag: 'COMPOSITOR', ready: 'PRONTO', sendTitle: 'Enviar mensagem direta', sendSub: 'Escreva sua nota e abra diretamente no seu app de e-mail.',
    nameLabel: 'SEU NOME', emailInputLabel: 'SEU E-MAIL', subjectLabel: 'ASSUNTO', messageLabel: 'MENSAGEM', launchBtn: 'ABRIR E-MAIL', draftOpened: 'RASCUNHO ABERTO ✓',
  },
  footer: { builtWith: 'FEITO COM REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION', backToTop: 'TOPO' },
}

const AR: TranslationDict = {
  nav: { identity: 'الهوية', experience: 'الخبرة', projects: 'المشاريع', stack: 'التقنيات', contact: 'تواصل', resume: 'السيرة', dropMail: 'راسلني', audioOn: 'الصوت يعمل', mute: 'الصوت', mailMe: 'بريد' },
  hero: {
    nextVibe: 'التالي',
    viewArmory: 'استعرض المشاريع',
    scrollExplore: 'مرر للاستكشاف',
    keepScrolling: 'واصل التمرير',
    rail: ['أوداي', 'برمجيات', 'فول ستاك', 'خلفية', 'ذكاء'],
    slides: [
      { prefix: 'أنا', title: 'UDAY', subtitle: 'بيكينا أوداي ساثيانارايانا · مهندس منصات في Mattel Technologies · معهد NIT سيلشار (9.39 CGPA)' },
      { prefix: 'أنا', title: 'SOFTWARE ENGINEER', subtitle: 'هندسة الأنظمة الحرجة وإدارة أحداث التجارة الإلكترونية عالية التزامن بكفاءة.' },
      { prefix: 'أنا', title: 'FULL-STACK ENGINEER', subtitle: 'من قواعد البيانات والسحابة إلى واجهات SSR السريعة المحسّنة لتحويل الزوار.' },
      { prefix: 'أنا', title: 'BACKEND ENGINEER', subtitle: 'تطوير واجهات GraphQL وREST API وKafka وRabbitMQ والتخزين المؤقت Redis.' },
      { prefix: 'أنا', title: 'AI ENGINEER', subtitle: 'بناء تدفقات عمل الذكاء الاصطناعي وأتمتة نماذج اللغة والأدوات الذكية.' },
    ],
  },
  stats: { leetcode: 'مسائل LeetCode', features: 'ميزات منجزة', conversion: 'زيادة التحويل', cgpa: 'المعدل / 10', view: 'عرض' },
  experience: { badge: '02 // سجل الخبرة', titleA: 'رحلة', titleB: 'العمل', subtitle: 'من NIT سيلشار إلى هندسة منصات التجارة الإلكترونية العالمية.' },
  projects: {
    badge: '03 // ترسانة المشاريع', titleA: 'بُني في', titleB: 'المختبر',
    subtitle: 'مشاريع مختارة من سيرتي الذاتية وGitHub تشمل الويب والذكاء الاصطناعي.',
    allRepos: 'جميع 49 مستودعاً',
    filters: { all: 'الكل', fullStack: 'متكامل', backendAi: 'خلفية وذكاء', realtimeTools: 'أدوات فورية' },
    code: 'كود', live: 'معاينة', inspect: 'تفاصيل', modalStack: 'البنية والتقنيات', viewSource: 'عرض الكود', openDemo: 'فتح المعاينة',
  },
  stack: { badge: '04 // الأدوات التقنية', titleA: 'الأطر', titleB: 'والتقنيات', subtitle: 'اللغات وقواعد البيانات والسحابة وأدوات الذكاء الاصطناعي التي أستخدمها.', core: 'أساسي', proficient: 'متقن', working: 'خبرة' },
  contact: {
    badge: '05 // قناة مفتوحة', titleA: 'أرسل لي', titleB: 'بريداً',
    subtitle: 'هل لديك فرصة عمل أو فكرة مشروع؟ تواصل معي مباشرة وسأرد عليك سريعاً.',
    primaryDispatch: 'التواصل الرئيسي', emailLabel: 'البريد الإلكتروني', openMailApp: 'فتح البريد', copyEmail: 'نسخ البريد', copied: 'تم النسخ!',
    composerTag: 'محرر الرسائل', ready: 'جاهز', sendTitle: 'إرسال رسالة مباشرة', sendSub: 'اكتب رسالتك وافتحها مباشرة في تطبيق البريد الخاص بك.',
    nameLabel: 'الاسم', emailInputLabel: 'بريدك الإلكتروني', subjectLabel: 'الموضوع', messageLabel: 'الرسالة', launchBtn: 'تشغيل البريد', draftOpened: 'تم فتح المسودة ✓',
  },
  footer: { builtWith: 'مبني باستخدام REACT · TYPESCRIPT · TAILWIND · FRAMER MOTION', backToTop: 'للأعلى' },
}

export const TRANSLATIONS: Record<LangCode, TranslationDict> = {
  en: EN,
  hi: HI,
  te: TE,
  es: ES,
  fr: FR,
  de: DE,
  ja: JA,
  zh: ZH,
  pt: PT,
  ar: AR,
}
