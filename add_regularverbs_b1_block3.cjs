const fs = require('fs');
const path = require('path');

const newVerbs = [
  {
    "Deutsch": "beschäftigen",
    "Englisch": "occupy / employ / engage",
    "Portugiesisch": "ocupar / empregar / envolver",
    "Spanisch": "ocupar / emplear / involucrar",
    "Französisch": "occuper / employer / engager",
    "Italienisch": "occupare / impiegare / coinvolgere",
    "Türkisch": "meşgul etmek / istihdam etmek / ilgilendirmek",
    "Hindi": "नियोजित करना / व्यस्त करना / संलग्न करना",
    "Urdu": "مصروف کرنا / ملازم کرنا / مشغول کرنا",
    "Tamil": "பணி செய்து"
  },
  {
    "Deutsch": "besprechen",
    "Englisch": "discuss / talk about",
    "Portugiesisch": "discutir / falar sobre",
    "Spanisch": "discutir / hablar sobre",
    "Französisch": "discuter / parler de",
    "Italienisch": "discutere / parlare di",
    "Türkisch": "tartışmak / konuşmak hakkında",
    "Hindi": "चर्चा करना / बात करना",
    "Urdu": "بحث کرنا / بات کرنا",
    "Tamil": "பேசி"
  },
  {
    "Deutsch": "bestätigen",
    "Englisch": "confirm / affirm",
    "Portugiesisch": "confirmar / afirmar",
    "Spanisch": "confirmar / afirmar",
    "Französisch": "confirmer / affirmer",
    "Italienisch": "confermare / affermare",
    "Türkisch": "onaylamak / doğrulamak",
    "Hindi": "पुष्टि करना / कहना",
    "Urdu": "تصدیق کرنا / کہنا",
    "Tamil": "உறுதி செய்ய"
  },
  {
    "Deutsch": "bestellen",
    "Englisch": "order / place an order",
    "Portugiesisch": "pedir / encomendar",
    "Spanisch": "ordenar / pedir",
    "Französisch": "commander / ordonner",
    "Italienisch": "ordinare / fare ordine",
    "Türkisch": "sipariş vermek / emir vermek",
    "Hindi": "आदेश देना / मंगवाना",
    "Urdu": "آرڈر کرنا / حکم دینا",
    "Tamil": "ஆர்டர் செய்"
  },
  {
    "Deutsch": "besuchen",
    "Englisch": "visit / attend",
    "Portugiesisch": "visitar / frequentar",
    "Spanisch": "visitar / asistir",
    "Französisch": "visiter / assister",
    "Italienisch": "visitare / frequentare",
    "Türkisch": "ziyaret etmek / katılmak",
    "Hindi": "भेंट करना / भाग लेना",
    "Urdu": "دورہ کرنا / شرکت کرنا",
    "Tamil": "பிடி"
  },
  {
    "Deutsch": "betrügen",
    "Englisch": "cheat / deceive / defraud",
    "Portugiesisch": "enganar / iludir / fraudar",
    "Spanisch": "engañar / defraudar",
    "Französisch": "tromper / frauder",
    "Italienisch": "ingannare / defraudare",
    "Türkisch": "aldatmak / dolandırmak",
    "Hindi": "धोखा देना / छल करना",
    "Urdu": "دھوکہ دینا / فریب کرنا",
    "Tamil": "மோசடி"
  },
  {
    "Deutsch": "bewegen",
    "Englisch": "move / shift / stir",
    "Portugiesisch": "mover / movimentar",
    "Spanisch": "mover / desplazar",
    "Französisch": "bouger / déplacer",
    "Italienisch": "muovere / spostare",
    "Türkisch": "hareket ettirmek / taşımak",
    "Hindi": "हिलाना / स्थानांतरित करना",
    "Urdu": "ہلانا / حرکت دینا",
    "Tamil": "கலர்"
  },
  {
    "Deutsch": "bewerten",
    "Englisch": "evaluate / rate / assess",
    "Portugiesisch": "avaliar / avaliar",
    "Spanisch": "evaluar / valorar",
    "Französisch": "évaluer / juger",
    "Italienisch": "valutare / stimare",
    "Türkisch": "değerlendirmek / puanlamak",
    "Hindi": "मूल्यांकन करना / आकलन करना",
    "Urdu": "جانچ کرنا / قدر کرنا",
    "Tamil": "மதிப்பிடு"
  },
  {
    "Deutsch": "bezahlen",
    "Englisch": "pay",
    "Portugiesisch": "pagar",
    "Spanisch": "pagar",
    "Französisch": "payer",
    "Italienisch": "pagare",
    "Türkisch": "ödemek",
    "Hindi": "भुगतान करना",
    "Urdu": "ادا کرنا",
    "Tamil": "செலுத்த"
  },
  {
    "Deutsch": "behandeln",
    "Englisch": "treat / handle / deal with",
    "Portugiesisch": "tratar / lidar / tratar com",
    "Spanisch": "tratar / manejar / ocuparse de",
    "Französisch": "traiter / gérer",
    "Italienisch": "trattare / gestire / occuparsi di",
    "Türkisch": "tedavi etmek / ele almak",
    "Hindi": "उपचार करना / निपटना",
    "Urdu": "علاج کرنا / نمٹنا",
    "Tamil": "மருந்திடு"
  },
  {
    "Deutsch": "behaupten",
    "Englisch": "assert / claim / state",
    "Portugiesisch": "afirmar / reivindicar",
    "Spanisch": "afirmar / reclamar / declarar",
    "Französisch": "affirmer / prétendre / déclarer",
    "Italienisch": "affermare / rivendicare / dichiarare",
    "Türkisch": "iddia etmek / söylemek",
    "Hindi": "दावा करना / कहना",
    "Urdu": "دعوی کرنا / کہنا",
    "Tamil": "நூறு"
  },
  {
    "Deutsch": "behindern",
    "Englisch": "obstruct / hinder / hinder",
    "Portugiesisch": "obstruir / impedir",
    "Spanisch": "obstaculizar / impedir",
    "Französisch": "entraver / gêner",
    "Italienisch": "ostacolare / impedire",
    "Türkisch": "engel olmak / aksatmak",
    "Hindi": "बाधा डालना / रोकना",
    "Urdu": "رکاوٹ ڈالنا / روکنا",
    "Tamil": "தடை செய்"
  },
  {
    "Deutsch": "bedienen",
    "Englisch": "serve / operate / attend",
    "Portugiesisch": "servir / operar / atender",
    "Spanisch": "servir / operar / atender",
    "Französisch": "servir / manipuler / assister",
    "Italienisch": "servire / operare / assistere",
    "Türkisch": "hizmet etmek / işletmek",
    "Hindi": "सेवा करना / संचालन करना",
    "Urdu": "خدمت کرنا / آپریٹ کرنا",
    "Tamil": "சேவை செய்"
  },
  {
    "Deutsch": "sich beeilen",
    "Englisch": "hurry / rush",
    "Portugiesisch": "apressar-se / apressar",
    "Spanisch": "apresurarse / darse prisa",
    "Französisch": "se dépêcher",
    "Italienisch": "sbrigarsi / affrettarsi",
    "Türkisch": "acele etmek",
    "Hindi": "जल्दी करना",
    "Urdu": "جلدی کرنا",
    "Tamil": "ஏதோ விரைந்து"
  },
  {
    "Deutsch": "beenden",
    "Englisch": "end / finish / terminate",
    "Portugiesisch": "terminar / concluir",
    "Spanisch": "terminar / finalizar",
    "Französisch": "terminer / finir",
    "Italienisch": "finire / terminare",
    "Türkisch": "bitirmek / sona erdirmek",
    "Hindi": "समाप्त करना",
    "Urdu": "ختم کرنا",
    "Tamil": "முடி"
  },
  {
    "Deutsch": "begleiten",
    "Englisch": "accompany / escort / go with",
    "Portugiesisch": "acompanhar / escoltar",
    "Spanisch": "acompañar / escoltar",
    "Französisch": "accompagner / escorter",
    "Italienisch": "accompagnare / scortare",
    "Türkisch": "eşlik etmek / refakat etmek",
    "Hindi": "साथ देना / साथ जाना",
    "Urdu": "ساتھ دینا / ہمراہ جانا",
    "Tamil": "இணைய"
  },
  {
    "Deutsch": "begründen",
    "Englisch": "justify / give reason / found",
    "Portugiesisch": "justificar / fundamentar",
    "Spanisch": "justificar / fundamentar",
    "Französisch": "justifier / fonder",
    "Italienisch": "giustificare / fondare",
    "Türkisch": "gerekçelendirmek / dayandırmak",
    "Hindi": "तर्क देना / आधार देना",
    "Urdu": "جواز دینا / بنیاد دینا",
    "Tamil": "தேர்ப்பு"
  },
  {
    "Deutsch": "begrüßen",
    "Englisch": "greet / welcome",
    "Portugiesisch": "cumprimentar / saudar / receber",
    "Spanisch": "saludar / dar la bienvenida",
    "Französisch": "saluer / accueillir",
    "Italienisch": "salutare / accogliere",
    "Türkisch": "selamlamak / hoş geldin demek",
    "Hindi": "स्वागत करना / अभिवादन करना",
    "Urdu": "خوش آمدید کہنا / سلام کرنا",
    "Tamil": "வாழ்த்து"
  },
  {
    "Deutsch": "bitten",
    "Englisch": "ask / request / plead",
    "Portugiesisch": "pedir / solicitar",
    "Spanisch": "pedir / rogar",
    "Französisch": "demander / prier",
    "Italienisch": "chiedere / pregare",
    "Türkisch": "istemek / rica etmek",
    "Hindi": "बिनती करना / मांगना",
    "Urdu": "درخواست کرنا / مانگنا",
    "Tamil": "கோர"
  },
  {
    "Deutsch": "buchen",
    "Englisch": "book / reserve",
    "Portugiesisch": "reservar / marcar",
    "Spanisch": "reservar",
    "Französisch": "réserver / engager",
    "Italienisch": "prenotare / riservare",
    "Türkisch": "rezervasyon yapmak / ayırtmak",
    "Hindi": "बुक करना / आरक्षित करना",
    "Urdu": "بک کرنا / محفوظ کرنا",
    "Tamil": "பதிவு செய்"
  },
  {
    "Deutsch": "buchstabieren",
    "Englisch": "spell / spell out",
    "Portugiesisch": "soletrar / fazer a soletração",
    "Spanisch": "deletrear / deletrear",
    "Französisch": "épeler / orthographier",
    "Italienisch": "dettare / sillabare",
    "Türkisch": "hecelemek",
    "Hindi": "वर्तनी करना / अक्षर करना",
    "Urdu": "ہجے کرنا / لفظ کرنا",
    "Tamil": "எழுதச் சொல்"
  },
  {
    "Deutsch": "danken",
    "Englisch": "thank / thank someone",
    "Portugiesisch": "agradecer / agradecer",
    "Spanisch": "agradecer",
    "Französisch": "remercier",
    "Italienisch": "ringraziare",
    "Türkisch": "teşekkür etmek",
    "Hindi": "धन्यवाद देना",
    "Urdu": "شکریہ کرنا",
    "Tamil": "நன்றி"
  },
  {
    "Deutsch": "darstellen",
    "Englisch": "portray / represent / depict",
    "Portugiesisch": "representar / retratar",
    "Spanisch": "representar / retratar",
    "Französisch": "représenter / dépeindre",
    "Italienisch": "rappresentare / raffigurare",
    "Türkisch": "göstermek / temsil etmek",
    "Hindi": "प्रस्तुत करना / चित्रित करना",
    "Urdu": "پیش کرنا / پیش کرنا",
    "Tamil": "காண்பி"
  },
  {
    "Deutsch": "dauern",
    "Englisch": "last / endure / continue",
    "Portugiesisch": "durar / perdurar",
    "Spanisch": "durar / perdurar",
    "Französisch": "durer / durer / continuer",
    "Italienisch": "durare / proseguire",
    "Türkisch": "sürmek / devam etmek",
    "Hindi": "टिकना / जारी रहना",
    "Urdu": "ٹکرنا / جاری رہنا",
    "Tamil": "தொடர்"
  },
  {
    "Deutsch": "dekorieren",
    "Englisch": "decorate",
    "Portugiesisch": "decorar / enfeitar",
    "Spanisch": "decorar",
    "Französisch": "décorer",
    "Italienisch": "decorare",
    "Türkisch": "süslemek / dekore etmek",
    "Hindi": "सजाना / अलंकृत करना",
    "Urdu": "سجانا / آرائش کرنا",
    "Tamil": "அலங்க"
  },
  {
    "Deutsch": "dienen",
    "Englisch": "serve / be of service",
    "Portugiesisch": "servir / estar a serviço",
    "Spanisch": "servir / ser útil",
    "Französisch": "servir / être utile",
    "Italienisch": "servire / essere utile",
    "Türkisch": "hizmet etmek / fayda vermek",
    "Hindi": "सेवा करना / उपयोगी होना",
    "Urdu": "خدمت کرنا / مفید ہونا",
    "Tamil": "பணியாற்ற"
  },
  {
    "Deutsch": "diskutieren",
    "Englisch": "discuss / debate",
    "Portugiesisch": "discutir / debater",
    "Spanisch": "discutir / debatir",
    "Französisch": "discuter / débattre",
    "Italienisch": "discutere / dibattere",
    "Türkisch": "tartışmak / müzakere etmek",
    "Hindi": "चर्चा करना / वाद-विवाद करना",
    "Urdu": "بحث کرنا / مذاکرہ کرنا",
    "Tamil": "விமர்சிக்க"
  },
  {
    "Deutsch": "donnern",
    "Englisch": "thunder / roar",
    "Portugiesisch": "trovejar / retumbar",
    "Spanisch": "tronar / retumbar",
    "Französisch": "tonner / gronder",
    "Italienisch": "tuonare / rimbombare",
    "Türkisch": "gök gürlemek / uğuldamak",
    "Hindi": "गरजना / गर्जना",
    "Urdu": "گرجنا / گرجنا",
    "Tamil": "தரணி"
  },
  {
    "Deutsch": "drehen",
    "Englisch": "turn / rotate / spin",
    "Portugiesisch": "girar / rodar",
    "Spanisch": "girar / rotar / girar",
    "Französisch": "tourner / pivoter",
    "Italienisch": "girare / ruotare",
    "Türkisch": "döndürmek / dönmek",
    "Hindi": "घुमाना / घूमना",
    "Urdu": "گھومنا / گھمانا",
    "Tamil": "சுழி"
  },
  {
    "Deutsch": "drucken",
    "Englisch": "print / press",
    "Portugiesisch": "imprimir / prensar",
    "Spanisch": "imprimir / presionar",
    "Französisch": "imprimer / presser",
    "Italienisch": "stampare / premere",
    "Türkisch": "yazdırmak / basmak",
    "Hindi": "छापना / दबाना",
    "Urdu": "پرنٹ کرنا / دبانا",
    "Tamil": "அச்சிடு"
  },
  {
    "Deutsch": "drücken",
    "Englisch": "press / push / squeeze",
    "Portugiesisch": "pressionar / empurrar / apertar",
    "Spanisch": "presionar / empujar / apretar",
    "Französisch": "appuyer / pousser / presser",
    "Italienisch": "premere / spingere / schiacciare",
    "Türkisch": "basmak / itmek / sıkarak",
    "Hindi": "दबाना / धक्का देना / निचोड़ना",
    "Urdu": "دبانا / دھکیلنا / نچوڑنا",
    "Tamil": "சுத்த"
  },
  {
    "Deutsch": "sich duschen",
    "Englisch": "shower / take a shower",
    "Portugiesisch": "tomar banho / ducharse",
    "Spanisch": "ducharse / tomar una ducha",
    "Französisch": "prendre une douche / se doucher",
    "Italienisch": "fare la doccia / docciarsi",
    "Türkisch": "duş almak / duş yap",
    "Hindi": "शॉवर लेना / नहाना",
    "Urdu": "غسل کرنا / نہانا",
    "Tamil": "குளித்து"
  },
  {
    "Deutsch": "duzen",
    "Englisch": "address (informally) as 'you' / use the informal 'you'",
    "Portugiesisch": "tratar por tu / usar o informal 'você'",
    "Spanisch": "tutear / usar el 'tú'",
    "Französisch": "tutoyer / utiliser le 'tu'",
    "Italienisch": "dare del tu / usare il 'tu'",
    "Türkisch": "sen diye hitap etmek",
    "Hindi": "तो कह कर संबोधित करना / अनौपचारिक रूप से 'तू' कहना",
    "Urdu": "تم کہ کر مخاطب کرنا / غیر رسمی 'تم' کہنا",
    "Tamil": "நீ என்று கூற"
  },
  {
    "Deutsch": "sich eignen",
    "Englisch": "be suited / be appropriate / be suitable",
    "Portugiesisch": "servir / adequar-se / ser apropriado",
    "Spanisch": "servir / adecuarse / ser adecuado",
    "Französisch": "convenir / être adéquat",
    "Italienisch": "andare bene / essere adatto",
    "Türkisch": "uygun olmak / elverişli olmak",
    "Hindi": "उपयुक्त होना / अनुकूल होना",
    "Urdu": "مناسب ہونا / موزوں ہونا",
    "Tamil": "வழிகாட்டு"
  },
  {
    "Deutsch": "einfügen",
    "Englisch": "insert / insert / paste",
    "Portugiesisch": "inserir / colar",
    "Spanisch": "insertar / pegar",
    "Französisch": "insérer / coller",
    "Italienisch": "inserire / incollare",
    "Türkisch": "eklemek / yapıştırmak",
    "Hindi": "सम्मिलित करना / चिपकाना",
    "Urdu": "شامل کرنا / چپکانا",
    "Tamil": "சேர்க்க"
  },
  {
    "Deutsch": "einführen",
    "Englisch": "introduce / export / import",
    "Portugiesisch": "introduzir / importar / exportar",
    "Spanisch": "introducir / importar / exportar",
    "Französisch": "introduire / importer / exporter",
    "Italienisch": "introdurre / importare / esportare",
    "Türkisch": "tanıtmak / ithal etmek / ihraç etmek",
    "Hindi": "परिचित करना / आयात करना / निर्यात करना",
    "Urdu": "تعریف کرنا / درآمد کرنا / برآمد کرنا",
    "Tamil": "அறிமுகம்"
  },
  {
    "Deutsch": "sich einigen",
    "Englisch": "agree / come to agreement",
    "Portugiesisch": "acordar / chegar a um acordo",
    "Spanisch": "acordar / ponerse de acuerdo",
    "Französisch": "se mettre d'accord / convenir",
    "Italienisch": "mettersi d'accordo / concordare",
    "Türkisch": "anlaşmak / mutabakata varmak",
    "Hindi": "सहमति होना / मिल जाना",
    "Urdu": "اتفاق کرنا / متفق ہونا",
    "Tamil": "ஏற்றுக்கொள்"
  }
];

