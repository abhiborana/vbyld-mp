export type Locale = "en" | "hi";

export const dictionaries = {
  en: {
    langName: "English",
    langToggle: "हिन्दी",
    langToggleAria: "Switch to Hindi",
    nav: {
      overview: "Overview",
      mapTeams: "Map & teams",
      resources: "Resources",
      ask: "Ask",
      whatsapp: "Join WhatsApp",
    },
    hero: {
      eyebrow: "My Bharat · VBYLD 2027",
      line1: "BE A YOUNG LEADER. ",
      line2: "SHAPE VIKSIT BHARAT.",
      support: "Madhya Pradesh State Championship Round — {dates}, {city}.",
      whatsappCta: "Join official WhatsApp",
      adminWhatsappCta: "WhatsApp {name}",
    },
    overview: {
      badge: "State championship",
      title: "Viksit Bharat Young Leaders Dialogue",
      body: "District PPT challenge winners gather here for schedules, selected teams, downloads, and support for the Madhya Pradesh state round.",
      officialPage: "Official VBYLD page",
      labels: {
        round: "Round",
        dates: "Dates",
        city: "City",
        venue: "Venue",
      },
      helpTitle: "Need help?",
      helpBody:
        "For clarifications on the state championship round, contact the coordinating admin or join the official WhatsApp group.",
      whatsappInvite: "WhatsApp invite",
    },
    map: {
      badge: "Selected teams",
      title: "Madhya Pradesh district map",
      body: "Top teams from the district PPT challenge. Click a district on the map or a row in the table. Phone numbers show last 4 digits only.",
      unmapped:
        "{count} newer districts are listed in the table but not drawn on the base map outline yet.",
      selectDistrict: "Select a district",
      chooseHint:
        "Choose a highlighted district to view Team 1 and Team 2 members.",
      tableTitle: "Teams table",
      searchPlaceholder: "Search district, team, or name",
      columns: {
        district: "District",
        team: "Team",
        member: "Member",
        phone: "Phone",
      },
      empty: "No matching participants.",
      pageSize: "Rows per page",
      prev: "Previous",
      next: "Next",
      pageOf: "Page {page} of {total}",
      showing: "Showing {from}–{to} of {count}",
    },
    resources: {
      badge: "Downloads",
      title: "Resources",
      body: "SOP, presentation template, district results sheet, and programme info — available in one place.",
      download: "Download",
      items: {
        sop: {
          title: "SOP — State Championship",
          description: "Standard operating procedure for the MP state round.",
        },
        ppt: {
          title: "PPT template",
          description:
            "Presentation template for the state championship round.",
        },
        results: {
          title: "Top 6 participants (district MP)",
          description: "District PPT challenge result list for Madhya Pradesh.",
        },
        info: {
          title: "Programme information sheet",
          description: "Visual summary of VBYLD programme details.",
        },
        "info-ai": {
          title: "Additional programme visual",
          description: "Extra reference graphic shared for the state round.",
        },
      },
    },
    chat: {
      trigger: "Ask VBYLD",
      title: "VBYLD assistant",
      intro:
        "Ask about dates, teams, downloads, or WhatsApp. For anything else, WhatsApp {name} ({phone}).",
      empty:
        "Try: “When is the MP state championship?” or “Who is selected from Bhopal?”",
      placeholder: "Ask a question…",
      send: "Send",
      thinking: "Thinking…",
    },
    footer: {
      admin: "Admin",
    },
    visitor: {
      title: "Welcome to VBYLD MP",
      body: "Share your name so we can support you better during the state championship. District is optional.",
      nameLabel: "Your name",
      namePlaceholder: "Enter your full name",
      districtLabel: "District (optional)",
      districtPlaceholder: "Select your district",
      districtNone: "Prefer not to say",
      submit: "Continue",
      skip: "Not now",
      nameRequired: "Name is required",
      error: "Could not save. Please try again.",
      success: "Thank you!",
    },
    event: {
      round: "State Championship Round — Madhya Pradesh",
      dates: "4–5 December 2026",
      city: "Bhopal",
      venue: "TT Ground, Bhopal",
      mapsCta: "Open in Maps",
    },
  },
  hi: {
    langName: "हिन्दी",
    langToggle: "English",
    langToggleAria: "अंग्रेज़ी में बदलें",
    nav: {
      overview: "परिचय",
      mapTeams: "मानचित्र और टीमें",
      resources: "संसाधन",
      ask: "पूछें",
      whatsapp: "व्हाट्सऐप से जुड़ें",
    },
    hero: {
      eyebrow: "माई भारत · वीबीवाईएलडी 2027",
      line1: "युवा नेता बनें। ",
      line2: "विकसित भारत गढ़ें।",
      support: "मध्य प्रदेश राज्य चैंपियनशिप राउंड — {dates}, {city}।",
      whatsappCta: "आधिकारिक व्हाट्सऐप से जुड़ें",
      adminWhatsappCta: "{name} को व्हाट्सऐप करें",
    },
    overview: {
      badge: "राज्य चैंपियनशिप",
      title: "विकसित भारत यंग लीडर्स डायलॉग",
      body: "ज़िला पीपीटी चैलेंज के विजेता यहाँ कार्यक्रम की जानकारी, चयनित टीमें, डाउनलोड और मध्य प्रदेश राज्य राउंड के सहयोग के लिए एकत्र होते हैं।",
      officialPage: "आधिकारिक वीबीवाईएलडी पृष्ठ",
      labels: {
        round: "राउंड",
        dates: "तिथियाँ",
        city: "शहर",
        venue: "स्थान",
      },
      helpTitle: "सहायता चाहिए?",
      helpBody:
        "राज्य चैंपियनशिप राउंड संबंधी स्पष्टीकरण के लिए समन्वयक से संपर्क करें या आधिकारिक व्हाट्सऐप समूह से जुड़ें।",
      whatsappInvite: "व्हाट्सऐप आमंत्रण",
    },
    map: {
      badge: "चयनित टीमें",
      title: "मध्य प्रदेश ज़िला मानचित्र",
      body: "ज़िला पीपीटी चैलेंज की शीर्ष टीमें। मानचित्र या तालिका से ज़िला चुनें। फ़ोन नंबर में केवल अंतिम 4 अंक दिखते हैं।",
      unmapped: "{count} नए ज़िले तालिका में हैं, पर आधार मानचित्र पर अभी अंकित नहीं हैं।",
      selectDistrict: "ज़िला चुनें",
      chooseHint: "टीम 1 और टीम 2 देखने के लिए हाइलाइट किया ज़िला चुनें।",
      tableTitle: "टीम तालिका",
      searchPlaceholder: "ज़िला, टीम या नाम खोजें",
      columns: {
        district: "ज़िला",
        team: "टीम",
        member: "सदस्य",
        phone: "फ़ोन",
      },
      empty: "कोई मेल खाता प्रतिभागी नहीं।",
      pageSize: "प्रति पृष्ठ पंक्तियाँ",
      prev: "पिछला",
      next: "अगला",
      pageOf: "पृष्ठ {page} / {total}",
      showing: "{count} में से {from}–{to} दिख रहे हैं",
    },
    resources: {
      badge: "डाउनलोड",
      title: "संसाधन",
      body: "एसओपी, प्रस्तुति टेम्पलेट, ज़िला परिणाम पत्रक और कार्यक्रम जानकारी — सब एक जगह।",
      download: "डाउनलोड",
      items: {
        sop: {
          title: "एसओपी — राज्य चैंपियनशिप",
          description: "मध्य प्रदेश राज्य राउंड की मानक संचालन प्रक्रिया।",
        },
        ppt: {
          title: "पीपीटी टेम्पलेट",
          description: "राज्य चैंपियनशिप राउंड के लिए प्रस्तुति टेम्पलेट।",
        },
        results: {
          title: "शीर्ष 6 प्रतिभागी (ज़िला म.प्र.)",
          description: "मध्य प्रदेश ज़िला पीपीटी चैलेंज परिणाम सूची।",
        },
        info: {
          title: "कार्यक्रम सूचना पत्रक",
          description: "वीबीवाईएलडी कार्यक्रम विवरण का दृश्य सार।",
        },
        "info-ai": {
          title: "अतिरिक्त कार्यक्रम चित्र",
          description: "राज्य राउंड हेतु साझा अतिरिक्त संदर्भ चित्र।",
        },
      },
    },
    chat: {
      trigger: "वीबीवाईएलडी से पूछें",
      title: "वीबीवाईएलडी सहायक",
      intro:
        "तिथियाँ, टीमें, डाउनलोड या व्हाट्सऐप के बारे में पूछें। अन्य जानकारी के लिए {name} को व्हाट्सऐप करें ({phone})।",
      empty: "कोशिश करें: “म.प्र. राज्य चैंपियनशिप कब है?” या “भोपाल से कौन चयनित है?”",
      placeholder: "अपना प्रश्न लिखें…",
      send: "भेजें",
      thinking: "सोच रहा हूँ…",
    },
    footer: {
      admin: "प्रशासक",
    },
    visitor: {
      title: "वीबीवाईएलडी म.प्र. में आपका स्वागत है",
      body: "राज्य चैंपियनशिप के दौरान बेहतर सहयोग के लिए अपना नाम साझा करें। ज़िला वैकल्पिक है।",
      nameLabel: "आपका नाम",
      namePlaceholder: "पूरा नाम लिखें",
      districtLabel: "ज़िला (वैकल्पिक)",
      districtPlaceholder: "अपना ज़िला चुनें",
      districtNone: "नहीं बताना चाहते",
      submit: "जारी रखें",
      skip: "अभी नहीं",
      nameRequired: "नाम आवश्यक है",
      error: "सेव नहीं हो सका। कृपया फिर कोशिश करें।",
      success: "धन्यवाद!",
    },
    event: {
      round: "राज्य चैंपियनशिप राउंड — मध्य प्रदेश",
      dates: "4–5 दिसंबर 2026",
      city: "भोपाल",
      venue: "टीटी ग्राउंड, भोपाल",
      mapsCta: "मानचित्र में खोलें",
    },
  },
} as const;

export type Dictionary = (typeof dictionaries)[Locale];

export const interpolate = (
  template: string,
  values: Record<string, string | number>,
) =>
  Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  );
