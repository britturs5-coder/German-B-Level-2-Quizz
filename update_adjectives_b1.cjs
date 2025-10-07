const fs = require('fs');

const newAdjectives = [
  {
    "Deutsch": "abhängig",
    "Englisch": "dependent",
    "Portugiesisch": "dependente",
    "Spanisch": "dependiente",
    "Französisch": "dépendant",
    "Italienisch": "dipendente",
    "Türkisch": "bağımlı",
    "Hindi": "निर्भर",
    "Urdu": "منسلک",
    "Tamil": "எதிர்மறை"
  },
  {
    "Deutsch": "absolut",
    "Englisch": "absolute",
    "Portugiesisch": "absoluto",
    "Spanisch": "absoluto",
    "Französisch": "absolu",
    "Italienisch": "assoluto",
    "Türkisch": "mutlak",
    "Hindi": "पूर्ण / अनित्य",
    "Urdu": "مکمل",
    "Tamil": "மூன்றாம"
  },
  {
    "Deutsch": "abwesend",
    "Englisch": "absent",
    "Portugiesisch": "ausente",
    "Spanisch": "ausente",
    "Französisch": "absent",
    "Italienisch": "assente",
    "Türkisch": "yok",
    "Hindi": "अनुपस्थित",
    "Urdu": "غائب",
    "Tamil": "இல்லை"
  },
  {
    "Deutsch": "aktiv",
    "Englisch": "active",
    "Portugiesisch": "ativo",
    "Spanisch": "activo",
    "Französisch": "actif",
    "Italienisch": "attivo",
    "Türkisch": "aktif",
    "Hindi": "सक्रिय",
    "Urdu": "فعال",
    "Tamil": "செயலில்"
  },
  {
    "Deutsch": "aktuell",
    "Englisch": "current / up to date",
    "Portugiesisch": "atual / atual",
    "Spanisch": "actual / actual",
    "Französisch": "actuel",
    "Italienisch": "attuale",
    "Türkisch": "güncel",
    "Hindi": "वर्तमान",
    "Urdu": "موجودہ",
    "Tamil": "தற்போதைய"
  },
  {
    "Deutsch": "allein",
    "Englisch": "alone / solitary",
    "Portugiesisch": "sozinho",
    "Spanisch": "solo",
    "Französisch": "seul",
    "Italienisch": "solo",
    "Türkisch": "yalnız",
    "Hindi": "अकेला",
    "Urdu": "اکیلا",
    "Tamil": "தனியாக"
  },
  {
    "Deutsch": "allgemein",
    "Englisch": "general / common",
    "Portugiesisch": "geral / comum",
    "Spanisch": "general / común",
    "Französisch": "général",
    "Italienisch": "generale",
    "Türkisch": "genel",
    "Hindi": "सामान्य",
    "Urdu": "عمومی",
    "Tamil": "பொது"
  },
  {
    "Deutsch": "alt",
    "Englisch": "old",
    "Portugiesisch": "velho",
    "Spanisch": "viejo",
    "Französisch": "vieux",
    "Italienisch": "vecchio",
    "Türkisch": "eski",
    "Hindi": "पुराना",
    "Urdu": "پرانا",
    "Tamil": "பழைய"
  },
  {
    "Deutsch": "alternativ",
    "Englisch": "alternative",
    "Portugiesisch": "alternativo",
    "Spanisch": "alternativo",
    "Französisch": "alternatif",
    "Italienisch": "alternativo",
    "Türkisch": "alternatif",
    "Hindi": "वैकल्पिक",
    "Urdu": "متبادل",
    "Tamil": "மாற்று"
  },
  {
    "Deutsch": "ähnlich",
    "Englisch": "similar",
    "Portugiesisch": "semelhante",
    "Spanisch": "similar",
    "Französisch": "similaire",
    "Italienisch": "simile",
    "Türkisch": "benzer",
    "Hindi": "समान",
    "Urdu": "مشابہ",
    "Tamil": "சோம்பல்"
  },
  {
    "Deutsch": "alltäglich",
    "Englisch": "everyday / commonplace",
    "Portugiesisch": "cotidiano",
    "Spanisch": "cotidiano",
    "Französisch": "quotidien",
    "Italienisch": "quotidiano",
    "Türkisch": "günlük",
    "Hindi": "दैनिक",
    "Urdu": "روزمرہ",
    "Tamil": "தினசரி"
  },
  {
    "Deutsch": "ängstlich",
    "Englisch": "anxious / fearful",
    "Portugiesisch": "ansioso / medroso",
    "Spanisch": "ansioso / temeroso",
    "Französisch": "craintif / anxieux",
    "Italienisch": "ansioso / pauroso",
    "Türkisch": "korkulu / endişeli",
    "Hindi": "डरपोक / घबराया",
    "Urdu": "پریشان / خوف زدہ",
    "Tamil": "பயமுள்ள"
  },
  {
    "Deutsch": "anstrengend",
    "Englisch": "exhausting / strenuous",
    "Portugiesisch": "esgotante / penoso",
    "Spanisch": "agotador / fatigante",
    "Französisch": "épuisant / pénible",
    "Italienisch": "estenuante / faticoso",
    "Türkisch": "yorucu",
    "Hindi": "थकाऊ",
    "Urdu": "تھکا دینے والا",
    "Tamil": "தூக்கமான"
  },
  {
    "Deutsch": "anwesend",
    "Englisch": "present / attending",
    "Portugiesisch": "presente",
    "Spanisch": "presente",
    "Französisch": "présent",
    "Italienisch": "presente",
    "Türkisch": "mevcut / hazır",
    "Hindi": "मौजूद",
    "Urdu": "موجود",
    "Tamil": "நிகழ்ச்சியில்"
  },
  {
    "Deutsch": "arbeitslos",
    "Englisch": "unemployed",
    "Portugiesisch": "desempregado",
    "Spanisch": "desempleado",
    "Französisch": "sans emploi / au chômage",
    "Italienisch": "disoccupato",
    "Türkisch": "işsiz",
    "Hindi": "बेरोज़गार",
    "Urdu": "بیروزگار",
    "Tamil": "வேலை இன்றி"
  },
  {
    "Deutsch": "ärgerlich",
    "Englisch": "annoying / irritating",
    "Portugiesisch": "irritante / desagradável",
    "Spanisch": "molesto / irritante",
    "Französisch": "énervant / irritant",
    "Italienisch": "fastidioso / irritante",
    "Türkisch": "sinir bozucu",
    "Hindi": "चिढ़ाने वाला / निराशाजनक",
    "Urdu": "غصہ آور",
    "Tamil": "கோபமூட்டும்"
  },
  {
    "Deutsch": "aufmerksam",
    "Englisch": "attentive / observant",
    "Portugiesisch": "atento / cuidadoso",
    "Spanisch": "atento / observador",
    "Französisch": "attentif / observateur",
    "Italienisch": "attento / osservatore",
    "Türkisch": "dikkatli",
    "Hindi": "ध्यान देने वाला",
    "Urdu": "دھیان دینے والا",
    "Tamil": "கவனமான"
  },
  {
    "Deutsch": "ausgebildet",
    "Englisch": "trained / educated",
    "Portugiesisch": "treinado / instruído",
    "Spanisch": "capacitado / educado",
    "Französisch": "formé / instruit",
    "Italienisch": "istruito / formato",
    "Türkisch": "eğitimli",
    "Hindi": "प्रशिक्षित",
    "Urdu": "تربیت یافتہ",
    "Tamil": "வழிகாட்டப்பட்ட"
  },
  {
    "Deutsch": "ausgezeichnet",
    "Englisch": "excellent / distinguished",
    "Portugiesisch": "excelente",
    "Spanisch": "excelente",
    "Französisch": "excellent / distingué",
    "Italienisch": "eccellente / distinto",
    "Türkisch": "mükemmel",
    "Hindi": "उत्कृष्ट",
    "Urdu": "عمدہ",
    "Tamil": "மிக சிறந்த"
  },
  {
    "Deutsch": "ausländisch",
    "Englisch": "foreign / foreigner",
    "Portugiesisch": "estrangeiro",
    "Spanisch": "extranjero",
    "Französisch": "étranger",
    "Italienisch": "straniero",
    "Türkisch": "yabancı",
    "Hindi": "विदेशी",
    "Urdu": "غیر ملکی",
    "Tamil": "வெளிநாட்டு"
  },
  {
    "Deutsch": "ausreichend",
    "Englisch": "sufficient / adequate",
    "Portugiesisch": "suficiente / adequado",
    "Spanisch": "suficiente / adecuado",
    "Französisch": "suffisant / adéquat",
    "Italienisch": "sufficiente / adeguato",
    "Türkisch": "yeterli",
    "Hindi": "पर्याप्त",
    "Urdu": "کافی",
    "Tamil": "தகுந்த"
  },
  {
    "Deutsch": "äusserlich",
    "Englisch": "external / superficial",
    "Portugiesisch": "externo / superficial",
    "Spanisch": "exterior / superficial",
    "Französisch": "extérieur / superficiel",
    "Italienisch": "esteriore / superficiale",
    "Türkisch": "dışsal / yüzeysel",
    "Hindi": "बाह्य / सतही",
    "Urdu": "بیرونی / سطحی",
    "Tamil": "வெளிப்புற"
  },
  {
    "Deutsch": "automatisch",
    "Englisch": "automatic",
    "Portugiesisch": "automático",
    "Spanisch": "automático",
    "Französisch": "automatique",
    "Italienisch": "automatico",
    "Türkisch": "otomatik",
    "Hindi": "स्वचालित",
    "Urdu": "خودکار",
    "Tamil": "தானியங்கி"
  },
  {
    "Deutsch": "bar",
    "Englisch": "bare / cash (depending on context)",
    "Portugiesisch": "nu / em dinheiro",
    "Spanisch": "desnudo / en efectivo",
    "Französisch": "nu / en espèces",
    "Italienisch": "nudo / in contanti",
    "Türkisch": "yalın / nakit",
    "Hindi": "नग्न / नकद",
    "Urdu": "برہنہ / نقد",
    "Tamil": "தனித்து / பணம்"
  },
  {
    "Deutsch": "bekannt",
    "Englisch": "known / familiar",
    "Portugiesisch": "conhecido / famoso",
    "Spanisch": "conocido / famoso",
    "Französisch": "connu / célèbre",
    "Italienisch": "conosciuto / celebre",
    "Türkisch": "tanınmış",
    "Hindi": "ज्ञात / परिचित",
    "Urdu": "مشہور / معلوم",
    "Tamil": "பரிச்சயமான"
  },
  {
    "Deutsch": "beliebt",
    "Englisch": "popular / liked",
    "Portugiesisch": "popular / preferido",
    "Spanisch": "popular / querido",
    "Französisch": "populaire / apprécié",
    "Italienisch": "popolare / amato",
    "Türkisch": "popüler / sevilen",
    "Hindi": "लोकप्रिय",
    "Urdu": "مشہور",
    "Tamil": "புகழ்பெற்ற"
  },
  {
    "Deutsch": "bereit",
    "Englisch": "ready / prepared",
    "Portugiesisch": "pronto / preparado",
    "Spanisch": "listo / preparado",
    "Französisch": "prêt / préparé",
    "Italienisch": "pronto / preparato",
    "Türkisch": "hazır",
    "Hindi": "तैयार",
    "Urdu": "تیار",
    "Tamil": "சிறுபடுத்தப்பட்ட"
  },
  {
    "Deutsch": "beruflich",
    "Englisch": "professional / vocational",
    "Portugiesisch": "profissional",
    "Spanisch": "profesional",
    "Französisch": "professionnel",
    "Italienisch": "professionale",
    "Türkisch": "mesleki",
    "Hindi": "पेशेवर",
    "Urdu": "پیشہ ورانہ",
    "Tamil": "தொழில்முறை"
  },
  {
    "Deutsch": "berühmt",
    "Englisch": "famous / renowned",
    "Portugiesisch": "famoso",
    "Spanisch": "famoso",
    "Französisch": "célèbre / fameux",
    "Italienisch": "famoso / rinomato",
    "Türkisch": "ünlü",
    "Hindi": "प्रसिद्ध",
    "Urdu": "مشہور",
    "Tamil": "புகழ்பெற்ற"
  },
  {
    "Deutsch": "bewusst",
    "Englisch": "conscious / aware",
    "Portugiesisch": "consciente",
    "Spanisch": "consciente / consciente",
    "Französisch": "conscient",
    "Italienisch": "consapevole / cosciente",
    "Türkisch": "bilinçli",
    "Hindi": "सचेत / जागरूक",
    "Urdu": "باشعور",
    "Tamil": "விழித்து"
  },
  {
    "Deutsch": "behindert",
    "Englisch": "disabled / handicapped",
    "Portugiesisch": "deficiente / com deficiência",
    "Spanisch": "discapacitado",
    "Französisch": "handicapé / invalide",
    "Italienisch": "disabile",
    "Türkisch": "engelli",
    "Hindi": "विकलांग",
    "Urdu": "معذور",
    "Tamil": "முடியாதவர்"
  },
  {
    "Deutsch": "befreit",
    "Englisch": "freed / exempted",
    "Portugiesisch": "liberado / isento",
    "Spanisch": "liberado / exento",
    "Französisch": "libéré / exempté",
    "Italienisch": "liberato / esentato",
    "Türkisch": "serbest / muaf",
    "Hindi": "मुक्त / रियायती",
    "Urdu": "مفت / معاف",
    "Tamil": "விடுவிக்கப்பட்ட"
  },
  {
    "Deutsch": "befriedigend",
    "Englisch": "satisfactory / pleasing",
    "Portugiesisch": "satisfatório",
    "Spanisch": "satisfactorio",
    "Französisch": "satisfaisant",
    "Italienisch": "soddisfacente",
    "Türkisch": "tatmin edici",
    "Hindi": "संतोषजनक",
    "Urdu": "قابل اطمینان",
    "Tamil": "திருப்திகரமான"
  },
  {
    "Deutsch": "begeistert",
    "Englisch": "enthusiastic / thrilled",
    "Portugiesisch": "entusiasmado",
    "Spanisch": "entusiasmado",
    "Französisch": "enthousiaste",
    "Italienisch": "entusiasta / entusiasta",
    "Türkisch": "hevesli / coşkulu",
    "Hindi": "उत्साही",
    "Urdu": "پُرعزم",
    "Tamil": "ஆர்வமுள்ள"
  },
  {
    "Deutsch": "begrenzt",
    "Englisch": "limited",
    "Portugiesisch": "limitado",
    "Spanisch": "limitado",
    "Französisch": "limité / restreint",
    "Italienisch": "limitato",
    "Türkisch": "sınırlı",
    "Hindi": "सीमित",
    "Urdu": "محدود",
    "Tamil": "எல்லைக்குட்பட்ட"
  },
  {
    "Deutsch": "bitter",
    "Englisch": "bitter",
    "Portugiesisch": "amargo",
    "Spanisch": "amargo",
    "Französisch": "amer",
    "Italienisch": "amaro",
    "Türkisch": "acı",
    "Hindi": "कड़वा",
    "Urdu": "تلخ",
    "Tamil": "கடுப்பான"
  },
  {
    "Deutsch": "blass",
    "Englisch": "pale / faint",
    "Portugiesisch": "pálido / fraco",
    "Spanisch": "pálido / tenue",
    "Französisch": "pâle / faible",
    "Italienisch": "pallido / tenue",
    "Türkisch": "soluk / sönük",
    "Hindi": "फिका",
    "Urdu": "مدھم",
    "Tamil": "மயக்கம்"
  },
  {
    "Deutsch": "blind",
    "Englisch": "blind",
    "Portugiesisch": "cego",
    "Spanisch": "ciego",
    "Französisch": "aveugle",
    "Italienisch": "cieco",
    "Türkisch": "kör",
    "Hindi": "अंधा",
    "Urdu": "اندھا",
    "Tamil": "குருட்"
  },
  {
    "Deutsch": "blond",
    "Englisch": "blond",
    "Portugiesisch": "loiro",
    "Spanisch": "rubio / rubia",
    "Französisch": "blond / blonde",
    "Italienisch": "biondo",
    "Türkisch": "sarışın",
    "Hindi": "गोरा / सुनहरा",
    "Urdu": "سنہرا",
    "Tamil": "மஞ்சள்"
  },
  {
    "Deutsch": "böse",
    "Englisch": "evil / bad",
    "Portugiesisch": "mau / mauzão",
    "Spanisch": "malo / malvado",
    "Französisch": "méchant / mauvais",
    "Italienisch": "cattivo / malvagio",
    "Türkisch": "kötü",
    "Hindi": "बुरा",
    "Urdu": "برا",
    "Tamil": "கேடு"
  },
  {
    "Deutsch": "breit",
    "Englisch": "wide / broad",
    "Portugiesisch": "largo / amplo",
    "Spanisch": "ancho / amplio",
    "Französisch": "large / large",
    "Italienisch": "ampio / largo",
    "Türkisch": "geniş",
    "Hindi": "चौड़ा",
    "Urdu": "وسیع",
    "Tamil": "பரவலாக"
  },
  {
    "Deutsch": "bunt",
    "Englisch": "colorful / multicolored",
    "Portugiesisch": "colorido / multicolorido",
    "Spanisch": "colorido / multicolor",
    "Französisch": "coloré / multicolore",
    "Italienisch": "colorato / multicolore",
    "Türkisch": "renkli",
    "Hindi": "रंगीला",
    "Urdu": "رنگ برنگا",
    "Tamil": "நிறமுடைய"
  },
  {
    "Deutsch": "dankbar",
    "Englisch": "grateful / thankful",
    "Portugiesisch": "grato / agradecido",
    "Spanisch": "agradecido / agradecida",
    "Französisch": "reconnaissant",
    "Italienisch": "riconoscente",
    "Türkisch": "minnettar",
    "Hindi": "कृतज्ञ",
    "Urdu": "شکرگزار",
    "Tamil": "நன்றியுள்ள"
  },
  {
    "Deutsch": "dauernd",
    "Englisch": "continuous / lasting",
    "Portugiesisch": "duradouro / constante",
    "Spanisch": "duradero / constante",
    "Französisch": "durable / permanent",
    "Italienisch": "duraturo / costante",
    "Türkisch": "sürekli",
    "Hindi": "लगातार",
    "Urdu": "مسلسل",
    "Tamil": "நிலையான"
  },
  {
    "Deutsch": "deutlich",
    "Englisch": "clear / distinct",
    "Portugiesisch": "claro / distinto",
    "Spanisch": "claro / distinto",
    "Französisch": "clair / distinct",
    "Italienisch": "chiaro / distinto",
    "Türkisch": "belirgin",
    "Hindi": "स्पष्ट",
    "Urdu": "واضح",
    "Tamil": "தெளிவான"
  },
  {
    "Deutsch": "dicht",
    "Englisch": "dense / thick / tight",
    "Portugiesisch": "denso / espesso",
    "Spanisch": "denso / espeso",
    "Französisch": "dense / épais",
    "Italienisch": "denso / spesso",
    "Türkisch": "yoğun",
    "Hindi": "घना",
    "Urdu": "گھنا",
    "Tamil": "முழுமையான"
  },
  {
    "Deutsch": "dick",
    "Englisch": "thick / fat",
    "Portugiesisch": "grosso / espesso",
    "Spanisch": "grueso / gordo",
    "Französisch": "épais / gros",
    "Italienisch": "spesso / grasso",
    "Türkisch": "kalın",
    "Hindi": "मोटा",
    "Urdu": "موٹا",
    "Tamil": "இடிமாறான"
  },
  {
    "Deutsch": "digital",
    "Englisch": "digital",
    "Portugiesisch": "digital",
    "Spanisch": "digital",
    "Französisch": "numérique / digital",
    "Italienisch": "digitale",
    "Türkisch": "dijital",
    "Hindi": "डिजिटल",
    "Urdu": "ڈیجیٹل",
    "Tamil": "டிஜிட்டல்"
  },
  {
    "Deutsch": "direkt",
    "Englisch": "direct",
    "Portugiesisch": "direto",
    "Spanisch": "directo",
    "Französisch": "direct / direct",
    "Italienisch": "diretto",
    "Türkisch": "doğrudan",
    "Hindi": "प्रत्यक्ष",
    "Urdu": "براہِ راست",
    "Tamil": "நேரடியாக"
  },
  {
    "Deutsch": "doppelt",
    "Englisch": "double / twice",
    "Portugiesisch": "duplo",
    "Spanisch": "doble",
    "Französisch": "double",
    "Italienisch": "doppio",
    "Türkisch": "çift",
    "Hindi": "दोहरा",
    "Urdu": "غلط",
    "Tamil": "இரட்டை"
  },
  {
    "Deutsch": "dringend",
    "Englisch": "urgent",
    "Portugiesisch": "urgente",
    "Spanisch": "urgente",
    "Französisch": "urgent",
    "Italienisch": "urgente",
    "Türkisch": "acil",
    "Hindi": "तत्काल",
    "Urdu": "فوری",
    "Tamil": "அவசர"
  },
  {
    "Deutsch": "dumm",
    "Englisch": "stupid / dumb",
    "Portugiesisch": "estúpido",
    "Spanisch": "tonto / estúpido",
    "Französisch": "stupide",
    "Italienisch": "stupido",
    "Türkisch": "aptal",
    "Hindi": "बेवकूफ",
    "Urdu": "بیوقوف",
    "Tamil": "மூர்க்க"
  },
  {
    "Deutsch": "dunkel",
    "Englisch": "dark / dim",
    "Portugiesisch": "escuro / sombrio",
    "Spanisch": "oscuro",
    "Französisch": "sombre / foncé",
    "Italienisch": "scuro",
    "Türkisch": "karanlık",
    "Hindi": "अँधेरा",
    "Urdu": "اندھیرا",
    "Tamil": "இருண்ட"
  },
  {
    "Deutsch": "dünn",
    "Englisch": "thin / slim",
    "Portugiesisch": "fino / delgado",
    "Spanisch": "delgado / fino",
    "Französisch": "mince",
    "Italienisch": "sottile",
    "Türkisch": "ince / zayıf",
    "Hindi": "पतला",
    "Urdu": "دبلا",
    "Tamil": "பலவீனமான"
  },
  {
    "Deutsch": "durchschnittlich",
    "Englisch": "average / mediocre",
    "Portugiesisch": "médio / medíocre",
    "Spanisch": "promedio / mediocre",
    "Französisch": "moyen / médiocre",
    "Italienisch": "medio / mediocre",
    "Türkisch": "ortalama / sıradan",
    "Hindi": "औसत / साधारण",
    "Urdu": "اوسط / عام",
    "Tamil": "சராசரி"
  },
  {
    "Deutsch": "durstig",
    "Englisch": "thirsty",
    "Portugiesisch": "sedento",
    "Spanisch": "sediento",
    "Französisch": "assoiffé",
    "Italienisch": "assetato",
    "Türkisch": "susamış",
    "Hindi": "प्यासा",
    "Urdu": "پیاسا",
    "Tamil": "தோற்றமடைந்த"
  },
  {
    "Deutsch": "echt",
    "Englisch": "real / genuine",
    "Portugiesisch": "real / genuíno",
    "Spanisch": "real / genuino",
    "Französisch": "réel / authentique",
    "Italienisch": "reale / genuino",
    "Türkisch": "gerçek / gerçek",
    "Hindi": "असली",
    "Urdu": "اصلی",
    "Tamil": "மெய்"
  },
  {
    "Deutsch": "ehrlich",
    "Englisch": "honest / sincere",
    "Portugiesisch": "honesto / sincero",
    "Spanisch": "honesto / sincero",
    "Französisch": "honnête / sincère",
    "Italienisch": "onesto / sincero",
    "Türkisch": "dürüst",
    "Hindi": "ईमानदार",
    "Urdu": "ایماندار",
    "Tamil": "நம்பகமான"
  },
  {
    "Deutsch": "eilig",
    "Englisch": "urgent / in a hurry",
    "Portugiesisch": "urgente / apressado",
    "Spanisch": "urgente / apresurado",
    "Französisch": "urgent / pressé",
    "Italienisch": "urgente / frettoloso",
    "Türkisch": "acele",
    "Hindi": "तत्काल / जल्दी",
    "Urdu": "فوری",
    "Tamil": "அவசர"
  },
  {
    "Deutsch": "eindeutig",
    "Englisch": "clear / unambiguous",
    "Portugiesisch": "inequívoco / claro",
    "Spanisch": "claro / inequívoco",
    "Französisch": "évident / sans ambiguïté",
    "Italienisch": "inequivoco / chiaro",
    "Türkisch": "kesin / açık",
    "Hindi": "साफ / अस्पष्टता रहित",
    "Urdu": "واضح",
    "Tamil": "தெளிவான"
  },
  {
    "Deutsch": "einfach",
    "Englisch": "simple / easy",
    "Portugiesisch": "simples / fácil",
    "Spanisch": "simple / fácil",
    "Französisch": "simple / facile",
    "Italienisch": "semplice / facile",
    "Türkisch": "basit",
    "Hindi": "सरल / आसान",
    "Urdu": "سادہ",
    "Tamil": "எளிதான"
  },
  {
    "Deutsch": "einheitlich",
    "Englisch": "uniform / consistent",
    "Portugiesisch": "uniforme / consistente",
    "Spanisch": "uniforme / consistente",
    "Französisch": "uniforme / cohérent",
    "Italienisch": "uniforme / consistente",
    "Türkisch": "uyumlu / bir biçimde",
    "Hindi": "एकरूप / सुसंगत",
    "Urdu": "یکساں / متناسق",
    "Tamil": "ஒற்றுமையான"
  },
  {
    "Deutsch": "einig",
    "Englisch": "united / some",
    "Portugiesisch": "unido / alguns",
    "Spanisch": "unido / algunos",
    "Französisch": "uni / quelques",
    "Italienisch": "unito / alcuni",
    "Türkisch": "birleşik / bazı",
    "Hindi": "एकजुट / कुछ",
    "Urdu": "متحد / کچھ",
    "Tamil": "ஒற்றுமையான"
  },
  {
    "Deutsch": "einsam",
    "Englisch": "lonely / solitary",
    "Portugiesisch": "solitário",
    "Spanisch": "solitario",
    "Französisch": "solitaire",
    "Italienisch": "solitario",
    "Türkisch": "yalnız",
    "Hindi": "एकाकी",
    "Urdu": "تنہا",
    "Tamil": "தனிமையான"
  },
  {
    "Deutsch": "einverstanden",
    "Englisch": "in agreement / agreeable",
    "Portugiesisch": "de acordo / de bom grado",
    "Spanisch": "de acuerdo / conforme",
    "Französisch": "d'accord / convenable",
    "Italienisch": "d'accordo",
    "Türkisch": "kabul",
    "Hindi": "सहमत",
    "Urdu": "متفق",
    "Tamil": "ஒப்புக்கொள்ளப்பட்ட"
  }
];

