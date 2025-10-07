const fs = require('fs');

const newAdjectives = [
  {
    "Deutsch": "einzeln",
    "Englisch": "individual / single",
    "Portugiesisch": "individual / único",
    "Spanisch": "individual / único",
    "Französisch": "individuel / seul",
    "Italienisch": "individuale / singolo",
    "Türkisch": "tek / bireysel",
    "Hindi": "एकल",
    "Urdu": "انفرادی",
    "Tamil": "தனித்த"
  },
  {
    "Deutsch": "elegant",
    "Englisch": "elegant",
    "Portugiesisch": "elegante",
    "Spanisch": "elegante",
    "Französisch": "élégant",
    "Italienisch": "elegante",
    "Türkisch": "zarif",
    "Hindi": "शालीन / सुरुचिपूर्ण",
    "Urdu": "خوبصورت",
    "Tamil": "மெருகூட்டப்பட்ட"
  },
  {
    "Deutsch": "elektrisch",
    "Englisch": "electric",
    "Portugiesisch": "elétrico",
    "Spanisch": "eléctrico",
    "Französisch": "électrique",
    "Italienisch": "elettrico",
    "Türkisch": "elektrikli",
    "Hindi": "विद्युत् / इलेक्ट्रिक",
    "Urdu": "برقی",
    "Tamil": "மின்சார"
  },
  {
    "Deutsch": "elektronisch",
    "Englisch": "electronic",
    "Portugiesisch": "eletrônico",
    "Spanisch": "electrónico",
    "Französisch": "électronique",
    "Italienisch": "elettronico",
    "Türkisch": "elektronik",
    "Hindi": "इलेक्ट्रॉनिक",
    "Urdu": "الیکٹرانک",
    "Tamil": "மின்நூல்கள்"
  },
  {
    "Deutsch": "endgültig",
    "Englisch": "final / definitive",
    "Portugiesisch": "definitivo",
    "Spanisch": "definitivo",
    "Französisch": "définitif",
    "Italienisch": "definitivo",
    "Türkisch": "nihai / kesin",
    "Hindi": "अंतिम / निश्चित",
    "Urdu": "حتمی",
    "Tamil": "தீர்மானமான"
  },
  {
    "Deutsch": "eng",
    "Englisch": "narrow / tight",
    "Portugiesisch": "estreito / apertado",
    "Spanisch": "estrecho / ajustado",
    "Französisch": "étroit / serré",
    "Italienisch": "stretto / aderente",
    "Türkisch": "dar / sıkı",
    "Hindi": "संकीर्ण / तंग",
    "Urdu": "تنگ / محدود",
    "Tamil": "இறுக்கமான"
  },
  {
    "Deutsch": "unentschieden",
    "Englisch": "undecided / tied",
    "Portugiesisch": "indeciso / empatado",
    "Spanisch": "indeciso / empatado",
    "Französisch": "indécis / match nul",
    "Italienisch": "indeciso / pareggio",
    "Türkisch": "berabere / kararsız",
    "Hindi": "अनिर्णीत / बराबरी",
    "Urdu": "غیر فیصلہ کن / برابر",
    "Tamil": " தீர்மானிக்கப்படாத"
  },
  {
    "Deutsch": "entschlossen",
    "Englisch": "determined / resolute",
    "Portugiesisch": "determinado / resoluto",
    "Spanisch": "decidido / resuelto",
    "Französisch": "résolu / déterminé",
    "Italienisch": "determinato / risoluto",
    "Türkisch": "kararlı",
    "Hindi": "निर्धारित / द्रঢ়",
    "Urdu": "پختہ / عزم والا",
    "Tamil": "தடம் கொண்ட"
  },
  {
    "Deutsch": "entspannend",
    "Englisch": "relaxing",
    "Portugiesisch": "relaxante",
    "Spanisch": "relajante",
    "Französisch": "relaxant",
    "Italienisch": "rilassante",
    "Türkisch": "rahatlatıcı",
    "Hindi": "आरामदायक",
    "Urdu": "پرسکون",
    "Tamil": "விளைவான"
  },
  {
    "Deutsch": "erfolgreich",
    "Englisch": "successful",
    "Portugiesisch": "bem‑sucedido",
    "Spanisch": "exitoso",
    "Französisch": "réussi / prospère",
    "Italienisch": "riuscito / di successo",
    "Türkisch": "başarılı",
    "Hindi": "सफल",
    "Urdu": "کامیاب",
    "Tamil": "வெற்றிகரமான"
  },
  {
    "Deutsch": "erforderlich",
    "Englisch": "required / necessary",
    "Portugiesisch": "requerido / necessário",
    "Spanisch": "requerido / necesario",
    "Französisch": "nécessaire / requis",
    "Italienisch": "richiesto / necessario",
    "Türkisch": "gerekli",
    "Hindi": "आवश्यक",
    "Urdu": "ضروری",
    "Tamil": "தேவையான"
  },
  {
    "Deutsch": "erkältet",
    "Englisch": "having a cold / chilly",
    "Portugiesisch": "resfriado",
    "Spanisch": "resfriado / constipado",
    "Französisch": "enrhumé",
    "Italienisch": "raffreddato",
    "Türkisch": "nezleli / soğuk algınlığı",
    "Hindi": "सर्दी किया हुआ",
    "Urdu": "نزلہ زدہ",
    "Tamil": "மூக்குத் தொற்று"
  },
  {
    "Deutsch": "ernst",
    "Englisch": "serious",
    "Portugiesisch": "sério",
    "Spanisch": "serio",
    "Französisch": "sérieux",
    "Italienisch": "serio",
    "Türkisch": "ciddi",
    "Hindi": "गंभीर",
    "Urdu": "سنجیدہ",
    "Tamil": "கடுமையான"
  },
  {
    "Deutsch": "ernsthaft",
    "Englisch": "earnest / serious",
    "Portugiesisch": "sério / sincero",
    "Spanisch": "serio / formal",
    "Französisch": "sérieux / sérieux",
    "Italienisch": "serio / impegnato",
    "Türkisch": "samimi / ciddi",
    "Hindi": "गंभीर / ईमानदार",
    "Urdu": "سنجیدہ / مخلص",
    "Tamil": "மனப்பூர்வமான"
  },
  {
    "Deutsch": "erschöpft",
    "Englisch": "exhausted / drained",
    "Portugiesisch": "esgotado / exausto",
    "Spanisch": "agotado / exhausto",
    "Französisch": "épuisé",
    "Italienisch": "esausto",
    "Türkisch": "tükenmiş",
    "Hindi": "थका हुआ",
    "Urdu": "تھکا ہوا",
    "Tamil": "முடிந்த"
  },
  {
    "Deutsch": "erwachsen",
    "Englisch": "adult / grown-up",
    "Portugiesisch": "adulto",
    "Spanisch": "adulto",
    "Französisch": "adulte / mûr",
    "Italienisch": "adulto / maturo",
    "Türkisch": "yetişkin",
    "Hindi": " वयस्क ",
    "Urdu": "بالغ",
    "Tamil": "வயோத"
  },
  {
    "Deutsch": "ewig",
    "Englisch": "eternal / everlasting",
    "Portugiesisch": "eterno / eterno",
    "Spanisch": "eterno / eterno",
    "Französisch": "éternel",
    "Italienisch": "eterno",
    "Türkisch": "ebedi",
    "Hindi": "सदा / शाश्वत",
    "Urdu": "لائم / دائمی",
    "Tamil": "என்றென்றும்"
  },
  {
    "Deutsch": "extrem",
    "Englisch": "extreme",
    "Portugiesisch": "extremo",
    "Spanisch": "extremo",
    "Französisch": "extrême",
    "Italienisch": "estremo",
    "Türkisch": "aşırı",
    "Hindi": "अत्यधिक / चरम",
    "Urdu": "انتہائی",
    "Tamil": "அதிக"
  },
  {
    "Deutsch": "fair",
    "Englisch": "fair / just",
    "Portugiesisch": "justo",
    "Spanisch": "justo",
    "Französisch": "équitable / juste",
    "Italienisch": "equo / giusto",
    "Türkisch": "adil / dürüst",
    "Hindi": "न्यायसंगत / निष्पक्ष",
    "Urdu": "منصفانہ",
    "Tamil": "நீதி"
  },
  {
    "Deutsch": "fällig",
    "Englisch": "due / payable",
    "Portugiesisch": "devido / vencido",
    "Spanisch": "vencido / debido",
    "Französisch": "échu / dû",
    "Italienisch": "dovuto / pagabile",
    "Türkisch": "vadeli / vadesi gelmiş",
    "Hindi": "देय / चाहिए",
    "Urdu": "واجب / قابل ادائیگی",
    "Tamil": "கட்டணமான"
  },
  {
    "Deutsch": "falsch",
    "Englisch": "wrong / false",
    "Portugiesisch": "errado / falso",
    "Spanisch": "equivocado / falso",
    "Französisch": "faux / erroné",
    "Italienisch": "sbagliato / falso",
    "Türkisch": "yanlış / sahte",
    "Hindi": "गलत / झूठा",
    "Urdu": "غلط / جھوٹا",
    "Tamil": "தவறு"
  },
  {
    "Deutsch": "fantastisch",
    "Englisch": "fantastic / wonderful",
    "Portugiesisch": "fantástico",
    "Spanisch": "fantástico",
    "Französisch": "fantastique",
    "Italienisch": "fantastico",
    "Türkisch": "fantastik / harika",
    "Hindi": "अद्भुत / शानदार",
    "Urdu": "شاندار / فنتاسٹک",
    "Tamil": "அற்புதமான"
  },
  {
    "Deutsch": "farbig",
    "Englisch": "colored / colorful",
    "Portugiesisch": "colorido",
    "Spanisch": "colorido",
    "Französisch": "coloré",
    "Italienisch": "colorato",
    "Türkisch": "renkli",
    "Hindi": "रंगीन",
    "Urdu": "رنگین",
    "Tamil": "நிறமுள்ள"
  },
  {
    "Deutsch": "faul",
    "Englisch": "lazy",
    "Portugiesisch": "preguiçoso",
    "Spanisch": "perezoso",
    "Französisch": "paresseux",
    "Italienisch": "pigro",
    "Türkisch": "tembel",
    "Hindi": "आलसी",
    "Urdu": "سُست",
    "Tamil": "அளை"
  },
  {
    "Deutsch": "feucht",
    "Englisch": "damp / moist",
    "Portugiesisch": "úmido / húmido",
    "Spanisch": "húmedo / húmedo",
    "Französisch": "humide",
    "Italienisch": "umido",
    "Türkisch": "nemli",
    "Hindi": "गीला / नम",
    "Urdu": "نم / تر",
    "Tamil": "மழையடிக்காத"
  },
  {
    "Deutsch": "finanziell",
    "Englisch": "financial",
    "Portugiesisch": "financeiro",
    "Spanisch": "financiero",
    "Französisch": "financier",
    "Italienisch": "finanziario",
    "Türkisch": "mali",
    "Hindi": "वित्तीय",
    "Urdu": "مالی",
    "Tamil": "நிதி சார்ந்த"
  },
  {
    "Deutsch": "flach",
    "Englisch": "flat / shallow",
    "Portugiesisch": "plano / raso",
    "Spanisch": "plano / poco profundo",
    "Französisch": "plat / peu profond",
    "Italienisch": "piatto / poco profondo",
    "Türkisch": "yassı / yüzeysel",
    "Hindi": "समतल / उथला",
    "Urdu": "مستوی / اُونچا",
    "Tamil": "சரி"
  },
  {
    "Deutsch": "fleißig",
    "Englisch": "diligent / industrious",
    "Portugiesisch": "diligente / industrioso",
    "Spanisch": "diligente / trabajador",
    "Französisch": "diligent / assidu",
    "Italienisch": "diligente",
    "Türkisch": "çalışkan",
    "Hindi": "मेहनती",
    "Urdu": "محتاط / محنتی",
    "Tamil": "தொழில் முனைவான்"
  },
  {
    "Deutsch": "fließend",
    "Englisch": "fluent / flowing",
    "Portugiesisch": "fluente / fluido",
    "Spanisch": "fluido / fluente",
    "Französisch": "fluide / courant",
    "Italienisch": "fluente / fluentemente",
    "Türkisch": "akıcı / akışkan",
    "Hindi": "प्रवाहमान / धाराप्रवाह",
    "Urdu": "سیال / روان",
    "Tamil": "ஓடும்"
  },
  {
    "Deutsch": "folgend",
    "Englisch": "following / subsequent",
    "Portugiesisch": "seguinte / subsequente",
    "Spanisch": "siguiente / subsiguiente",
    "Französisch": "suivant / subséquent",
    "Italienisch": "seguente / successivo",
    "Türkisch": "takip eden / sonraki",
    "Hindi": "अनुसरण करने वाला / बाद में",
    "Urdu": "پیچھے / بعد والا",
    "Tamil": "பின்வரும்"
  },
  {
    "Deutsch": "frei",
    "Englisch": "free",
    "Portugiesisch": "livre / grátis",
    "Spanisch": "libre / gratis",
    "Französisch": "libre / gratuit",
    "Italienisch": "libero / gratuito",
    "Türkisch": "özgür / ücretsiz",
    "Hindi": "मुक्त / आज़ाद",
    "Urdu": "آزاد / مفت",
    "Tamil": "விடுதலை"
  },
  {
    "Deutsch": "fremd",
    "Englisch": "foreign / strange",
    "Portugiesisch": "estrangeiro / estrangeiro",
    "Spanisch": "extranjero / extraño",
    "Französisch": "étranger / étrange",
    "Italienisch": "straniero / strano",
    "Türkisch": "yabancı / tuhaf",
    "Hindi": "विदेशी / अजीब",
    "Urdu": "غیر ملکی / اجنبی",
    "Tamil": "வெளிநாட்டு"
  },
  {
    "Deutsch": "freundlich",
    "Englisch": "friendly / kind",
    "Portugiesisch": "amigável / amigável",
    "Spanisch": "amigable / amable",
    "Französisch": "amical / sympathique",
    "Italienisch": "amichevole / gentile",
    "Türkisch": "arkadaşça / nazik",
    "Hindi": "मित्रवत / दयालु",
    "Urdu": "دوستانہ / مہربان",
    "Tamil": "இன்பமான"
  },
  {
    "Deutsch": "furchtbar",
    "Englisch": "terrible / awful",
    "Portugiesisch": "terrível / horrível",
    "Spanisch": "terrible / horrible",
    "Französisch": "terrible / affreux",
    "Italienisch": "terribile / orribile",
    "Türkisch": "korkunç",
    "Hindi": "भयानक",
    "Urdu": "خوفناک",
    "Tamil": "பரபரப்பான"
  },
  {
    "Deutsch": "ganz",
    "Englisch": "whole / entire",
    "Portugiesisch": "inteiro / todo",
    "Spanisch": "entero / completo",
    "Französisch": "entier / complet",
    "Italienisch": "intero / intero",
    "Türkisch": "tam / bütün",
    "Hindi": "पूरा / सम्पूर्ण",
    "Urdu": "پورا / مکمل",
    "Tamil": "முழு"
  },
  {
    "Deutsch": "geboren",
    "Englisch": "born",
    "Portugiesisch": "nascido",
    "Spanisch": "nacido",
    "Französisch": "né / née",
    "Italienisch": "nato",
    "Türkisch": "doğmuş",
    "Hindi": "जन्मा",
    "Urdu": "پیدا ہوا",
    "Tamil": "பிறந்த"
  },
  {
    "Deutsch": "geehrt",
    "Englisch": "honored / esteemed",
    "Portugiesisch": "honrado / estimado",
    "Spanisch": "honrado / estimado",
    "Französisch": "honoré / estimé",
    "Italienisch": "onorato / stimato",
    "Türkisch": "onurlu / saygın",
    "Hindi": "सम्मानित",
    "Urdu": "معزز",
    "Tamil": "மரியாதைபெற்ற"
  },
  {
    "Deutsch": "gefährlich",
    "Englisch": "dangerous",
    "Portugiesisch": "perigoso",
    "Spanisch": "peligroso",
    "Französisch": "dangereux",
    "Italienisch": "pericoloso",
    "Türkisch": "tehlikeli",
    "Hindi": "खतरनाक",
    "Urdu": "خطرناک",
    "Tamil": "அபாயகரமான"
  },
  {
    "Deutsch": "geheim",
    "Englisch": "secret / hidden",
    "Portugiesisch": "secreto / oculto",
    "Spanisch": "secreto / oculto",
    "Französisch": "secret / caché",
    "Italienisch": "segreto / nascosto",
    "Türkisch": "gizli",
    "Hindi": "गुप्त / रहस्य",
    "Urdu": "خفیہ",
    "Tamil": "மறைக்கப்பட்ட"
  },
  {
    "Deutsch": "geil",
    "Englisch": "cool / awesome (colloq.)",
    "Portugiesisch": "incrível / ótimo",
    "Spanisch": "genial / increíble",
    "Französisch": "génial / cool",
    "Italienisch": "figo / fantastico",
    "Türkisch": "harika",
    "Hindi": "शानदार",
    "Urdu": "زبردست",
    "Tamil": "பதிவான"
  },
  {
    "Deutsch": "geimpft",
    "Englisch": "vaccinated",
    "Portugiesisch": "vacinado",
    "Spanisch": "vacunado",
    "Französisch": "vacciné",
    "Italienisch": "vaccinato",
    "Türkisch": "aşılı",
    "Hindi": "टीकाकृत",
    "Urdu": "ٹیکہ لگایا ہوا",
    "Tamil": "வாக்சினேட்"
  },
  {
    "Deutsch": "gefangen",
    "Englisch": "captured / imprisoned",
    "Portugiesisch": "aprisionado",
    "Spanisch": "capturado / prisionero",
    "Französisch": "capturé / emprisonné",
    "Italienisch": "catturato / prigioniero",
    "Türkisch": "yakalanmış / tutsak",
    "Hindi": "पकड़ा गया / कैद",
    "Urdu": "قید",
    "Tamil": "பிடிக்கப்பட்ட"
  },
  {
    "Deutsch": "gelb",
    "Englisch": "yellow",
    "Portugiesisch": "amarelo",
    "Spanisch": "amarillo",
    "Französisch": "jaune",
    "Italienisch": "giallo",
    "Türkisch": "sarı",
    "Hindi": "पीला",
    "Urdu": "پیلا",
    "Tamil": "மஞ்சள்"
  },
  {
    "Deutsch": "geplant",
    "Englisch": "planned",
    "Portugiesisch": "planejado",
    "Spanisch": "planeado",
    "Französisch": "prévu / planifié",
    "Italienisch": "pianificato",
    "Türkisch": "planlı",
    "Hindi": "योजनाबद्ध",
    "Urdu": "منصوبہ بند",
    "Tamil": "வடிவமைக்கப்பட்ட"
  },
  {
    "Deutsch": "gemeinsam",
    "Englisch": "common / together",
    "Portugiesisch": "comum / junto",
    "Spanisch": "común / juntos",
    "Französisch": "commun / ensemble",
    "Italienisch": "comune / insieme",
    "Türkisch": "ortak / birlikte",
    "Hindi": "साझा / साथ",
    "Urdu": "مشترکہ / ساتھ",
    "Tamil": "கூட்டு"
  },
  {
    "Deutsch": "genau",
    "Englisch": "exact / precise",
    "Portugiesisch": "exato / preciso",
    "Spanisch": "exacto / preciso",
    "Französisch": "exact / précis",
    "Italienisch": "esatto / preciso",
    "Türkisch": "tam / kesin",
    "Hindi": "ठीक / सटीक",
    "Urdu": "بالکل / درست",
    "Tamil": "கட்டுப்பாடான"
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

// Filter out duplicates
const uniqueNewAdjectives = newAdjectives.filter(adj =>
  !existingAdjectives.includes(adj.Deutsch)
);

console.log(`Adding ${uniqueNewAdjectives.length} new adjectives`);

// Convert to the correct format, escaping quotes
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
      const r = new RegExp(`${key}:\\s*'([^']*(?:\\\\'[^']*)*)'`);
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

// Escape single quotes in strings
const escapeQuotes = (str) => str.replace(/'/g, "\\'");

// Generate file content
const adjectivesStr = allAdjectives.map(adj =>
  `  { deutsch: '${escapeQuotes(adj.deutsch)}', englisch: '${escapeQuotes(adj.englisch)}', portugiesisch: '${escapeQuotes(adj.portugiesisch)}', spanisch: '${escapeQuotes(adj.spanisch)}', franzoesisch: '${escapeQuotes(adj.franzoesisch)}', italienisch: '${escapeQuotes(adj.italienisch)}', tuerkisch: '${escapeQuotes(adj.tuerkisch)}', hindi: '${adj.hindi}', urdu: '${adj.urdu}', tamil: '${adj.tamil}' }`
).join(',\n');

const fileContent = `import { commonLanguages as languages } from '../commonLanguages';

export const adjectives = [
${adjectivesStr}
];
`;

// Write file
fs.writeFileSync(filePath, fileContent, 'utf8');

console.log(`Successfully wrote ${allAdjectives.length} total adjectives (${uniqueNewAdjectives.length} new)`);
