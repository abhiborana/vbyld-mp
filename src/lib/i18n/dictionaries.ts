export type Locale = "en" | "hi";

export const dictionaries = {
  en: {
    langName: "English",
    langToggle: "हिन्दी",
    langToggleAria: "Switch to Hindi",
    nav: {
      faq: "FAQ",
      mapTeams: "Map & teams",
      ask: "Ask",
      request: "My requests",
      whatsapp: "Join WhatsApp",
    },
    cta: {
      admin: "Message {name} on WhatsApp",
    },
    request: {
      cta: "Request change",
      title: "Request a team change",
      body: "Tell us what to fix. We will review and update the list.",
      name: "Your name",
      district: "District",
      mobile: "Mobile",
      type: "Request type",
      description: "What should change?",
      descriptionPlaceholder:
        "Example: Team 2 — replace X with Y, correct spelling…",
      submit: "Submit request",
      submitting: "Sending…",
      success: "Request sent. Save this page to track status.",
      viewMine: "View my requests",
      another: "Submit another",
      pageTitle: "My change requests",
      pageEmpty: "No saved requests on this phone yet. Submit one from home.",
      pageHint: "Requests on this device only (saved in your browser).",
      status: "Status",
      types: {
        "team-update": "Team update",
        "remove-member": "Remove member",
        "add-member": "Add member",
        "update-name": "Update name",
        "update-mobile": "Update mobile",
        "finalize-team": "Finalize team",
        "schedule-ppt-on-4th-dec": "Schedule PPT on 4th Dec",
      },
      statuses: {
        pending: "Pending",
        review: "In review",
        resolved: "Resolved",
        cancelled: "Cancelled",
      },
    },
    faq: {
      eyebrow: "VBYLD 2027 · Madhya Pradesh",
      title: "State Championship — simple answers",
      support:
        "Dates, hotel, tickets, PPT rules. Straight from the official group. No fluff.",
      heading: "Common questions",
      hint: "Tap a question to open.",
      filesTitle: "Files you may need",
      officialPage: "Official VBYLD page",
      stillStuck:
        "Still stuck? Read the FAQ above, use Ask VBYLD, or check the WhatsApp group. Message the admin only for personal issues (exam clash, letter).",
      quickFacts: [
        { label: "When", value: "4–5 Dec 2026" },
        { label: "Report by", value: "4 Dec, 10 AM" },
        { label: "Where", value: "TT Ground, Bhopal" },
        { label: "Ends", value: "5 Dec, 6 PM" },
      ],
      items: [
        {
          q: "When do I come? When does it end?",
          a: "Programme: 4 Dec 10 AM → 5 Dec 6 PM.\nYou can reach from 3 Dec after 12 PM.\nMust report at venue before 10 AM on 4 Dec.\nHotel room: 3 Dec (after 12 PM) till 6 Dec (before 12 PM).",
        },
        {
          q: "Where is the venue?",
          a: "TT Ground / TT Nagar Stadium, Bhopal.\nOpen Maps from the link at the top.\nMy Bharat volunteers help at the hotel and take you to the venue by bus.",
        },
        {
          q: "Hotel? Food? Local travel?",
          a: "Organisers manage hotel, food, and local transport.\nHotel name will be shared by 2 Dec.\nYou may book your own hotel — that cost is not reimbursed.\nStay needed on 4 and 5 Dec (moderator interview also happens).",
        },
        {
          q: "Will my train / bus ticket be refunded?",
          a: "Yes for participants from MP.\nAllowed: 3AC train, Vande Bharat Chair Car, Shatabdi Chair Car, or bus.\nKeep ticket photo. Online tickets are fine.\nNot reimbursed: own car, guardian tickets, or full fare from outside MP (only district-level amount).\nFill TA form at venue. Bring Aadhaar + bank details. Money goes to your account.",
        },
        {
          q: "What should I wear and bring?",
          a: "Formal dress.\nBring Aadhaar.\nBring ticket proof and bank details for the TA form.",
        },
        {
          q: "PPT topic, time, format?",
          a: "One topic (same as your essay): Tribal leadership, natural resources & inclusive development.\nUse the official template. Extra slides OK if you finish on time.\n6 minutes per team · ~2 minutes per person.\nMake one team PPT together.\nMarks are on individual performance + presentation.\nBetter to memorize — only ~2 minutes each.",
        },
        {
          q: "I have an exam on 4 or 5 Dec. What now?",
          a: "Exam on 5 Dec → your PPT can be done on 4 Dec.\nExam on 4 Dec morning → you can arrive that evening.\nNeed a recommendation letter for school/college? Contact admin once (footer link) — do not spam.",
        },
        {
          q: "I am also in Youth Parliament / VBYP same dates?",
          a: "Organisers will manage timing. Contact admin once with your case (footer link).",
        },
        {
          q: "Team member cannot come. Can 2 people present?",
          a: "Yes, 2 can present. 3 is best.\nTeam changes after 30 Nov are closed. Official list comes from organisers — do not flood the group.",
        },
        {
          q: "Who do I ask if I am confused?",
          a: "1) Read this FAQ.\n2) Use Ask VBYLD on this site.\n3) Check the WhatsApp group (top bar).\nAdmin only for personal cases — one clear message, not spam.",
        },
      ],
    },
    map: {
      badge: "Selected teams",
      title: "Your district on the map",
      body: "Tap a district. See that team below. Full list is under the map.",
      unmapped:
        "{count} newer districts are in the table but not drawn on this map yet.",
      selectDistrict: "Select a district",
      chooseHint: "Tap a pink district on the map.",
      selectedTitle: "Candidates — {name}",
      finalBadge: "Final",
      tableTitle: "All candidates",
      searchPlaceholder: "Search district, team, or name",
      columns: {
        district: "District",
        team: "Team",
        member: "Member",
        phone: "Phone",
      },
      empty: "No matching participants.",
      pageSize: "Rows",
      prev: "Prev",
      next: "Next",
      pageOf: "{page}/{total}",
      showing: "{from}–{to} of {count}",
    },
    resources: {
      badge: "Downloads",
      title: "Resources",
      body: "SOP, PPT template, results, info sheets.",
      download: "Download",
      items: {
        sop: {
          title: "SOP — State Championship",
          description: "Rules for the MP state round.",
        },
        ppt: {
          title: "PPT template",
          description: "Use this format for your presentation.",
        },
        results: {
          title: "Top 36 shortlist (national round)",
          description: "National level shortlist from the state PPT round.",
        },
        "results-district": {
          title: "Top 6 participants (district MP)",
          description: "District PPT result list.",
        },
        info: {
          title: "Programme info sheet",
          description: "Visual summary of the programme.",
        },
        "info-ai": {
          title: "Extra programme visual",
          description: "Extra reference graphic.",
        },
      },
    },
    chat: {
      trigger: "Ask VBYLD",
      title: "VBYLD assistant",
      intro:
        "Ask about dates, hotel, tickets, PPT, or teams. Else WhatsApp {name} ({phone}).",
      empty: "Try: “When do I report?” or “Is train ticket refunded?”",
      placeholder: "Ask a question…",
      send: "Send",
      thinking: "Thinking…",
    },
    footer: {
      admin: "Admin",
      madeWith: "Made with love by",
      developer: "@yuvagotlatent",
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
      faq: "सवाल",
      mapTeams: "मानचित्र",
      ask: "पूछें",
      request: "मेरे अनुरोध",
      whatsapp: "व्हाट्सऐप",
    },
    cta: {
      admin: "{name} को व्हाट्सऐप पर संदेश भेजें",
    },
    request: {
      cta: "बदलाव अनुरोध",
      title: "टीम बदलाव अनुरोध",
      body: "क्या ठीक करना है लिखो। हम रिव्यू करके लिस्ट अपडेट करेंगे।",
      name: "आपका नाम",
      district: "ज़िला",
      mobile: "मोबाइल",
      type: "अनुरोध प्रकार",
      description: "क्या बदलना है?",
      descriptionPlaceholder:
        "उदाहरण: टीम 2 — X की जगह Y, नाम सही करो…",
      submit: "अनुरोध भेजें",
      submitting: "भेजा जा रहा है…",
      success: "अनुरोध भेज दिया। स्टेटस देखने के लिए पेज सेव रखो।",
      viewMine: "मेरे अनुरोध देखें",
      another: "एक और भेजें",
      pageTitle: "मेरे बदलाव अनुरोध",
      pageEmpty: "इस फ़ोन पर अभी कोई अनुरोध नहीं। होम से भेजो।",
      pageHint: "सिर्फ इस डिवाइस के अनुरोध (ब्राउज़र में सेव)।",
      status: "स्थिति",
      types: {
        "team-update": "टीम अपडेट",
        "remove-member": "सदस्य हटाएँ",
        "add-member": "सदस्य जोड़ें",
        "update-name": "नाम सुधार",
        "update-mobile": "मोबाइल सुधार",
        "finalize-team": "टीम फाइनल",
        "schedule-ppt-on-4th-dec": "4 दिसंबर को PPT शेड्यूल",
      },
      statuses: {
        pending: "लंबित",
        review: "रिव्यू में",
        resolved: "हल",
        cancelled: "रद्द",
      },
    },
    faq: {
      eyebrow: "वीबीवाईएलडी 2027 · मध्य प्रदेश",
      title: "राज्य चैंपियनशिप — सादे जवाब",
      support:
        "तारीख, होटल, टिकट, पीपीटी नियम। आधिकारिक ग्रुप से। बिना घुमाव के।",
      heading: "आम सवाल",
      hint: "सवाल पर टैप करें।",
      filesTitle: "ज़रूरी फ़ाइलें",
      officialPage: "आधिकारिक वीबीवाईएलडी पेज",
      stillStuck:
        "फिर भी डाउट? ऊपर FAQ पढ़ो, Ask VBYLD यूज़ करो, या व्हाट्सऐप ग्रुप देखो। एडमिन को सिर्फ निजी मुद्दे (परीक्षा क्लैश, लेटर) पर एक बार मैसेज करें।",
      quickFacts: [
        { label: "कब", value: "4–5 दिसंबर 2026" },
        { label: "रिपोर्टिंग", value: "4 दिसंबर, सुबह 10" },
        { label: "कहाँ", value: "टीटी ग्राउंड, भोपाल" },
        { label: "खत्म", value: "5 दिसंबर, शाम 6" },
      ],
      items: [
        {
          q: "कब आना है? कब खत्म?",
          a: "प्रोग्राम: 4 दिसंबर सुबह 10 बजे से → 5 दिसंबर शाम 6 बजे तक।\n3 दिसंबर दोपहर 12 बजे के बाद आ सकते हो।\n4 दिसंबर सुबह 10 बजे से पहले वेन्यू पर रिपोर्टिंग ज़रूरी।\nहोटल रूम: 3 दिसंबर (12 बजे बाद) से 6 दिसंबर (12 बजे पहले) तक।",
        },
        {
          q: "वेन्यू कहाँ है?",
          a: "टीटी ग्राउंड / टीटी नगर स्टेडियम, भोपाल।\nऊपर Maps लिंक खोलो।\nमाई भारत वालंटियर होटल पर मदद करेंगे और बस से वेन्यू ले जाएँगे।",
        },
        {
          q: "होटल? खाना? लोकल यात्रा?",
          a: "होटल, खाना और लोकल ट्रांसपोर्ट आयोजक मैनेज करेंगे।\nहोटल का नाम 2 दिसंबर तक शेयर होगा।\nखुद होटल बुक कर सकते हो — वो पैसा रिफंड नहीं।\n4 और 5 दिसंबर रुकना पड़ेगा (मॉडरेटर इंटरव्यू भी होगा)।",
        },
        {
          q: "ट्रेन / बस टिकट का पैसा मिलेगा?",
          a: "हाँ — म.प्र. के प्रतिभागियों के लिए।\nमंज़ूर: 3AC ट्रेन, वंदे भारत चेयर कार, शताब्दी चेयर कार, या बस।\nटिकट की फोटो रखो। ऑनलाइन टिकट चलेगा।\nनहीं मिलेगा: खुद की गाड़ी, अभिभावक का टिकट, या राज्य के बाहर का पूरा किराया (सिर्फ ज़िला स्तर का अमाउंट)।\nवेन्यू पर टीए फॉर्म भरो। आधार + बैंक डिटेल ले आओ। पैसे अकाउंट में आएँगे।",
        },
        {
          q: "क्या पहनूँ? क्या ले जाऊँ?",
          a: "फॉर्मल ड्रेस।\nआधार कार्ड ले आओ।\nटिकट प्रूफ और बैंक डिटेल टीए फॉर्म के लिए ले आओ।",
        },
        {
          q: "पीपीटी टॉपिक, समय, फॉर्मेट?",
          a: "एक ही टॉपिक (एसे के जैसा): Tribal leadership, natural resources & inclusive development।\nआधिकारिक टेम्पलेट यूज़ करो। स्लाइड बढ़ा सकते हो, समय में खत्म हो।\nटीम को 6 मिनट · लगभग 2 मिनट प्रति व्यक्ति।\nएक साथ एक टीम पीपीटी बनाओ।\nअंक व्यक्तिगत परफॉर्मेंस + प्रेजेंटेशन पर।\nरट्टा करके जाओ बेहतर — सिर्फ ~2 मिनट मिलते हैं।",
        },
        {
          q: "4 या 5 दिसंबर को परीक्षा है?",
          a: "5 को परीक्षा → पीपीटी 4 को हो सकती है।\n4 सुबह परीक्षा → उसी दिन शाम आ सकते हो।\nस्कूल/कॉलेज लेटर चाहिए तो फुटर में एडमिन लिंक से एक बार संपर्क करें — स्पैम न करें।",
        },
        {
          q: "यूथ पार्लियामेंट / वीबीवाईपी भी उन्हीं तारीखों पर है?",
          a: "टाइमिंग मैनेज हो जाएगी। अपना केस बताकर फुटर के एडमिन लिंक से एक बार संपर्क करें।",
        },
        {
          q: "टीम में कोई नहीं आ रहा। 2 लोग दे सकते हैं?",
          a: "हाँ, 2 दे सकते हैं। 3 बेहतर है।\n30 नवंबर के बाद टीम चेंज बंद। ऑफिशियल लिस्ट आयोजक भेजेंगे — ग्रुप में बार-बार मत भेजो।",
        },
        {
          q: "कन्फ्यूजन हो तो किससे पूछूँ?",
          a: "1) यह FAQ पढ़ो।\n2) Ask VBYLD यूज़ करो।\n3) ऊपर व्हाट्सऐप ग्रुप देखो।\nएडमिन सिर्फ निजी केस के लिए — एक साफ मैसेज, स्पैम नहीं।",
        },
      ],
    },
    map: {
      badge: "चयनित टीमें",
      title: "मानचित्र पर अपना ज़िला",
      body: "ज़िला टैप करो। नीचे टीम दिखेगी। पूरी सूची नीचे है।",
      unmapped:
        "{count} नए ज़िले तालिका में हैं, पर इस मानचित्र पर अभी नहीं हैं।",
      selectDistrict: "ज़िला चुनें",
      chooseHint: "मानचित्र पर गुलाबी ज़िला टैप करें।",
      selectedTitle: "उम्मीदवार — {name}",
      finalBadge: "फाइनल",
      tableTitle: "सभी उम्मीदवार",
      searchPlaceholder: "ज़िला, टीम या नाम खोजें",
      columns: {
        district: "ज़िला",
        team: "टीम",
        member: "सदस्य",
        phone: "फ़ोन",
      },
      empty: "कोई मेल नहीं।",
      pageSize: "पंक्तियाँ",
      prev: "पिछला",
      next: "अगला",
      pageOf: "{page}/{total}",
      showing: "{from}–{to} / {count}",
    },
    resources: {
      badge: "डाउनलोड",
      title: "संसाधन",
      body: "एसओपी, पीपीटी टेम्पलेट, रिजल्ट, जानकारी।",
      download: "डाउनलोड",
      items: {
        sop: {
          title: "एसओपी — राज्य चैंपियनशिप",
          description: "म.प्र. राज्य राउंड के नियम।",
        },
        ppt: {
          title: "पीपीटी टेम्पलेट",
          description: "प्रेजेंटेशन के लिए यही फॉर्मेट।",
        },
        results: {
          title: "शीर्ष 36 शॉर्टलिस्ट (राष्ट्रीय राउंड)",
          description: "राज्य पीपीटी राउंड से राष्ट्रीय शॉर्टलिस्ट।",
        },
        "results-district": {
          title: "शीर्ष 6 प्रतिभागी (ज़िला म.प्र.)",
          description: "ज़िला पीपीटी रिजल्ट लिस्ट।",
        },
        info: {
          title: "कार्यक्रम जानकारी",
          description: "प्रोग्राम का सार।",
        },
        "info-ai": {
          title: "अतिरिक्त चित्र",
          description: "अतिरिक्त रेफरेंस।",
        },
      },
    },
    chat: {
      trigger: "पूछें",
      title: "वीबीवाईएलडी सहायक",
      intro:
        "तारीख, होटल, टिकट, पीपीटी या टीम पूछो। वरना {name} को व्हाट्सऐप ({phone})।",
      empty: "कोशिश: “रिपोर्टिंग कब?” या “ट्रेन टिकट रिफंड?”",
      placeholder: "सवाल लिखें…",
      send: "भेजें",
      thinking: "सोच रहा हूँ…",
    },
    footer: {
      admin: "एडमिन",
      madeWith: "प्यार से बनाया",
      developer: "@yuvagotlatent",
    },
    event: {
      round: "राज्य चैंपियनशिप राउंड — मध्य प्रदेश",
      dates: "4–5 दिसंबर 2026",
      city: "भोपाल",
      venue: "टीटी ग्राउंड, भोपाल",
      mapsCta: "मानचित्र खोलें",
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
