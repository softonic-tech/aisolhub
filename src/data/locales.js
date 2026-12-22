export const SUPPORTED_LOCALES = [
  { code: "en", label: "EN", flag: "🇺🇸", nativeName: "English", path: "/", dir: "ltr", ogLocale: "en_US" },
  { code: "ar", label: "AR", flag: "🇸🇦", nativeName: "العربية", path: "/ar", dir: "rtl", ogLocale: "ar_SA" },
  { code: "es", label: "ES", flag: "🇪🇸", nativeName: "Español", path: "/es", dir: "ltr", ogLocale: "es_ES" },
  { code: "fr", label: "FR", flag: "🇫🇷", nativeName: "Français", path: "/fr", dir: "ltr", ogLocale: "fr_FR" },
  { code: "de", label: "DE", flag: "🇩🇪", nativeName: "Deutsch", path: "/de", dir: "ltr", ogLocale: "de_DE" },
  { code: "sv", label: "SV", flag: "🇸🇪", nativeName: "Svenska", path: "/sv", dir: "ltr", ogLocale: "sv_SE" },
];

export const LOCALE_PAGES = {
  ar: {
    code: "ar",
    dir: "rtl",
    path: "/ar",
    ogLocale: "ar_SA",
    bannerPrompt: "هل تفضل تصفح الموقع باللغة العربية؟",
    bannerCta: "الانتقال إلى العربية",
    title: "AI Solution Hub (aisolhub) | خدمات الذكاء الاصطناعي، بوتات واتساب وإصلاح الأنظمة",
    description:
      "مزود حلول وبرمجيات الذكاء الاصطناعي في السعودية والإمارات ودبي: وكلاء الذكاء الاصطناعي، بوتات واتساب، مواقع وتطبيقات الذكاء الاصطناعي، إصلاح CRM و GoHighLevel وإصلاح السيرفرات والاستضافة.",
    keywords:
      "خدمات الذكاء الاصطناعي, برمجة بوت واتساب, وكلاء الذكاء الاصطناعي, شات بوت ذكاء اصطناعي, أتمتة الأعمال, إصلاح CRM, إصلاح GoHighLevel, إصلاح السيرفر والاستضافة, تصميم موقع بالذكاء الاصطناعي, تطبيقات الذكاء الاصطناعي, شركة ذكاء اصطناعي السعودية, شركة ذكاء اصطناعي دبي والإمارات, مطور مواقع ببتيدات",
    kicker: "استوديو الذكاء الاصطناعي والأتمتة للسعودية والإمارات",
    h1: "أتمت أعمالك بالذكاء الاصطناعي وركز على نمو شركتك.",
    lead:
      "نبني وكلاء الذكاء الاصطناعي، بوتات واتساب وخدمة العملاء، مواقع وتطبيقات وأدوات الذكاء الاصطناعي، كما نصلح أنظمة CRM و GoHighLevel والسيرفرات والاستضافة بسرعة للشركات في الرياض وجدة ودبي وأبوظبي.",
    primaryCta: "احجز تدقيقاً مجانياً عبر واتساب",
    secondaryCta: "تصفح أعمالنا السابقة",
    waPrefill: "مرحباً aisolhub، أحتاج مساعدة في خدمات الذكاء الاصطناعي أو إصلاح الأنظمة.",
    regionsLabel: "نخدم الشركات في:",
    hubs: ["الرياض", "جدة", "الدمام", "دبي", "أبوظبي", "الشارقة"],
    areaServed: [
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "City", name: "Riyadh" },
      { "@type": "City", name: "Jeddah" },
      { "@type": "City", name: "Dubai" },
      { "@type": "City", name: "Abu Dhabi" },
    ],
    servicesHeading: "خدمات الذكاء الاصطناعي والحلول التقنية",
    servicesSub: "أنظمة عملية جاهزة للتشغيل الفوري مع ملكية كاملة للكود والحسابات.",
    services: [
      {
        title: "وكلاء الذكاء الاصطناعي وبوتات واتساب",
        detail:
          "بوتات ذكاء اصطناعي عبر واتساب الرسمي والموقع وإنستغرام ترد على العملاء بالعربية والإنجليزية خلال ثوانٍ، وتؤهل العملاء وتحجز المواعيد تلقائياً.",
        href: "/services/whatsapp-ai-chatbot",
      },
      {
        title: "مواقع وتطبيقات وبرمجيات الذكاء الاصطناعي",
        detail:
          "تطوير برمجيات ذكاء اصطناعي مخصصة، مواقع سريعة متوافقة مع محركات البحث، تطبيقات ويب وأدوات تحرير محتوى بالذكاء الاصطناعي.",
        href: "/services/ai-software-websites-apps",
      },
      {
        title: "إصلاح CRM و GoHighLevel وأتمتة n8n",
        detail:
          "إصلاح سريع لمشاكل GoHighLevel و HubSpot و Zoho، وربط webhooks و n8n و Make و Zapier لضمان عدم ضياع أي عميل محتمل.",
        href: "/services/crm-ghl-fixes",
      },
      {
        title: "إصلاح السيرفرات والاستضافة والسرعة",
        detail:
          "حل أعطال الاستضافة و VPS و AWS و Cloudflare و SSL و DNS وأخطاء 502 و 504 وتحسين سرعة الموقع ووصول الرسائل للبريد الوارد.",
        href: "/services/hosting-server-fixes",
      },
      {
        title: "موظف استقبال صوتي بالذكاء الاصطناعي",
        detail:
          "وكيل صوتي ذكي يرد على المكالمات على مدار الساعة، يحجز المواعيد في التقويم ويسجل ملخص المكالمة مباشرة في نظام CRM.",
        href: "/services/ai-voice-receptionist",
      },
      {
        title: "تطوير وأتمتة متاجر الببتيدات البحثية",
        detail:
          "خبرة عملية في بناء وأتمتة متاجر الببتيدات، بوابات شهادات التحليل COA، تنبيهات المخزون واستعادة السلات المتروكة عبر واتساب.",
        href: "/services/peptides-website-builder",
      },
    ],
    faqHeading: "الأسئلة الشائعة",
    faqs: [
      {
        q: "هل تعمل بوتات واتساب والذكاء الاصطناعي باللغتين العربية والإنجليزية؟",
        a: "نعم. نقوم بإعداد وكلاء الذكاء الاصطناعي وبوتات واتساب للرد بطلاقة باللغتين العربية والإنجليزية اعتماداً على أسعارك وبيانات شركتك الحقيقية.",
      },
      {
        q: "كم يستغرق إصلاح مشاكل GoHighLevel أو CRM أو السيرفر؟",
        a: "يتم تشخيص أغلب الأعطال العاجلة في نفس اليوم وإصلاحها خلال 24 إلى 72 ساعة مع اختبار كامل على البيانات الفعلية.",
      },
      {
        q: "هل نمتلك كامل الكود والحسابات والسيرفرات؟",
        a: "بالتأكيد. تبقى جميع الحسابات والدومينات والسيرفرات وبيانات العملاء مملوكة لك بنسبة 100% دون أي قيود.",
      },
    ],
    ctaHeading: "هل تحتاج خدمة ذكاء اصطناعي أو إصلاحاً عاجلاً؟",
    ctaText: "راسلنا على واتساب بتفاصيل مشروعك أو المشكلة التقنية وسنرد سريعاً بحجز جلسة تدقيق مجانية لمدة 20 دقيقة وعرض سعر ثابت.",
    ctaButton: "ابدأ التدقيق المجاني عبر واتساب",
    navLabels: { services: "الخدمات", work: "الأعمال", home: "الرئيسية", english: "English" },
  },

  es: {
    code: "es",
    dir: "ltr",
    path: "/es",
    ogLocale: "es_ES",
    bannerPrompt: "¿Prefieres ver este sitio en español?",
    bannerCta: "Ver en Español",
    title: "AI Solution Hub (aisolhub) | Servicios de IA, Chatbots, CRM y Servidores",
    description:
      "Proveedores de software de IA en España: agentes de IA, bots y chatbots de WhatsApp, páginas web y apps con IA, reparación de CRM y GoHighLevel, servidores y desarrollo de tiendas de péptidos.",
    keywords:
      "servicios de ia, proveedores de software ia, agentes de ia, bots de ia, chatbot ia whatsapp, automatizacion ia españa, arreglos crm, soporte gohighlevel ghl, reparacion hosting y servidores, crear web con ia, aplicaciones ia, automatizacion n8n españa, desarrollador tienda peptidos",
    kicker: "Estudio de IA, software y automatización para España",
    h1: "Automatiza el trabajo repetitivo con IA y haz crecer tu negocio.",
    lead:
      "Desarrollamos agentes de IA, chatbots de WhatsApp y web, software, sitios web y apps con inteligencia artificial, además de soluciones rápidas para CRM, GoHighLevel, servidores, hosting y tiendas de péptidos en Madrid, Barcelona, Valencia y toda España.",
    primaryCta: "Reservar auditoría gratuita por WhatsApp",
    secondaryCta: "Ver proyectos reales",
    waPrefill: "Hola aisolhub, necesito ayuda con servicios de IA, automatización o soporte técnico.",
    regionsLabel: "Atendemos empresas en:",
    hubs: ["Madrid", "Barcelona", "Valencia", "Sevilla", "Málaga", "Bilbao"],
    areaServed: [
      { "@type": "Country", name: "Spain" },
      { "@type": "City", name: "Madrid" },
      { "@type": "City", name: "Barcelona" },
      { "@type": "City", name: "Valencia" },
    ],
    servicesHeading: "Servicios de IA y soluciones técnicas",
    servicesSub: "Sistemas en producción listos para operar, con propiedad total del código y tus cuentas.",
    services: [
      {
        title: "Agentes de IA, Bots y Chatbots de WhatsApp",
        detail:
          "Asistentes de IA en español conectados a WhatsApp Business API, tu web e Instagram que responden al instante, califican leads y agendan citas en tu CRM.",
        href: "/services/whatsapp-ai-chatbot",
      },
      {
        title: "Software de IA, Webs, Apps y Editores a Medida",
        detail:
          "Creamos páginas web rápidas optimizadas para SEO, aplicaciones web con IA, plataformas SaaS y editores inteligentes adaptados a tus flujos internos.",
        href: "/services/ai-software-websites-apps",
      },
      {
        title: "Reparación de CRM, GoHighLevel (GHL) y n8n",
        detail:
          "Solucionamos fallos en GoHighLevel, HubSpot, Zoho, Salesforce, n8n, Make y Zapier: webhooks rotos, duplicados, entregas de email y sincronización de leads.",
        href: "/services/crm-ghl-fixes",
      },
      {
        title: "Arreglos de Hosting, Servidores y Velocidad",
        detail:
          "Resolvemos caídas, errores 502 y 504, Cloudflare, DNS, certificados SSL, SPF/DKIM/DMARC, migraciones VPS sin cortes y optimización de velocidad.",
        href: "/services/hosting-server-fixes",
      },
      {
        title: "Recepcionista Telefónico con IA 24/7",
        detail:
          "Agentes de voz con IA que contestan llamadas en todo momento, reservan citas directamente en tu calendario y registran el resumen en tu CRM.",
        href: "/services/ai-voice-receptionist",
      },
      {
        title: "Desarrollo y Automatización de Webs de Péptidos",
        detail:
          "Experiencia real con tiendas de péptidos de investigación: diseño rápido, portales de certificados COA, alertas de stock y soporte por IA.",
        href: "/services/peptides-website-builder",
      },
    ],
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Los chatbots y agentes de IA funcionan de forma natural en español?",
        a: "Sí. Entrenamos los agentes con tus precios, catálogo y políticas para que respondan en español natural y profesional en WhatsApp, web y teléfono.",
      },
      {
        q: "¿Podemos alojar n8n y los datos en servidores de la Unión Europea por RGPD?",
        a: "Sí. Implementamos servidores propios en Europa como Hetzner, AWS o DigitalOcean para que tus datos y automatizaciones cumplan con el RGPD.",
      },
      {
        q: "¿Qué tan rápido resuelven errores urgentes de CRM, GHL o servidor?",
        a: "Diagnosticamos la mayoría de los fallos críticos el mismo día y entregamos la corrección probada en un plazo de 24 a 72 horas.",
      },
    ],
    ctaHeading: "¿Necesitas implementar IA o solucionar un fallo técnico hoy?",
    ctaText: "Escríbenos por WhatsApp explicando qué quieres crear o reparar. Te respondemos rápido con una auditoría gratuita de 20 minutos y presupuesto cerrado.",
    ctaButton: "Iniciar auditoría gratuita en WhatsApp",
    navLabels: { services: "Servicios", work: "Proyectos", home: "Inicio", english: "English" },
  },

  fr: {
    code: "fr",
    dir: "ltr",
    path: "/fr",
    ogLocale: "fr_FR",
    bannerPrompt: "Préférez-vous consulter ce site en français ?",
    bannerCta: "Voir en Français",
    title: "AI Solution Hub (aisolhub) | Services IA, Agents IA, CRM et Serveurs",
    description:
      "Fournisseur de logiciels IA en France : agents IA, chatbots WhatsApp, sites web et applications IA, dépannage CRM et GoHighLevel, maintenance serveur et hébergement, et boutiques peptides.",
    keywords:
      "services ia france, fournisseur logiciel ia, agents ia, chatbot ia whatsapp, automatisation ia, reparation crm, expert gohighlevel ghl france, depannage serveur et hebergement, creer site web ia, applications ia, automatisation n8n france, developpeur boutique peptides",
    kicker: "Studio IA, logiciels sur mesure et automatisation pour la France",
    h1: "Automatisez vos opérations avec l'IA et accélérez votre croissance.",
    lead:
      "Nous concevons des agents IA, chatbots WhatsApp et web, logiciels, sites et applications IA, et assurons le dépannage rapide de CRM, GoHighLevel, serveurs, hébergements et boutiques peptides pour les entreprises à Paris, Lyon, Marseille et dans toute la France.",
    primaryCta: "Réserver un audit gratuit sur WhatsApp",
    secondaryCta: "Voir nos réalisations",
    waPrefill: "Bonjour aisolhub, j'ai besoin d'aide pour des services IA, une automatisation ou un dépannage technique.",
    regionsLabel: "Nous accompagnons les entreprises à :",
    hubs: ["Paris", "Lyon", "Marseille", "Toulouse", "Bordeaux", "Lille"],
    areaServed: [
      { "@type": "Country", name: "France" },
      { "@type": "City", name: "Paris" },
      { "@type": "City", name: "Lyon" },
      { "@type": "City", name: "Marseille" },
    ],
    servicesHeading: "Services IA et ingénierie technique",
    servicesSub: "Des systèmes concrets mis en production, avec propriété complète du code et de vos comptes.",
    services: [
      {
        title: "Agents IA, Bots et Chatbots WhatsApp",
        detail:
          "Assistants IA en français connectés à WhatsApp Business API, votre site et Instagram pour répondre en quelques secondes, qualifier les prospects et réserver des rendez-vous.",
        href: "/services/whatsapp-ai-chatbot",
      },
      {
        title: "Logiciels IA, Sites Web, Applications et Éditeurs",
        detail:
          "Développement de sites IA rapides et optimisés SEO, applications métier, outils SaaS et éditeurs IA personnalisés pour vos équipes.",
        href: "/services/ai-software-websites-apps",
      },
      {
        title: "Dépannage CRM, GoHighLevel (GHL) et n8n",
        detail:
          "Correction rapide des workflows GoHighLevel, HubSpot, Zoho, Salesforce, n8n, Make et Zapier, webhooks cassés, doublons et synchronisation des leads.",
        href: "/services/crm-ghl-fixes",
      },
      {
        title: "Dépannage Hébergement, Serveurs et Performance",
        detail:
          "Résolution des pannes 502 et 504, Cloudflare, DNS, SSL, délivrabilité email SPF/DKIM/DMARC, migrations VPS sans coupure et optimisation de vitesse.",
        href: "/services/hosting-server-fixes",
      },
      {
        title: "Standard Téléphonique IA 24h/24",
        detail:
          "Réceptionniste vocal IA naturel qui répond aux appels en continu, planifie les créneaux dans votre agenda et enregistre le résumé dans votre CRM.",
        href: "/services/ai-voice-receptionist",
      },
      {
        title: "Création et Automatisation de Sites Peptides",
        detail:
          "Expérience avérée sur des boutiques de peptides de recherche : boutique rapide, portail certificats COA, alertes stock et support client IA.",
        href: "/services/peptides-website-builder",
      },
    ],
    faqHeading: "Questions fréquentes",
    faqs: [
      {
        q: "Vos chatbots et agents IA répondent-ils naturellement en français ?",
        a: "Oui. Chaque agent IA est configuré sur vos tarifs, documents et règles métier pour converser de façon fluide et précise en français.",
      },
      {
        q: "Pouvez-vous héberger n8n et les données en Europe pour le RGPD ?",
        a: "Oui. Nous déployons des instances n8n auto-hébergées et des bases de données sur des serveurs européens comme Hetzner, AWS ou DigitalOcean.",
      },
      {
        q: "Sous quel délai intervenez-vous sur un problème urgent CRM ou serveur ?",
        a: "Les pannes critiques sur GoHighLevel, CRM, webhooks ou hébergement sont diagnostiquées le jour même et corrigées sous 24 à 72 heures.",
      },
    ],
    ctaHeading: "Un projet IA ou un problème technique urgent à régler ?",
    ctaText: "Envoyez-nous un message sur WhatsApp avec votre besoin. Nous planifions un audit gratuit de 20 minutes et vous remettons un devis fixe et clair.",
    ctaButton: "Démarrer l'audit gratuit sur WhatsApp",
    navLabels: { services: "Services", work: "Projets", home: "Accueil", english: "English" },
  },

  de: {
    code: "de",
    dir: "ltr",
    path: "/de",
    ogLocale: "de_DE",
    bannerPrompt: "Möchten Sie diese Seite auf Deutsch ansehen?",
    bannerCta: "Auf Deutsch ansehen",
    title: "AI Solution Hub (aisolhub) | KI Services, KI Agenten, CRM und Server Hilfe",
    description:
      "KI Software Anbieter für Deutschland: KI Agenten, WhatsApp Chatbots, KI Websites und Apps, GoHighLevel und CRM Reparatur, Server und Hosting Fixes sowie Peptid Webentwicklung.",
    keywords:
      "ki services deutschland, ki software anbieter, ki agenten, ki chatbot whatsapp, ki automatisierung, crm fehler beheben, gohighlevel ghl hilfe, hosting und server reparatur, ki website erstellen, ki apps entwicklung, n8n automatisierung deutschland, peptid shop entwickler",
    kicker: "KI Studio, Softwareentwicklung und Automatisierung für Deutschland",
    h1: "Automatisieren Sie Routinearbeit mit KI und skalieren Sie Ihr Geschäft.",
    lead:
      "Wir entwickeln KI Agenten, WhatsApp und Web Chatbots, individuelle KI Software, Websites und Apps und beheben schnell Probleme in CRM, GoHighLevel, Hosting, Servern und n8n Workflows für Unternehmen in Berlin, München, Hamburg und ganz Deutschland.",
    primaryCta: "Kostenloses Audit über WhatsApp buchen",
    secondaryCta: "Referenzen ansehen",
    waPrefill: "Hallo aisolhub, ich brauche Unterstützung bei KI Services, Automatisierung oder technischer Fehlerbehebung.",
    regionsLabel: "Wir betreuen Unternehmen in:",
    hubs: ["Berlin", "München", "Hamburg", "Frankfurt", "Köln", "Zürich"],
    areaServed: [
      { "@type": "Country", name: "Germany" },
      { "@type": "City", name: "Berlin" },
      { "@type": "City", name: "Munich" },
      { "@type": "City", name: "Hamburg" },
      { "@type": "City", name: "Frankfurt" },
    ],
    servicesHeading: "KI Services und technische Lösungen",
    servicesSub: "Produktionsreife Systeme mit voller Code Eigentümerschaft und DSGVO bewusster Architektur.",
    services: [
      {
        title: "KI Agenten, Bots und WhatsApp Chatbots",
        detail:
          "Deutschsprachige KI Assistenten für WhatsApp Business API, Website und Instagram, die Anfragen in Sekunden beantworten, Leads qualifizieren und Termine buchen.",
        href: "/services/whatsapp-ai-chatbot",
      },
      {
        title: "KI Software, Websites, Apps und KI Editoren",
        detail:
          "Entwicklung schneller SEO optimierter KI Websites, maßgeschneiderter Web Apps, SaaS Produkte und interner KI Editoren für Content und Dokumente.",
        href: "/services/ai-software-websites-apps",
      },
      {
        title: "CRM Reparatur, GoHighLevel (GHL) und n8n",
        detail:
          "Schnelle Fehlerbehebung für GoHighLevel, HubSpot, Zoho, Salesforce, n8n, Make und Zapier inklusive defekter Webhooks, Dubletten und Lead Sync.",
        href: "/services/crm-ghl-fixes",
      },
      {
        title: "Hosting, Server Reparatur und Performance",
        detail:
          "Behebung von Ausfällen, 502 und 504 Fehlern, Cloudflare, DNS, SSL, SPF/DKIM/DMARC E Mail Zustellbarkeit sowie VPS und Hetzner Migrationen ohne Downtime.",
        href: "/services/hosting-server-fixes",
      },
      {
        title: "KI Telefonassistent rund um die Uhr",
        detail:
          "Natürliche KI Sprachagenten, die Anrufe jederzeit annehmen, Termine direkt im Kalender buchen und Gesprächsnotizen sauber im CRM speichern.",
        href: "/services/ai-voice-receptionist",
      },
      {
        title: "Peptid Website Entwicklung und Shop Automatisierung",
        detail:
          "Praxiserfahrung mit Forschungspeptid Shops: schnelle Storefronts, COA Chargenprüfung, Bestandsmeldungen und KI Kundensupport.",
        href: "/services/peptides-website-builder",
      },
    ],
    faqHeading: "Häufige Fragen",
    faqs: [
      {
        q: "Können n8n und KI Workflows DSGVO konform auf deutschen Servern laufen?",
        a: "Ja. Wir richten selbst gehostete n8n Instanzen und Datenbanken direkt auf Ihren Hetzner oder AWS Frankfurt Servern mit klaren Zugriffsrechten ein.",
      },
      {
        q: "Antworten die KI Chatbots zuverlässig auf Deutsch und Englisch?",
        a: "Ja. Alle Bots werden auf Ihre echten Preise, Dokumente und Richtlinien trainiert und antworten natürlich auf Deutsch sowie bei Bedarf mehrsprachig.",
      },
      {
        q: "Wie schnell beheben Sie akute CRM, GHL oder Server Probleme?",
        a: "Dringende Fehler in GoHighLevel, HubSpot, n8n oder auf dem Hosting Server analysieren wir meist noch am selben Tag und lösen sie innerhalb von 24 bis 72 Stunden.",
      },
    ],
    ctaHeading: "Brauchen Sie KI Automatisierung oder schnelle technische Hilfe?",
    ctaText: "Schreiben Sie uns kurz auf WhatsApp, was gebaut oder repariert werden soll. Nach einem kostenlosen 20 Minuten Audit erhalten Sie ein klares Festpreisangebot.",
    ctaButton: "Kostenloses Audit auf WhatsApp starten",
    navLabels: { services: "Leistungen", work: "Referenzen", home: "Startseite", english: "English" },
  },

  sv: {
    code: "sv",
    dir: "ltr",
    path: "/sv",
    ogLocale: "sv_SE",
    bannerPrompt: "Vill du se den här sidan på svenska?",
    bannerCta: "Visa på Svenska",
    title: "AI Solution Hub (aisolhub) | AI Tjänster, AI Agenter, CRM och Serverhjälp",
    description:
      "Leverantör av AI mjukvara i Sverige: AI agenter, WhatsApp chattbotar, AI hemsidor och appar, CRM och GoHighLevel felsökning, server och hosting fixar samt peptid webbplatser.",
    keywords:
      "ai tjanster sverige, ai mjukvara leverantor, ai agenter, ai chatbot whatsapp, ai automatisering sverige, crm felsokning, gohighlevel ghl hjalp, hosting och server fix, bygga ai hemsida, ai appar utveckling, n8n automatisering sverige, peptid hemsida utvecklare",
    kicker: "AI studio, skräddarsydd mjukvara och automatisering för Sverige",
    h1: "Automatisera manuellt arbete med AI och få ditt företag att växa.",
    lead:
      "Vi bygger AI agenter, WhatsApp och webbchattbotar, AI hemsidor, appar och verktyg samt löser akuta fel i CRM, GoHighLevel, hosting, servrar och n8n flöden för företag i Stockholm, Göteborg, Malmö och hela Sverige.",
    primaryCta: "Boka gratis 20 minuters audit på WhatsApp",
    secondaryCta: "Se kundcase",
    waPrefill: "Hej aisolhub, jag behöver hjälp med AI tjänster, automatisering eller teknisk felsökning.",
    regionsLabel: "Vi hjälper företag i:",
    hubs: ["Stockholm", "Göteborg", "Malmö", "Uppsala", "Västerås", "Lund"],
    areaServed: [
      { "@type": "Country", name: "Sweden" },
      { "@type": "City", name: "Stockholm" },
      { "@type": "City", name: "Gothenburg" },
      { "@type": "City", name: "Malmo" },
    ],
    servicesHeading: "AI tjänster och tekniska lösningar",
    servicesSub: "Färdiga produktionssystem med fullt ägande av kod, konton och EU anpassad drift.",
    services: [
      {
        title: "AI Agenter, Bottar och WhatsApp Chattbotar",
        detail:
          "Svenskspråkiga AI assistenter på WhatsApp Business API, din hemsida och Instagram som svarar på sekunder, kvalificerar leads och bokar möten i ditt CRM.",
        href: "/services/whatsapp-ai-chatbot",
      },
      {
        title: "AI Mjukvara, Hemsidor, Appar och AI Verktyg",
        detail:
          "Vi bygger snabba SEO optimerade AI hemsidor, anpassade webbappar, SaaS plattformar och AI redigeringsverktyg som effektiviserar ditt team.",
        href: "/services/ai-software-websites-apps",
      },
      {
        title: "CRM Fixar, GoHighLevel (GHL) och n8n",
        detail:
          "Snabb felsökning av trasiga GoHighLevel, HubSpot, Zoho, Salesforce, n8n, Make och Zapier flöden, webhooks, dubbletter och missade leads.",
        href: "/services/crm-ghl-fixes",
      },
      {
        title: "Hosting, Serverfixar och Snabbare Laddtid",
        detail:
          "Vi löser driftstopp, 502 och 504 fel, Cloudflare, DNS, SSL, e postleverans med SPF/DKIM/DMARC, VPS migreringar utan avbrott och databasprestanda.",
        href: "/services/hosting-server-fixes",
      },
      {
        title: "AI Telefonist dygnet runt",
        detail:
          "Naturliga AI röstassistenter som svarar på samtal 24/7, bokar tider direkt i din kalender och loggar hela samtalsreferatet i ditt CRM.",
        href: "/services/ai-voice-receptionist",
      },
      {
        title: "Utveckling och Automatisering av Peptidbutiker",
        detail:
          "Dokumenterad erfarenhet av e handel för forskningspeptider: snabba butiker, COA batchportaler, lagervarningar och AI kundsupport.",
        href: "/services/peptides-website-builder",
      },
    ],
    faqHeading: "Vanliga frågor",
    faqs: [
      {
        q: "Fungerar era AI chattbotar och agenter naturligt på svenska?",
        a: "Ja. Vi tränar botarna på dina priser, dokument och rutiner så att de svarar naturligt på svenska samt engelska vid behov.",
      },
      {
        q: "Kan vi köra n8n och data på europeiska servrar enligt GDPR?",
        a: "Ja. Vi sätter upp egen drift på EU servrar som Hetzner, AWS eller DigitalOcean så att all kunddata stannar under din fulla kontroll.",
      },
      {
        q: "Hur snabbt kan ni lösa akuta problem i CRM, GHL eller på servern?",
        a: "De flesta akuta fel i GoHighLevel, HubSpot, webhooks eller hosting diagnostiseras samma dag och åtgärdas inom 24 till 72 timmar.",
      },
    ],
    ctaHeading: "Behöver du AI tjänster eller snabb teknisk felsökning?",
    ctaText: "Skicka ett meddelande på WhatsApp och berätta vad du vill bygga eller fixa. Vi svarar snabbt med en kostnadsfri 20 minuters genomgång och ett fast pris.",
    ctaButton: "Starta gratis audit på WhatsApp",
    navLabels: { services: "Tjänster", work: "Kundcase", home: "Hem", english: "English" },
  },
};

export function getLocalePage(code) {
  return LOCALE_PAGES[code] || null;
}