// Read existing file
const filePath = '/tmp/cc-agent/57835837/project/src/data/b1/adjectives.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Extract existing adjectives
const existingMatch = content.match(/export const adjectives = \[([\s\S]*?)\];/);
if (!existingMatch) {
  console.error('Could not parse existing adjectives');
  process.exit(1);
}

// Parse existing adjectives
const existingAdjectives = [];
const adjectiveRegex = /\{\s*deutsch:\s*'([^']+)'/g;
let match;
while ((match = adjectiveRegex.exec(existingMatch[1])) !== null) {
  existingAdjectives.push(match[1]);
}

console.log(`Found ${existingAdjectives.length} existing adjectives`);

// Filter out duplicates and convert new adjectives
const uniqueNewAdjectives = newAdjectives.filter(adj =>
  !existingAdjectives.includes(adj.Deutsch)
);

console.log(`Adding ${uniqueNewAdjectives.length} new adjectives`);

// Convert to the correct format
const formattedAdjectives = uniqueNewAdjectives.map(adj => ({
  deutsch: adj.Deutsch,
  englisch: adj.Englisch,
  portugiesisch: adj.Portugiesisch,
  spanisch: adj.Spanisch,
  franzoesisch: adj.Französisch,
  italienisch: adj.Italienisch,
  tuerkisch: adj.Türkisch,
  hindi: adj.Hindi,
  urdu: adj.Urdu,
  tamil: adj.Tamil
}));

