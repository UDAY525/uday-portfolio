import type { LangCode } from './translations'

export interface ExperienceCopy {
  role: string
  period: string
  badge: string
  summary: string
  highlights: string[]
}

export interface ProjectCopy {
  tagline: string
  description: string
  metric?: string
}

export interface CardsDict {
  experience: Record<string, ExperienceCopy>
  projects: Record<string, ProjectCopy>
}

export const CARD_TRANSLATIONS: Partial<Record<LangCode, CardsDict>> = {
  hi: {
    experience: {
      mattel: {
        role: 'एसोसिएट सॉफ़्टवेयर इंजीनियर, प्लेटफ़ॉर्म इंजीनियरिंग',
        period: 'सितंबर 2026 – वर्तमान',
        badge: 'वर्तमान पद',
        summary: 'Mattel Creations और American Girl के प्रमुख ग्लोबल ई-कॉमर्स प्लेटफ़ॉर्म की ज़िम्मेदारी और हाई-ट्रैफ़िक फ़्लैश सेल स्थिरता।',
        highlights: [
          '2 प्रमुख प्लेटफ़ॉर्म के एजेंसी-से-इन-हाउस ट्रांज़िशन का नेतृत्व किया और 6+ महत्वपूर्ण वर्कफ़्लो को रिवर्स-इंजीनियर किया।',
          'ऑफ़र, प्रमोशन लॉजिक, चेकआउट वैलिडेशन और ऑर्डर सिंक में 15+ प्रोडक्शन डिफ़ेक्ट्स हल किए।',
          '10+ हाई-ट्रैफ़िक कैंपेन व फ़्लैश सेल को हाई-कंकरेंसी में सफलतापूर्वक सपोर्ट किया।',
          'REST API, GraphQL और वेबहुक डेटा सिंक विफलताओं को सुधारकर मैनुअल हस्तक्षेप खत्म किया।',
        ],
      },
      incnut: {
        role: 'सॉफ़्टवेयर डेवलपर',
        period: 'सितंबर 2024 – सितंबर 2026',
        badge: '2 वर्ष',
        summary: 'SkinKraft और Vedix के लिए हेडलेस कॉमर्स, ऑटोमेटेड ऑफ़र इंजन और SEO-अनुकूल SSR स्टोरफ़्रंट बनाए।',
        highlights: [
          'डुप्लीकेट अनुरोध हटाने और TTFB सुधारने हेतु साझा GraphQL और Shopify Storefront API लेयर बनाई।',
          'कार्ट पात्रता जाँचकर सर्वोत्तम डिस्काउंट लागू करने वाला ऑटोमेटेड ऑफ़र इंजन तैयार किया।',
          'ऑर्डर वर्कफ़्लो और डाउनस्ट्रीम सिस्टम को सिंक रखने हेतु पोस्ट-ऑर्डर मिडलवेयर विकसित किया।',
          'React, Shopify Hydrogen व GraphQL के साथ SSR से 20%+ सहभागिता और 15–20% कन्वर्ज़न वृद्धि दी।',
          'लेगसी ऐप्स को मॉड्यूलर React व TypeScript में बदलकर 30% गति बढ़ाई और 250+ फ़ीचर्स दिए।',
        ],
      },
      brane: {
        role: 'सॉफ़्टवेयर इंजीनियर',
        period: 'जून 2024 – सितंबर 2024',
        badge: 'बैकएंड',
        summary: 'कोर्स डिलीवरी, मूल्यांकन, प्रगति ट्रैकिंग और एडमिन के लिए मॉड्यूलर बैकएंड सेवाएँ बनाईं।',
        highlights: [
          'Node.js और Express.js के साथ स्केलेबल REST API आर्किटेक्ट किए।',
          'ऑथेंटिकेशन, RBAC और कैशिंग लागू कर API रिस्पॉन्स टाइम 30% बेहतर किया।',
        ],
      },
      'nit-silchar': {
        role: 'कंप्यूटर साइंस में बैचलर ऑफ़ टेक्नोलॉजी (B.Tech)',
        period: 'मई 2024 (स्नातक)',
        badge: 'GPA 9.39 / 10',
        summary: 'कंप्यूटर साइंस, डेटा स्ट्रक्चर, एल्गोरिदम और डिस्ट्रीब्यूटेड सिस्टम्स में मज़बूत नींव।',
        highlights: [
          '9.39 / 10 के उत्कृष्ट संचयी GPA के साथ स्नातक।',
          'कॉलेज के दौरान कई फुल-स्टैक प्लेटफ़ॉर्म, रियल-टाइम टूल और AI प्रोटोटाइप बनाए।',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'रोल-आधारित ब्लड बैंक और इन्वेंटरी प्लेटफ़ॉर्म', description: 'JWT/OAuth2 और RBAC के साथ डोनर, अस्पताल और एडमिन के लिए फुल-स्टैक ब्लड बैंक ऐप। रियल-टाइम इन्वेंटरी और Recharts एनालिटिक्स।', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'AI स्टॉक इनसाइट्स और अलर्ट पाइपलाइन', description: 'Next.js, Inngest बैकग्राउंड जॉब्स, Better Auth और MongoDB द्वारा संचालित AI स्टॉक इंटेलिजेंस ऐप।', metric: 'इवेंट-आधारित AI' },
      'prod-ecom-backend': { tagline: 'मॉड्यूलर कॉमर्स बैकएंड आर्किटेक्चर', description: 'TypeScript, Express, PostgreSQL, Docker, Zod और Pino लॉगिंग के साथ प्रोडक्शन-ग्रेड ई-कॉमर्स बैकएंड।', metric: 'Docker + Postgres' },
      goclean: { tagline: 'कॉर्पोरेट स्मार्ट कचरा प्रबंधन प्लेटफ़ॉर्म', description: 'Google Gemini विज़न, Neon Postgres, Drizzle ORM, Google Maps और Web3Auth वाला AI समाधान।', metric: 'Gemini विज़न' },
      'twaigo-slack': { tagline: 'कनबन बोर्ड और टिकट सहयोग प्लेटफ़ॉर्म', description: 'ऑथेंटिकेशन, प्रोजेक्ट ओवरव्यू, Jira-स्टाइल कनबन बोर्ड और Zod वैलिडेशन वाला टीम सूट।', metric: 'कनबन इंजन' },
      'live-code-editor': { tagline: 'रियल-टाइम कोलैबोरेटिव कोड स्ट्रीमिंग', description: 'नाम दर्ज करें और तुरंत लाइव कोड शेयर करें। Docker और GitHub Actions CI/CD के साथ कंटेनरीकृत।', metric: 'Docker लाइव' },
      shortwise: { tagline: 'लोकल-फ़र्स्ट YouTube Shorts ट्रैकर', description: 'जीरो-डिपेंडेंसी Chrome MV3 एक्सटेंशन। दैनिक/साप्ताहिक गिनती, लक्ष्य और डेटा एक्सपोर्ट।', metric: 'जीरो डिपेंडेंसी' },
      'credit-store-monorepo': { tagline: 'फुल-स्टैक pnpm वर्कस्पेस आर्किटेक्चर', description: 'साझा TypeScript पैकेज के साथ फ्रंटएंड और बैकएंड को जोड़ने वाला स्केलेबल मोनोरेपो।', metric: 'मोनोरेपो' },
      'ai-moderator': { tagline: 'ऑटोमेटेड टिकट ट्राइएज और असिस्टेंट', description: 'Inngest ऑर्केस्ट्रेशन द्वारा संचालित AI टिकट मॉडरेशन और स्मार्ट रिप्लाई पाइपलाइन।', metric: 'असिंक पाइपलाइन' },
      'space-monkey-duel': { tagline: 'HTML5 Canvas फ़िज़िक्स आर्टिलरी गेम', description: 'डायनेमिक हवा फ़िज़िक्स, एंगल/स्पीड कंट्रोल और यूनिट टेस्टिंग वाला दो-खिलाड़ी ब्राउज़र गेम।', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'Stripe चेकआउट के साथ फुल-स्टैक स्टोर', description: 'सुरक्षित लॉगिन, पासवर्ड रीसेट, Stripe भुगतान और एडमिन उत्पाद प्रबंधन वाला MERN ऐप।', metric: 'Stripe पेमेंट्स' },
    },
  },

  te: {
    experience: {
      mattel: {
        role: 'అసోసియేట్ సాఫ్ట్‌వేర్ ఇంజనీర్, ప్లాట్‌ఫారమ్ ఇంజనీరింగ్',
        period: 'సెప్టెంబర్ 2026 – ప్రస్తుతం',
        badge: 'ప్రస్తుత పాత్ర',
        summary: 'Mattel Creations మరియు American Girl గ్లోబల్ ఈ-కామర్స్ ప్లాట్‌ఫారమ్‌ల నిర్వహణ మరియు ఫ్లాష్-సేల్ స్థిరత్వం.',
        highlights: [
          '2 ఫ్లాగ్‌షిప్ ప్లాట్‌ఫారమ్‌ల ఏజెన్సీ-టు-ఇన్-హౌస్ బదిలీకి నాయకత్వం వహించి 6+ వర్క్‌ఫ్లోలను స్వాధీనం చేసుకున్నాను.',
          'ఆఫర్ అర్హత, చెక్‌అవుట్ మరియు ఆర్డర్ సింక్‌లో 15+ ప్రొడక్షన్ లోపాలను పరిష్కరించాను.',
          '10+ హై-ట్రాఫిక్ క్యాంపెయిన్ మరియు ఫ్లాష్-సేల్ ఈవెంట్లను విజయవంతంగా సపోర్ట్ చేశాను.',
          'REST API, GraphQL మరియు వెబ్‌హుక్ సింక్ సమస్యలను పరిష్కరించి మాన్యువల్ పనిని తొలగించాను.',
        ],
      },
      incnut: {
        role: 'సాఫ్ట్‌వేర్ డెవలపర్',
        period: 'సెప్టెంబర్ 2024 – సెప్టెంబర్ 2026',
        badge: '2 సంవత్సరాలు',
        summary: 'SkinKraft మరియు Vedix కోసం హెడ్‌లెస్ కామర్స్, ఆటోమేటెడ్ ఆఫర్ ఇంజిన్ మరియు SSR స్టోర్‌ఫ్రంట్‌లు నిర్మించాను.',
        highlights: [
          'డూప్లికేట్ రిక్వెస్ట్‌లను తొలగించి TTFB మెరుగుపరచడానికి షేర్డ్ GraphQL & Shopify Storefront API లేయర్ నిర్మించాను.',
          'ఉత్తమ డిస్కౌంట్‌ను ఆటోమేటిక్‌గా వర్తింపజేసే ఆఫర్ ఇంజిన్‌ను అభివృద్ధి చేశాను.',
          'ఆర్డర్ వర్క్‌ఫ్లోలను ట్రాక్ చేయడానికి పోస్ట్-ఆర్డర్ మిడిల్‌వేర్‌ను రూపొందించాను.',
          'React, Shopify Hydrogen SSR ద్వారా 20%+ ఎంగేజ్‌మెంట్ మరియు 15–20% కన్వర్షన్ పెరుగుదల సాధించాను.',
          'లెగసీ యాప్‌లను React & TypeScript లోకి ఆధునీకరించి 250+ ఫీచర్లు డెలివర్ చేశాను.',
        ],
      },
      brane: {
        role: 'సాఫ్ట్‌వేర్ ఇంజనీర్',
        period: 'జూన్ 2024 – సెప్టెంబర్ 2024',
        badge: 'బ్యాకెండ్',
        summary: 'కోర్స్ డెలివరీ, పరీక్షలు మరియు అడ్మిన్ వర్క్‌ఫ్లోల కోసం స్కేలబుల్ బ్యాకెండ్ సేవలు.',
        highlights: [
          'Node.js మరియు Express.js తో స్కేలబుల్ REST APIలు నిర్మించాను.',
          'ఆథెంటికేషన్, RBAC మరియు క్యాషింగ్‌తో API రెస్పాన్స్ సమయాన్ని 30% మెరుగుపరిచాను.',
        ],
      },
      'nit-silchar': {
        role: 'కంప్యూటర్ సైన్స్‌లో బీ.టెక్ (B.Tech)',
        period: 'మే 2024 (గ్రాడ్యుయేట్)',
        badge: 'GPA 9.39 / 10',
        summary: 'కంప్యూటర్ సైన్స్, డేటా స్ట్రక్చర్స్, అల్గారిథమ్స్ మరియు డిస్ట్రిబ్యూటెడ్ సిస్టమ్స్‌లో బలమైన పునాది.',
        highlights: [
          '9.39 / 10 అద్భుతమైన GPA తో పట్టభద్రుడయ్యాను.',
          'వివిధ ఫుల్-స్టాక్ యాప్‌లు, రియల్-టైమ్ టూల్స్ మరియు AI ప్రోటోటైప్‌లను నిర్మించాను.',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'రోల్-ఆధారిత బ్లడ్ బ్యాంక్ ప్లాట్‌ఫారమ్', description: 'JWT/OAuth2 మరియు RBAC తో దాత, ఆసుపత్రి మరియు అడ్మిన్ వర్క్‌ఫ్లోల కోసం ఫుల్-స్టాక్ బ్లడ్ బ్యాంక్ యాప్.', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'AI స్టాక్ ఇన్‌సైట్స్ & అలర్ట్ పైప్‌లైన్', description: 'Next.js, Inngest జాబ్స్, Better Auth మరియు MongoDB తో నడిచే స్టాక్ ఇంటెలిజెన్స్ యాప్.', metric: 'ఈవెంట్-ఆధారిత AI' },
      'prod-ecom-backend': { tagline: 'మాడ్యులర్ కామర్స్ బ్యాకెండ్', description: 'TypeScript, Express, PostgreSQL, Docker, Zod మరియు Pino లాగింగ్‌తో ప్రొడక్షన్-గ్రేడ్ బ్యాకెండ్.', metric: 'Docker + Postgres' },
      goclean: { tagline: 'స్మార్ట్ వేస్ట్ మేనేజ్‌మెంట్ ప్లాట్‌ఫారమ్', description: 'Gemini AI, Neon Postgres, Drizzle ORM, Google Maps మరియు Web3Auth ఆధారిత పరిష్కారం.', metric: 'Gemini AI' },
      'twaigo-slack': { tagline: 'కాన్బాన్ బోర్డ్ & టికెట్ సహకారం', description: 'ప్రాజెక్ట్ ఓవర్‌వ్యూ, Jira-స్టైల్ కాన్బాన్ బోర్డులు మరియు Zod వాలిడేషన్ ఉన్న టీమ్ యాప్.', metric: 'కాన్బాన్ ఇంజిన్' },
      'live-code-editor': { tagline: 'రియల్-టైమ్ కోడ్ స్ట్రీమింగ్ ఎడిటర్', description: 'లైవ్‌లో కోడ్ షేర్ చేయడానికి Docker & GitHub Actions CI/CD తో కంటైనరైజ్ చేయబడిన యాప్.', metric: 'Docker లైవ్' },
      shortwise: { tagline: 'YouTube Shorts ప్రొడక్టివిటీ ట్రాకర్', description: 'జీరో-డిపెండెన్సీ Chrome MV3 ఎక్స్‌టెన్షన్. రోజువారీ లక్ష్యాలు మరియు డేటా ఎక్స్‌పోర్ట్.', metric: 'జీరో డిపెండెన్సీ' },
      'credit-store-monorepo': { tagline: 'ఫుల్-స్టాక్ pnpm మోనోరెపో', description: 'షేర్డ్ TypeScript ప్యాకేజీలతో ఫ్రంటెండ్ & బ్యాకెండ్ కలిపే స్కేలబుల్ వర్క్‌స్పేస్.', metric: 'మోనోరెపో' },
      'ai-moderator': { tagline: 'ఆటోమేటెడ్ AI టికెట్ ట్రయాజ్', description: 'Inngest ఆర్కెస్ట్రేషన్‌తో AI టికెట్ వర్గీకరణ మరియు అసిస్టెంట్ పైప్‌లైన్.', metric: 'అసింక్ పైప్‌లైన్' },
      'space-monkey-duel': { tagline: 'HTML5 Canvas ఫిజిక్స్ గేమ్', description: 'డైనమిక్ విండ్ ఫిజిక్స్ మరియు యూనిట్ టెస్టులతో 2-ప్లేయర్ బ్రౌజర్ గేమ్.', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'Stripe చెక్‌అవుట్ ఈ-కామర్స్ స్టోర్', description: 'సురక్షిత ఆథ్, Stripe చెల్లింపులు మరియు అడ్మిన్ డ్యాష్‌బోర్డ్ ఉన్న MERN యాప్.', metric: 'Stripe చెల్లింపులు' },
    },
  },

  es: {
    experience: {
      mattel: {
        role: 'Ingeniero de Software Asociado, Platform Engineering',
        period: 'Sept 2026 – Presente',
        badge: 'ROL ACTUAL',
        summary: 'Liderando la plataforma e-commerce de Mattel Creations y American Girl bajo tráfico de ventas flash.',
        highlights: [
          'Lideré la transición de agencia a equipo interno en 2 plataformas insignia y 6+ flujos críticos.',
          'Resolví 15+ incidentes en producción de ofertas, promociones, checkout y sincronización de pedidos.',
          'Soporté 10+ campañas de alto tráfico mitigando fallos bajo alta concurrencia.',
          'Restauré la sincronización entre APIs REST, GraphQL y webhooks eliminando intervención manual.',
        ],
      },
      incnut: {
        role: 'Desarrollador de Software',
        period: 'Sept 2024 – Sept 2026',
        badge: '2 AÑOS',
        summary: 'Arquitecté comercio headless, motores de ofertas y tiendas SSR para SkinKraft y Vedix.',
        highlights: [
          'Creé una capa compartida de GraphQL y Shopify Storefront API mejorando el TTFB.',
          'Desarrollé un motor automático de descuentos que optimiza el valor promedio de pedido.',
          'Construí middleware post-orden y herramientas internas de trazabilidad.',
          'Lideré experiencias SSR con React y Hydrogen logrando +20% engagement y 15–20% más conversión.',
          'Modernicé apps legacy a React y TypeScript entregando 250+ funciones (+30% velocidad).',
        ],
      },
      brane: {
        role: 'Ingeniero de Software',
        period: 'Junio 2024 – Sept 2024',
        badge: 'BACKEND',
        summary: 'Construí servicios backend modulares para cursos, evaluaciones y administración.',
        highlights: [
          'Diseñé APIs REST escalables con Node.js y Express.js.',
          'Implementé autenticación, RBAC y caché reduciendo tiempos de respuesta un 30%.',
        ],
      },
      'nit-silchar': {
        role: 'Grado en Ingeniería Informática (B.Tech CS)',
        period: 'Graduado Mayo 2024',
        badge: 'GPA 9.39 / 10',
        summary: 'Bases sólidas en estructuras de datos, algoritmos y sistemas distribuidos.',
        highlights: [
          'Graduado con un sobresaliente 9.39 / 10 de GPA.',
          'Desarrollé múltiples plataformas full-stack, herramientas en tiempo real y prototipos IA.',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'Plataforma de banco de sangre con RBAC', description: 'App full-stack con JWT/OAuth2, paneles de inventario en tiempo real con Recharts y flujos de aprobación.', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'Pipeline IA de reportes bursátiles', description: 'Inteligencia financiera con Next.js, Inngest, Better Auth, MongoDB y correos automáticos.', metric: 'IA por Eventos' },
      'prod-ecom-backend': { tagline: 'Backend modular de e-commerce', description: 'Backend más allá del CRUD con TypeScript, Express, PostgreSQL, Docker, Zod y Pino.', metric: 'Docker + Postgres' },
      goclean: { tagline: 'Gestión inteligente de residuos con IA', description: 'Combina Google Gemini Vision, Neon Postgres, Drizzle ORM, Google Maps y Web3Auth.', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: 'Espacio de trabajo y tablero Kanban', description: 'Suite de equipos con tableros Kanban estilo Jira, tickets validados con Zod y auth.', metric: 'Motor Kanban' },
      'live-code-editor': { tagline: 'Editor colaborativo en tiempo real', description: 'Transmite código en vivo con servicios dockerizados y CI/CD en GitHub Actions.', metric: 'Live Docker' },
      shortwise: { tagline: 'Tracker local de YouTube Shorts', description: 'Extensión Chrome Manifest V3 sin dependencias con metas diarias y exportación.', metric: '0 Dependencias' },
      'credit-store-monorepo': { tagline: 'Monorepo full-stack con pnpm', description: 'Frontend, backend y paquetes compartidos en TypeScript bajo un solo espacio.', metric: 'Monorepo' },
      'ai-moderator': { tagline: 'Clasificación y asistente IA de tickets', description: 'Orquestación asíncrona con Inngest para moderación automática de soporte.', metric: 'Pipeline Async' },
      'space-monkey-duel': { tagline: 'Juego de artillería en HTML5 Canvas', description: 'Juego para 2 jugadores con viento dinámico, física de disparo y tests unitarios.', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'Tienda MERN con pagos Stripe', description: 'E-commerce responsivo con autenticación, checkout Stripe y panel administrativo.', metric: 'Stripe API' },
    },
  },

  fr: {
    experience: {
      mattel: {
        role: 'Ingénieur Logiciel Associé, Platform Engineering',
        period: 'Sept 2026 – Présent',
        badge: 'POSTE ACTUEL',
        summary: 'Responsabilité des plateformes e-commerce Mattel Creations et American Girl sous fort trafic.',
        highlights: [
          'Piloté la transition agence-interne de 2 plateformes phares et 6+ workflows critiques.',
          'Résolu 15+ incidents en production (offres, promotions, checkout et commandes).',
          'Accompagné 10+ campagnes et ventes flash à forte concurrence.',
          'Rétabli la synchronisation REST, GraphQL et webhooks sans intervention manuelle.',
        ],
      },
      incnut: {
        role: 'Développeur Logiciel',
        period: 'Sept 2024 – Sept 2026',
        badge: '2 ANS',
        summary: 'Architecture headless, moteur de promotions et boutiques SSR pour SkinKraft et Vedix.',
        highlights: [
          'Conçu une couche partagée GraphQL & Shopify Storefront API améliorant le TTFB.',
          'Développé un moteur d’offres automatique maximisant le panier moyen.',
          'Créé un middleware post-commande et des outils internes de suivi.',
          'Expériences SSR React & Hydrogen générant +20% d’engagement et +15–20% de conversion.',
          'Modernisé le legacy vers React & TypeScript avec 250+ fonctionnalités (+30% vélocité).',
        ],
      },
      brane: {
        role: 'Ingénieur Logiciel',
        period: 'Juin 2024 – Sept 2024',
        badge: 'BACKEND',
        summary: 'Services backend modulaires pour cours, évaluations et administration.',
        highlights: [
          'APIs REST scalables sous Node.js et Express.js.',
          'Authentification, RBAC et cache améliorant les temps de réponse de 30%.',
        ],
      },
      'nit-silchar': {
        role: 'Diplôme d’Ingénieur Informatique (B.Tech CS)',
        period: 'Diplômé Mai 2024',
        badge: 'GPA 9.39 / 10',
        summary: 'Solides bases en algorithmes, structures de données et systèmes distribués.',
        highlights: [
          'Diplômé avec une moyenne remarquable de 9.39 / 10.',
          'Création d’applications full-stack, d’outils temps réel et de prototypes IA.',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'Banque du sang avec gestion RBAC', description: 'Plateforme full-stack JWT/OAuth2 avec inventaire temps réel, Recharts et approbations.', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'Rapports boursiers pilotés par IA', description: 'Application Next.js, Inngest, Better Auth et MongoDB automatisant les alertes email.', metric: 'IA Événementielle' },
      'prod-ecom-backend': { tagline: 'Backend e-commerce modulaire', description: 'Architecture robuste en TypeScript, Express, PostgreSQL, Docker, Zod et Pino.', metric: 'Docker + Postgres' },
      goclean: { tagline: 'Gestion intelligente des déchets IA', description: 'Combine Gemini Vision, Neon Postgres, Drizzle ORM, Google Maps et Web3Auth.', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: 'Espace d’équipe & tableau Kanban', description: 'Suite collaborative avec tableaux Kanban style Jira et validation Zod.', metric: 'Moteur Kanban' },
      'live-code-editor': { tagline: 'Éditeur de code collaboratif en direct', description: 'Diffusion de code en temps réel avec Docker et CI/CD GitHub Actions.', metric: 'Docker Live' },
      shortwise: { tagline: 'Suivi local YouTube Shorts', description: 'Extension Chrome MV3 sans dépendance avec objectifs quotidiens et export.', metric: '0 Dépendance' },
      'credit-store-monorepo': { tagline: 'Monorepo full-stack pnpm', description: 'Frontend, backend et paquets TypeScript partagés dans un workspace unifié.', metric: 'Monorepo' },
      'ai-moderator': { tagline: 'Triage IA automatisé de tickets', description: 'Pipeline asynchrone Inngest pour la modération et l’assistance intelligente.', metric: 'Pipeline Async' },
      'space-monkey-duel': { tagline: 'Jeu d’artillerie HTML5 Canvas', description: 'Jeu 2 joueurs avec physique de vent dynamique et tests automatisés.', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'Boutique MERN avec Stripe', description: 'E-commerce complet avec authentification, paiement Stripe et espace admin.', metric: 'Stripe API' },
    },
  },

  de: {
    experience: {
      mattel: {
        role: 'Associate Software Engineer, Platform Engineering',
        period: 'Sept 2026 – Heute',
        badge: 'AKTUELLE ROLLE',
        summary: 'Plattformverantwortung für Mattel Creations & American Girl bei hohem Flash-Sale-Traffic.',
        highlights: [
          'Leitete den Übergang von Agentur zu Inhouse für 2 Flaggschiff-Plattformen und 6+ Workflows.',
          'Behob 15+ Produktionsfehler bei Angeboten, Checkout und Auftragssynchronisierung.',
          'Unterstützte 10+ Kampagnen und Flash-Sales unter hoher Last.',
          'Stellte REST-, GraphQL- und Webhook-Synchronisierung ohne manuelle Eingriffe wieder her.',
        ],
      },
      incnut: {
        role: 'Softwareentwickler',
        period: 'Sept 2024 – Sept 2026',
        badge: '2 JAHRE',
        summary: 'Headless-Commerce, automatische Rabatt-Engine und SSR-Storefronts für SkinKraft & Vedix.',
        highlights: [
          'Gemeinsame GraphQL- & Shopify Storefront API-Schicht für besseres TTFB entwickelt.',
          'Automatisierte Offer-Engine zur Optimierung des Warenkorbwerts gebaut.',
          'Post-Order-Middleware und interne Tracking-Tools entwickelt.',
          'SSR mit React & Hydrogen sorgte für +20% Engagement und 15–20% mehr Conversion.',
          'Legacy-Apps zu React & TypeScript modernisiert (250+ Features, +30% Velocity).',
        ],
      },
      brane: {
        role: 'Softwareentwickler',
        period: 'Juni 2024 – Sept 2024',
        badge: 'BACKEND',
        summary: 'Modulare Backend-Dienste für Kurse, Prüfungen und Verwaltung.',
        highlights: [
          'Skalierbare REST-APIs mit Node.js und Express.js entwickelt.',
          'Auth, RBAC und Caching steigerten die API-Geschwindigkeit um 30%.',
        ],
      },
      'nit-silchar': {
        role: 'B.Tech in Informatik (Computer Science)',
        period: 'Abschluss Mai 2024',
        badge: 'GPA 9.39 / 10',
        summary: 'Starkes Fundament in Algorithmen, Datenstrukturen und verteilten Systemen.',
        highlights: [
          'Abschluss mit herausragendem GPA von 9.39 / 10.',
          'Mehrere Full-Stack-Plattformen, Echtzeit-Tools und KI-Prototypen umgesetzt.',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'Rollenbasierte Blutbank-Plattform', description: 'Full-Stack-App mit JWT/OAuth2, Echtzeit-Bestandsanalysen (Recharts) und Freigaben.', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'KI-Aktienberichte & Alert-Pipeline', description: 'Next.js, Inngest-Jobs, Better Auth, MongoDB und automatisierte E-Mail-Briefings.', metric: 'Event-KI' },
      'prod-ecom-backend': { tagline: 'Modulares E-Commerce-Backend', description: 'Produktionsreifes Backend mit TypeScript, Express, PostgreSQL, Docker, Zod und Pino.', metric: 'Docker + Postgres' },
      goclean: { tagline: 'Intelligente KI-Abfallverwaltung', description: 'Kombiniert Gemini Vision, Neon Postgres, Drizzle ORM, Google Maps und Web3Auth.', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: 'Workspace & Kanban-Board', description: 'Team-Suite mit Jira-ähnlichen Kanban-Boards und Zod-validierten Tickets.', metric: 'Kanban-Engine' },
      'live-code-editor': { tagline: 'Kollaborativer Live-Code-Editor', description: 'Code-Streaming in Echtzeit mit Docker und GitHub Actions CI/CD.', metric: 'Docker Live' },
      shortwise: { tagline: 'Lokaler YouTube Shorts Tracker', description: 'Abhängigkeitsfreie Chrome MV3-Erweiterung mit Tageszielen und Datenexport.', metric: '0 Dependencies' },
      'credit-store-monorepo': { tagline: 'Full-Stack pnpm Monorepo', description: 'Frontend, Backend und geteilte TypeScript-Pakete in einem einheitlichen Workspace.', metric: 'Monorepo' },
      'ai-moderator': { tagline: 'Automatisierte KI-Ticket-Triage', description: 'Asynchrone Inngest-Pipeline zur Ticket-Klassifizierung und Assistenz.', metric: 'Async Pipeline' },
      'space-monkey-duel': { tagline: 'HTML5 Canvas Physik-Spiel', description: 'Zweispieler-Artilleriespiel mit dynamischem Wind und automatisierten Tests.', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'MERN-Shop mit Stripe-Checkout', description: 'Responsiver E-Commerce-Shop mit Auth, Stripe-Zahlungen und Admin-Panel.', metric: 'Stripe API' },
    },
  },

  ja: {
    experience: {
      mattel: {
        role: 'アソシエイト・ソフトウェアエンジニア (Platform)',
        period: '2026年9月 – 現在',
        badge: '現職',
        summary: 'Mattel Creations・American Girl のグローバルEC基盤と高負荷フラッシュセール安定化を担当。',
        highlights: [
          '2つの主要ECサイトのインハウス移行を主導し、6つ以上の重要ワークフローを解析・継承。',
          'オファー・決済・注文同期に関する15件以上の本番障害を解消。',
          '10回以上の大規模キャンペーンを高並列下で安定運用。',
          'REST・GraphQL・Webhook同期障害を修正し、手作業運用を廃止。',
        ],
      },
      incnut: {
        role: 'ソフトウェア開発者',
        period: '2024年9月 – 2026年9月',
        badge: '2年間',
        summary: 'SkinKraft / Vedix 向けヘッドレスEC・自動割引エンジン・SSRストアフロントを構築。',
        highlights: [
          'GraphQL & Shopify Storefront API共通層を構築しTTFBを改善。',
          'カート条件から最適割引を適用する自動オファーエンジンを開発。',
          '注文追跡用ミドルウェアと社内ツールを開発。',
          'React & Hydrogen SSRでエンゲージメント20%超・CVR 15〜20%向上を実現。',
          'React & TypeScriptへ刷新し開発速度30%向上・250+機能をリリース。',
        ],
      },
      brane: {
        role: 'ソフトウェアエンジニア',
        period: '2024年6月 – 2024年9月',
        badge: 'バックエンド',
        summary: '講座配信・評価・管理向けのモジュール型バックエンドを開発。',
        highlights: [
          'Node.js と Express.js で拡張性の高い REST API を構築。',
          '認証・RBAC・キャッシュにより API 応答速度を30%改善。',
        ],
      },
      'nit-silchar': {
        role: 'コンピュータサイエンス学士 (B.Tech CS)',
        period: '2024年5月 卒業',
        badge: 'GPA 9.39 / 10',
        summary: 'データ構造・アルゴリズム・分散システムの強固な基礎を習得。',
        highlights: [
          'GPA 9.39 / 10 の優秀な成績で卒業。',
          '複数のフルスタックアプリ、リアルタイムツール、AI試作を制作。',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'RBAC対応 血液バンク基盤', description: 'JWT/OAuth2認証とリアルタイム在庫分析(Recharts)・承認フローを備えたフルスタック基盤。', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'AI株式インサイト & 通知', description: 'Next.js・Inngest・Better Auth・MongoDBで自動レポートメールを配信。', metric: 'イベント駆動AI' },
      'prod-ecom-backend': { tagline: 'モジュール型ECバックエンド', description: 'TypeScript・Express・PostgreSQL・Docker・Zod・Pinoによる本番品質設計。', metric: 'Docker + Postgres' },
      goclean: { tagline: 'AIスマート廃棄物管理', description: 'Gemini Vision・Neon Postgres・Drizzle ORM・Google Maps・Web3Authを統合。', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: 'カンバン & チケット協業', description: 'Jira風カンバンボードとZodバリデーションを備えたチーム管理ツール。', metric: 'カンバン' },
      'live-code-editor': { tagline: 'リアルタイム共同コード編集', description: 'Docker化構成とGitHub Actions CI/CDでライブ配信型コード共有を実現。', metric: 'Docker Live' },
      shortwise: { tagline: 'YouTube Shorts 時間管理', description: '依存ゼロのChrome MV3拡張機能。目標設定・統計・エクスポート対応。', metric: '依存ゼロ' },
      'credit-store-monorepo': { tagline: 'pnpm ワークスペース基盤', description: 'フロントエンド・バックエンド・共通型を統合したスケーラブル構成。', metric: 'モノレポ' },
      'ai-moderator': { tagline: 'AIチケット自動分類', description: 'Inngestの非同期ワークフローで問い合わせを自動分類・補助。', metric: '非同期パイプライン' },
      'space-monkey-duel': { tagline: 'HTML5 Canvas 物理ゲーム', description: '風物理・角度調整・単体テスト付きの2人対戦ブラウザゲーム。', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'Stripe決済対応 MERN EC', description: '認証・Stripeチェックアウト・管理画面を備えたECサイト。', metric: 'Stripe API' },
    },
  },

  zh: {
    experience: {
      mattel: {
        role: '助理软件工程师，平台工程',
        period: '2026年9月 – 至今',
        badge: '当前职位',
        summary: '负责 Mattel Creations 与 American Girl 全球电商平台稳定性及高并发大促保障。',
        highlights: [
          '主导 2 大旗舰平台从外包向自研迁移，逆向接管 6+ 核心业务流程。',
          '解决 15+ 优惠、促销、结账与订单同步生产缺陷。',
          '保障 10+ 高并发营销活动与闪购稳定运行。',
          '修复 REST、GraphQL 与 Webhook 同步故障，消除人工维护。',
        ],
      },
      incnut: {
        role: '软件开发工程师',
        period: '2024年9月 – 2026年9月',
        badge: '2年',
        summary: '为 SkinKraft 与 Vedix 构建无头电商、自动优惠引擎及 SSR 店面。',
        highlights: [
          '搭建共享 GraphQL 与 Shopify Storefront API 层，显著改善 TTFB。',
          '开发自动优惠引擎，提升优惠使用率与客单价。',
          '构建订单后置中间件与内部异常追踪工具。',
          '使用 React 与 Hydrogen SSR 提升 20%+ 活跃度与 15–20% 转化率。',
          '将旧系统重构为模块化 React/TypeScript，交付 250+ 功能并提速 30%。',
        ],
      },
      brane: {
        role: '软件工程师',
        period: '2024年6月 – 2024年9月',
        badge: '后端',
        summary: '为课程、测评与后台管理打造模块化后端服务。',
        highlights: [
          '使用 Node.js 与 Express.js 构建高扩展 REST API。',
          '落地鉴权、RBAC 与缓存，API 响应速度提升 30%。',
        ],
      },
      'nit-silchar': {
        role: '计算机科学工学学士 (B.Tech CS)',
        period: '2024年5月 毕业',
        badge: 'GPA 9.39 / 10',
        summary: '扎实掌握数据结构、算法与分布式系统基础。',
        highlights: [
          '以 9.39 / 10 优异成绩毕业。',
          '在校期间独立交付多项全栈平台、实时协作工具与 AI 原型。',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: '基于角色的血库管理平台', description: '集成 JWT/OAuth2 与 RBAC，支持实时库存统计、Recharts 图表和审批流程。', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'AI 股票洞察与提醒管线', description: '基于 Next.js、Inngest、Better Auth 与 MongoDB 自动发送分析报告。', metric: '事件驱动 AI' },
      'prod-ecom-backend': { tagline: '模块化电商后端架构', description: '采用 TypeScript、Express、PostgreSQL、Docker、Zod 与 Pino 日志的生产级后端。', metric: 'Docker + Postgres' },
      goclean: { tagline: 'AI 智慧垃圾管理平台', description: '融合 Gemini Vision、Neon Postgres、Drizzle ORM、Google Maps 与 Web3Auth。', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: '团队看板与工单协作', description: '提供类 Jira 拖拽看板、认证流程与 Zod 校验工单管理。', metric: '看板引擎' },
      'live-code-editor': { tagline: '实时协作代码直播编辑器', description: '前后端容器化部署，结合 GitHub Actions CI/CD 实时同步代码。', metric: 'Docker 实时' },
      shortwise: { tagline: '本地优先 YouTube Shorts 统计', description: '零依赖 Chrome MV3 扩展，支持每日目标、统计与导出。', metric: '零依赖' },
      'credit-store-monorepo': { tagline: 'pnpm 全栈 Monorepo 架构', description: '统一管理前后端与共享 TypeScript 包的工程化仓库。', metric: 'Monorepo' },
      'ai-moderator': { tagline: '自动化 AI 工单分诊助手', description: '使用 Inngest 异步编排实现工单分类与智能回复。', metric: '异步管线' },
      'space-monkey-duel': { tagline: 'HTML5 Canvas 物理对战游戏', description: '含动态风力、角度/力度控制与单元测试的双人浏览器游戏。', metric: '60fps Canvas' },
      'stripe-mern': { tagline: '集成 Stripe 的 MERN 商城', description: '支持安全登录、密码重置、Stripe 支付与后台商品管理。', metric: 'Stripe API' },
    },
  },

  pt: {
    experience: {
      mattel: {
        role: 'Engenheiro de Software Associado, Platform Engineering',
        period: 'Set 2026 – Presente',
        badge: 'CARGO ATUAL',
        summary: 'Liderando a estabilidade das plataformas Mattel Creations e American Girl em picos de tráfego.',
        highlights: [
          'Liderei a transição de agência para interno em 2 plataformas e 6+ fluxos críticos.',
          'Resolvi 15+ defeitos de produção em ofertas, checkout e sincronização de pedidos.',
          'Apoiei 10+ campanhas e flash sales sob alta concorrência.',
          'Restaurei a sincronização entre REST, GraphQL e webhooks sem intervenção manual.',
        ],
      },
      incnut: {
        role: 'Desenvolvedor de Software',
        period: 'Set 2024 – Set 2026',
        badge: '2 ANOS',
        summary: 'Arquitetura headless, motor automático de ofertas e lojas SSR para SkinKraft e Vedix.',
        highlights: [
          'Construí uma camada compartilhada GraphQL & Shopify Storefront API melhorando TTFB.',
          'Criei motor automático de descontos otimizando o ticket médio.',
          'Desenvolvi middleware pós-pedido e ferramentas internas.',
          'SSR com React & Hydrogen gerando +20% engajamento e 15–20% mais conversão.',
          'Modernizei código legado para React & TypeScript (250+ features, +30% velocidade).',
        ],
      },
      brane: {
        role: 'Engenheiro de Software',
        period: 'Jun 2024 – Set 2024',
        badge: 'BACKEND',
        summary: 'Serviços backend modulares para cursos, avaliações e administração.',
        highlights: [
          'APIs REST escaláveis com Node.js e Express.js.',
          'Autenticação, RBAC e cache melhorando o tempo de resposta em 30%.',
        ],
      },
      'nit-silchar': {
        role: 'Bacharelado em Ciência da Computação (B.Tech CS)',
        period: 'Formado Mai 2024',
        badge: 'GPA 9.39 / 10',
        summary: 'Base sólida em estruturas de dados, algoritmos e sistemas distribuídos.',
        highlights: [
          'Formado com excelente GPA de 9.39 / 10.',
          'Desenvolveu apps full-stack, ferramentas em tempo real e protótipos de IA.',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'Plataforma de banco de sangue com RBAC', description: 'App full-stack com JWT/OAuth2, inventário em tempo real (Recharts) e aprovações.', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'Pipeline IA de relatórios financeiros', description: 'Next.js, Inngest, Better Auth e MongoDB automatizando briefings por e-mail.', metric: 'IA por Eventos' },
      'prod-ecom-backend': { tagline: 'Backend modular de e-commerce', description: 'Arquitetura robusta em TypeScript, Express, PostgreSQL, Docker, Zod e Pino.', metric: 'Docker + Postgres' },
      goclean: { tagline: 'Gestão inteligente de resíduos com IA', description: 'Integra Gemini Vision, Neon Postgres, Drizzle ORM, Google Maps e Web3Auth.', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: 'Workspace e quadro Kanban', description: 'Suíte para equipes com quadros Kanban estilo Jira e validação Zod.', metric: 'Motor Kanban' },
      'live-code-editor': { tagline: 'Editor colaborativo ao vivo', description: 'Transmissão de código em tempo real com Docker e CI/CD GitHub Actions.', metric: 'Docker Live' },
      shortwise: { tagline: 'Rastreador local de YouTube Shorts', description: 'Extensão Chrome MV3 sem dependências com metas diárias e exportação.', metric: '0 Dependências' },
      'credit-store-monorepo': { tagline: 'Monorepo full-stack pnpm', description: 'Frontend, backend e pacotes TypeScript compartilhados em um único workspace.', metric: 'Monorepo' },
      'ai-moderator': { tagline: 'Triagem IA automatizada de tickets', description: 'Pipeline assíncrono Inngest para classificação e assistência inteligente.', metric: 'Pipeline Async' },
      'space-monkey-duel': { tagline: 'Jogo de artilharia HTML5 Canvas', description: 'Jogo para 2 jogadores com vento dinâmico e testes automatizados.', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'Loja MERN com Stripe', description: 'E-commerce responsivo com login, checkout Stripe e painel administrativo.', metric: 'Stripe API' },
    },
  },

  ar: {
    experience: {
      mattel: {
        role: 'مهندس برمجيات مشارك، هندسة المنصات',
        period: 'سبتمبر 2026 – الحالي',
        badge: 'الوظيفة الحالية',
        summary: 'إدارة واستقرار منصات التجارة الإلكترونية Mattel Creations وAmerican Girl تحت الضغط العالي.',
        highlights: [
          'قيادة نقل 2 من المنصات الرئيسية من الوكالة إلى الفريق الداخلي وإتقان 6+ مسارات عمل.',
          'حل أكثر من 15 خللاً إنتاجياً في العروض والدفع ومزامنة الطلبات.',
          'دعم أكثر من 10 حملات تسويقية وعروض خاطفة عالية التزامن.',
          'استعادة مزامنة البيانات عبر REST وGraphQL وwebhooks دون تدخل يدوي.',
        ],
      },
      incnut: {
        role: 'مطور برمجيات',
        period: 'سبتمبر 2024 – سبتمبر 2026',
        badge: 'سنتان',
        summary: 'بناء تجارة إلكترونية Headless ومحرك عروض آلي وواجهات SSR لـ SkinKraft وVedix.',
        highlights: [
          'بناء طبقة GraphQL وShopify Storefront API مشتركة لتحسين سرعة TTFB.',
          'تطوير محرك عروض تلقائي يختار الخصم الأمثل ويرفع متوسط الطلب.',
          'تطوير برمجيات وسيطة لتتبع الطلبات ومزامنة الأنظمة اللاحقة.',
          'تجارب SSR باستخدام React وHydrogen حققت زيادة 20%+ في التفاعل و15–20% في التحويل.',
          'تحديث التطبيقات القديمة إلى React وTypeScript وتسليم 250+ ميزة بسرعة +30%.',
        ],
      },
      brane: {
        role: 'مهندس برمجيات',
        period: 'يونيو 2024 – سبتمبر 2024',
        badge: 'الواجهة الخلفية',
        summary: 'بناء خدمات خلفية مرنة لإدارة الدورات والتقييمات ولوحة الإدارة.',
        highlights: [
          'تطوير واجهات REST API قابلة للتوسع باستخدام Node.js وExpress.js.',
          'تطبيق المصادقة وRBAC والتخزين المؤقت لتحسين الاستجابة بنسبة 30%.',
        ],
      },
      'nit-silchar': {
        role: 'بكالوريوس علوم الحاسوب (B.Tech CS)',
        period: 'تخرج مايو 2024',
        badge: 'GPA 9.39 / 10',
        summary: 'أساس قوي في هياكل البيانات والخوارزميات والأنظمة الموزعة.',
        highlights: [
          'تخرج بمعدل متميز 9.39 / 10.',
          'تطوير عدة تطبيقات ويب متكاملة وأدوات فورية ونماذج ذكاء اصطناعي.',
        ],
      },
    },
    projects: {
      'blood-connect': { tagline: 'منصة بنك دم بنظام الصلاحيات', description: 'منصة متكاملة بـ JWT/OAuth2 وRBAC مع لوحات مخزون فورية بـ Recharts.', metric: 'RBAC + OAuth2' },
      'stock-report-ai': { tagline: 'تقارير أسهم مدعومة بالذكاء الاصطناعي', description: 'تطبيق Next.js وInngest وBetter Auth وMongoDB يرسل ملخصات السوق آلياً.', metric: 'ذكاء بالأحداث' },
      'prod-ecom-backend': { tagline: 'خلفية تجارة إلكترونية معيارية', description: 'مبنية بـ TypeScript وExpress وPostgreSQL وDocker وZod وسجلات Pino.', metric: 'Docker + Postgres' },
      goclean: { tagline: 'إدارة ذكية للنفايات بالذكاء الاصطناعي', description: 'يجمع بين Gemini Vision وNeon Postgres وDrizzle ORM وخرائط Google وWeb3Auth.', metric: 'Gemini Vision' },
      'twaigo-slack': { tagline: 'مساحة عمل ولوحة Kanban', description: 'نظام تعاون للفرق بلوحات Kanban شبيهة بـ Jira وتحقق Zod.', metric: 'محرك Kanban' },
      'live-code-editor': { tagline: 'محرر أكواد تعاوني مباشر', description: 'بث الأكواد مباشرة مع حاويات Docker وخطوط CI/CD عبر GitHub Actions.', metric: 'Docker مباشر' },
      shortwise: { tagline: 'متتبع YouTube Shorts محلي', description: 'إضافة Chrome MV3 بدون مكتبات خارجية مع أهداف يومية وتصدير بيانات.', metric: 'بدون اعتماديات' },
      'credit-store-monorepo': { tagline: 'مستودع موحد Full-Stack بـ pnpm', description: 'توحيد الواجهة الأمامية والخلفية وحزم TypeScript المشتركة.', metric: 'Monorepo' },
      'ai-moderator': { tagline: 'تصنيف التذاكر بالذكاء الاصطناعي', description: 'تدفق عمل غير متزامن عبر Inngest للفرز التلقائي والمساعد الذكي.', metric: 'خط أنابيب' },
      'space-monkey-duel': { tagline: 'لعبة فيزياء HTML5 Canvas', description: 'لعبة للاعبين مع رياح ديناميكية واختبارات تلقائية للقواعد.', metric: '60fps Canvas' },
      'stripe-mern': { tagline: 'متجر MERN مع مدفوعات Stripe', description: 'متجر إلكتروني متجاوب مع تسجيل دخول ودفع عبر Stripe ولوحة إدارة.', metric: 'Stripe API' },
    },
  },
}