const esc = (str) => str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const filePath = path.join(__dirname, 'src/data/b1/regularverbs.ts');
const fileContent = fs.readFileSync(filePath, 'utf8');

const existingPattern = /deutsch:\s*'([^']+)'/g;
const existingVerbs = new Set();
let match;
while ((match = existingPattern.exec(fileContent)) !== null) {
  existingVerbs.add(match[1].toLowerCase());
}

const filteredVerbs = newVerbs.filter(verb =>
  !existingVerbs.has(verb.Deutsch.toLowerCase())
);

console.log(`Block 3: ${newVerbs.length} verbs`);
console.log(`Found ${existingVerbs.size} existing verbs`);
console.log(`Adding ${filteredVerbs.length} new verbs`);

const allVerbsMap = new Map();

const existingVerbPattern = /\{[\s\S]*?deutsch:\s*'([^']+)'[\s\S]*?\}/g;
while ((match = existingVerbPattern.exec(fileContent)) !== null) {
  const verbBlock = match[0];
  const deutschMatch = verbBlock.match(/deutsch:\s*'([^']+)'/);
  if (deutschMatch) {
    allVerbsMap.set(deutschMatch[1].toLowerCase(), verbBlock);
  }
}

filteredVerbs.forEach(verb => {
  const key = verb.Deutsch.toLowerCase();
  const verbEntry = `  {
    deutsch: '${esc(verb.Deutsch)}',
    englisch: '${esc(verb.Englisch)}',
    portugiesisch: '${esc(verb.Portugiesisch)}',
    spanisch: '${esc(verb.Spanisch)}',
    franzoesisch: '${esc(verb.Französisch)}',
    italienisch: '${esc(verb.Italienisch)}',
    tuerkisch: '${esc(verb.Türkisch)}',
    hindi: '${esc(verb.Hindi)}',
    urdu: '${esc(verb.Urdu)}',
    tamil: '${esc(verb.Tamil)}'
  }`;
  allVerbsMap.set(key, verbEntry);
});

const sortedVerbs = Array.from(allVerbsMap.entries())
  .sort((a, b) => a[0].localeCompare(b[0], 'de'))
  .map(entry => entry[1]);

const newContent = `import { commonLanguages as languages } from '../commonLanguages';

export const regularVerbs = [
${sortedVerbs.join(',\n')}
];
`;

fs.writeFileSync(filePath, newContent, 'utf8');
console.log(`Successfully wrote ${sortedVerbs.length} total verbs`);