// Combine with existing
const allAdjectives = [...existingAdjectives.map(de => {
  // Find in original content
  const regex = new RegExp(`\\{[^}]*deutsch:\\s*'${de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'[^}]*\\}`, 'g');
  const match = content.match(regex);
  if (match) {
    const obj = match[0];
    const extract = (key) => {
      const r = new RegExp(`${key}:\\s*'([^']*)'`);
      const m = obj.match(r);
      return m ? m[1] : '';
    };
    return {
      deutsch: de,
      englisch: extract('englisch'),
      portugiesisch: extract('portugiesisch'),
      spanisch: extract('spanisch'),
      franzoesisch: extract('franzoesisch'),
      italienisch: extract('italienisch'),
      tuerkisch: extract('tuerkisch'),
      hindi: extract('hindi'),
      urdu: extract('urdu'),
      tamil: extract('tamil')
    };
  }
  return null;
}).filter(Boolean), ...formattedAdjectives];

// Sort by German word
allAdjectives.sort((a, b) => a.deutsch.localeCompare(b.deutsch, 'de'));

// Generate file content
const adjectivesStr = allAdjectives.map(adj =>
  `  { deutsch: '${adj.deutsch}', englisch: '${adj.englisch}', portugiesisch: '${adj.portugiesisch}', spanisch: '${adj.spanisch}', franzoesisch: '${adj.franzoesisch}', italienisch: '${adj.italienisch}', tuerkisch: '${adj.tuerkisch}', hindi: '${adj.hindi}', urdu: '${adj.urdu}', tamil: '${adj.tamil}' }`
).join(',\n');

const fileContent = `import { commonLanguages as languages } from '../commonLanguages';

export const adjectives = [
${adjectivesStr}
];
`;

// Write file
fs.writeFileSync(filePath, fileContent, 'utf8');

console.log(`Successfully wrote ${allAdjectives.length} total adjectives (${uniqueNewAdjectives.length} new)`);
