const fs = require('fs');

const newVerbs = [
  {
    "Deutsch": "abbiegen",
    "Englisch": "turn off / turn",
    "Portugiesisch": "virar",
    "Spanisch": "girar",
    "Französisch": "tourner",
    "Italienisch": "girare",
    "Türkisch": "sapmak",
    "Hindi": "मोड़ लेना",
    "Urdu": "مڑنا",
    "Tamil": "வளைவு"
  },
  {
    "Deutsch": "abfahren",
    "Englisch": "depart / set off",
    "Portugiesisch": "partir / sair",
    "Spanisch": "partir / salir",
    "Französisch": "partir / s'en aller",
    "Italienisch": "partire",
    "Türkisch": "hareket etmek / ayrılmak",
    "Hindi": "रवाना होना",
    "Urdu": "روانہ ہونا",
    "Tamil": "புறப்படுதல்"
  },
  {
    "Deutsch": "abgeben",
    "Englisch": "give off / hand in",
    "Portugiesisch": "entregar / ceder",
    "Spanisch": "entregar / dar",
    "Französisch": "donner / remettre",
    "Italienisch": "consegnare / dare",
    "Türkisch": "vermek / teslim etmek",
    "Hindi": "सौंपना / देना",
    "Urdu": "سپرد کرنا / دینا",
    "Tamil": "பரமரக்கூறு / கொடுக்க"
  },
  {
    "Deutsch": "abhängen",
    "Englisch": "depend / hang off",
    "Portugiesisch": "depender",
    "Spanisch": "depender",
    "Französisch": "dépendre",
    "Italienisch": "dipendere",
    "Türkisch": "bağlı olmak / asılı kalmak",
    "Hindi": "निर्भर करना",
    "Urdu": "مُعتمد ہونا",
    "Tamil": "பதிலாக இருக்க"
  },
  {
    "Deutsch": "abheben",
    "Englisch": "lift off / withdraw",
    "Portugiesisch": "levantar / levantar voo",
    "Spanisch": "levantar / despegar",
    "Französisch": "décoller / lever",
    "Italienisch": "sollevare / decollare",
    "Türkisch": "havalanmak / çekmek",
    "Hindi": "उठाना / विमान उड़ना",
    "Urdu": "اٹھانا / پرواز کرنا",
    "Tamil": "எழுச்சி / உயர்த்த"
  },
  {
    "Deutsch": "abschreiben",
    "Englisch": "copy / write off",
    "Portugiesisch": "copiar / depreciar",
    "Spanisch": "copiar / amortizar",
    "Französisch": "copier / amortir",
    "Italienisch": "copiare / ammortizzare",
    "Türkisch": "kopyalamak / silmek",
    "Hindi": "नकल करना / लिखकर मिटाना",
    "Urdu": "نقل کرنا / مٹا دینا",
    "Tamil": "நகலெடு / அழிக்க"
  },
  {
    "Deutsch": "ablehnen",
    "Englisch": "refuse / reject",
    "Portugiesisch": "recusar / rejeitar",
    "Spanisch": "rechazar / negar",
    "Französisch": "refuser",
    "Italienisch": "rifiutare",
    "Türkisch": "reddetmek / geri çevirmek",
    "Hindi": "इंकार करना / अस्वीकार करना",
    "Urdu": "انکار کرنا / مسترد کرنا",
    "Tamil": "நிராகரிக்க"
  },
  {
    "Deutsch": "abmachen",
    "Englisch": "arrange / agree on",
    "Portugiesisch": "acertar / combinar",
    "Spanisch": "arreglar / acordar",
    "Französisch": "arranger / convenir",
    "Italienisch": "accordare / sistemare",
    "Türkisch": "ayarlamak / kararlaştırmak",
    "Hindi": "निश्चय करना / तय करना",
    "Urdu": "طے کرنا / ترتیب دینا",
    "Tamil": "ஒப்புக்கொள்ள"
  },
  {
    "Deutsch": "abnehmen",
    "Englisch": "decrease / take off",
    "Portugiesisch": "diminuir / tirar",
    "Spanisch": "disminuir / quitar",
    "Französisch": "diminuer / ôter",
    "Italienisch": "diminuire / togliere",
    "Türkisch": "azalmak / çıkarmak",
    "Hindi": "घटाना / उतारना",
    "Urdu": "کم کرنا / اتارنا",
    "Tamil": "குறைப்பதற்காக / எடு"
  },
  {
    "Deutsch": "anbieten",
    "Englisch": "offer",
    "Portugiesisch": "oferecer",
    "Spanisch": "ofrecer",
    "Französisch": "offrir",
    "Italienisch": "offrire",
    "Türkisch": "sunmak / teklif etmek",
    "Hindi": "प्रस्ताव करना",
    "Urdu": "پیشکش کرنا",
    "Tamil": "சிபாரிசு"
  },
  {
    "Deutsch": "anhaben",
    "Englisch": "wear / have on",
    "Portugiesisch": "vestir / usar",
    "Spanisch": "llevar puesto / usar",
    "Französisch": "porter / avoir sur soi",
    "Italienisch": "indossare / avere su",
    "Türkisch": "giymek / üzerinde olmak",
    "Hindi": "पहनना / होने",
    "Urdu": "پہننا / موجود ہونا",
    "Tamil": "அணிந்து கொள்ள"
  },
  {
    "Deutsch": "ankommen",
    "Englisch": "arrive",
    "Portugiesisch": "chegar",
    "Spanisch": "llegar",
    "Französisch": "arriver",
    "Italienisch": "arrivare",
    "Türkisch": "varmak",
    "Hindi": "पहुचना",
    "Urdu": "پہنچنا",
    "Tamil": "முடிவா"
  },
  {
    "Deutsch": "annehmen",
    "Englisch": "accept / assume",
    "Portugiesisch": "aceitar / assumir",
    "Spanisch": "aceptar / asumir",
    "Französisch": "accepter / supposer",
    "Italienisch": "accettare / assumere",
    "Türkisch": "kabul etmek / varsaymak",
    "Hindi": "स्वीकार करना / अनुमान लगाना",
    "Urdu": "قبول کرنا / مفروضہ کرنا",
    "Tamil": "ஏற்க"
  },
  {
    "Deutsch": "anrufen",
    "Englisch": "call / phone",
    "Portugiesisch": "ligar / telefonar",
    "Spanisch": "llamar / telefonear",
    "Französisch": "appeler / téléphoner",
    "Italienisch": "chiamare",
    "Türkisch": "aramak / telefon etmek",
    "Hindi": "बुलाना / फोन करना",
    "Urdu": "بلانا / فون کرنا",
    "Tamil": "கால்"
  },
  {
    "Deutsch": "ansehen",
    "Englisch": "look at / watch",
    "Portugiesisch": "ver / olhar",
    "Spanisch": "ver / mirar",
    "Französisch": "regarder / voir",
    "Italienisch": "guardare / vedere",
    "Türkisch": "bakmak / izlemek",
    "Hindi": "देखना / निहारना",
    "Urdu": "دیکھنا",
    "Tamil": "பார்க்க"
  },
  {
    "Deutsch": "ansprechen",
    "Englisch": "address / speak to",
    "Portugiesisch": "dirigir-se / falar com",
    "Spanisch": "dirigirse / hablar con",
    "Französisch": "adresser / parler à",
    "Italienisch": "rivolgersi / parlare a",
    "Türkisch": "hitap etmek / konuşmak",
    "Hindi": "संबोधित करना / बात करना",
    "Urdu": "خطاب کرنا / بات کرنا",
    "Tamil": "மொழி"
  },
  {
    "Deutsch": "anziehen",
    "Englisch": "put on / dress",
    "Portugiesisch": "vestir / colocar",
    "Spanisch": "ponerse / vestir",
    "Französisch": "mettre / habiller",
    "Italienisch": "mettere / vestire",
    "Türkisch": "giymek / üzerini giydirmek",
    "Hindi": "पहनना / तैयार करना",
    "Urdu": "پہننا / لباس دینا",
    "Tamil": "அணிய"
  },
  {
    "Deutsch": "auffallen",
    "Englisch": "stand out / attract attention",
    "Portugiesisch": "chamar atenção / sobressair",
    "Spanisch": "destacar / llamar la atención",
    "Französisch": "se démarquer / attirer l'attention",
    "Italienisch": "farsi notare / attirare attenzione",
    "Türkisch": "dikkat çekmek",
    "Hindi": "ध्यान देना / अलग दिखना",
    "Urdu": "توجہ دلانا / نمایاں ہونا",
    "Tamil": "குறிப்பிட்ட"
  },
  {
    "Deutsch": "aufgeben",
    "Englisch": "give up / relinquish",
    "Portugiesisch": "desistir / entregar",
    "Spanisch": "rendirse / entregar",
    "Französisch": "abandonner / céder",
    "Italienisch": "rinunciare / consegnare",
    "Türkisch": "vazgeçmek / teslim etmek",
    "Hindi": "त्याग देना / छोड़ना",
    "Urdu": "تخلیہ کرنا / چھوڑ دینا",
    "Tamil": "விட்டுவிடு"
  },
  {
    "Deutsch": "aufheben",
    "Englisch": "pick up / keep / repeal",
    "Portugiesisch": "levantar / manter / revogar",
    "Spanisch": "levantar / conservar / anular",
    "Französisch": "ramasser / garder / abroger",
    "Italienisch": "raccogliere / mantenere / abrogare",
    "Türkisch": "toplamak / kaldırmak / iptal etmek",
    "Hindi": "उठाना / रखना / रद्द करना",
    "Urdu": "اٹھانا / برقرار رکھنا / منسوخ کرنا",
    "Tamil": "எடுத்து / காப்பத / ரத்து"
  },
  {
    "Deutsch": "aufnehmen",
    "Englisch": "record / pick up / receive",
    "Portugiesisch": "gravar / receber",
    "Spanisch": "grabar / recibir",
    "Französisch": "enregistrer / recevoir",
    "Italienisch": "registrare / ricevere",
    "Türkisch": "kayıt etmek / almak",
    "Hindi": "रिकॉर्ड करना / प्राप्त करना",
    "Urdu": "ریکارڈ کرنا / وصول کرنا",
    "Tamil": "பதிவு / பெற"
  },
  {
    "Deutsch": "aufstehen",
    "Englisch": "stand up / get up",
    "Portugiesisch": "levantar-se / ficar em pé",
    "Spanisch": "levantarse",
    "Französisch": "se lever",
    "Italienisch": "alzarsi / stare in piedi",
    "Türkisch": "ayağa kalkmak",
    "Hindi": "उठना / खड़ा होना",
    "Urdu": "کھڑا ہونا",
    "Tamil": "உயர்தல்"
  },
  {
    "Deutsch": "auftreten",
    "Englisch": "appear / perform / occur",
    "Portugiesisch": "aparecer / atuar / ocorrer",
    "Spanisch": "aparecer / actuar / ocurrir",
    "Französisch": "apparaître / se produire",
    "Italienisch": "apparire / esibirsi / verificarsi",
    "Türkisch": "ortaya çıkmak / sahneye çıkmak / meydana gelmek",
    "Hindi": "प्रकट होना / प्रदर्शन करना / घटना होना",
    "Urdu": "ظاہر ہونا / کارکردگی کرنا / وقوع پذیر ہونا",
    "Tamil": "தினம்தினம்"
  },
  {
    "Deutsch": "ausfallen",
    "Englisch": "fail / drop out / turn out",
    "Portugiesisch": "falhar / não ocorrer / revelar-se",
    "Spanisch": "fallar / suspender / resultar",
    "Französisch": "échouer / ne pas avoir lieu",
    "Italienisch": "fallire / non avere luogo",
    "Türkisch": "düşmek / iptal olmak / çıkmak",
    "Hindi": "नाकाम होना / बाहर होना",
    "Urdu": "ناکام ہونا / خارج ہونا",
    "Tamil": "விடு / தோன்ற"
  }
];

// Read existing file
const filePath = '/tmp/cc-agent/57835837/project/src/data/b1/irregularverbs.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Extract existing verbs
const existingMatch = content.match(/export const irregularVerbs = \[([\s\S]*?)\];/);
if (!existingMatch) {
  console.error('Could not parse existing verbs');
  process.exit(1);
}

// Parse existing verbs
const existingVerbs = [];
const verbRegex = /deutsch:\s*'([^']+)'/g;
let match;
while ((match = verbRegex.exec(existingMatch[1])) !== null) {
  existingVerbs.push(match[1]);
}

console.log(`Found ${existingVerbs.length} existing verbs`);

// Filter out duplicates and convert new verbs
const uniqueNewVerbs = newVerbs.filter(verb =>
  !existingVerbs.includes(verb.Deutsch)
);

console.log(`Adding ${uniqueNewVerbs.length} new verbs`);

// Convert to the correct format
const formattedVerbs = uniqueNewVerbs.map(verb => ({
  deutsch: verb.Deutsch,
  englisch: verb.Englisch,
  portugiesisch: verb.Portugiesisch,
  spanisch: verb.Spanisch,
  franzoesisch: verb.Französisch,
  italienisch: verb.Italienisch,
  tuerkisch: verb.Türkisch,
  hindi: verb.Hindi,
  urdu: verb.Urdu,
  tamil: verb.Tamil
}));

// Sort by German word
formattedVerbs.sort((a, b) => a.deutsch.localeCompare(b.deutsch, 'de'));

// Escape single quotes in strings
const escapeQuotes = (str) => str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

// Generate file content
const verbsStr = formattedVerbs.map(verb =>
  `  {\n    deutsch: '${escapeQuotes(verb.deutsch)}',\n    englisch: '${escapeQuotes(verb.englisch)}',\n    portugiesisch: '${escapeQuotes(verb.portugiesisch)}',\n    spanisch: '${escapeQuotes(verb.spanisch)}',\n    franzoesisch: '${escapeQuotes(verb.franzoesisch)}',\n    italienisch: '${escapeQuotes(verb.italienisch)}',\n    tuerkisch: '${escapeQuotes(verb.tuerkisch)}',\n    hindi: '${verb.hindi}',\n    urdu: '${verb.urdu}',\n    tamil: '${verb.tamil}'\n  }`
).join(',\n');

const fileContent = `import { commonLanguages as languages } from '../commonLanguages';

export const irregularVerbs = [
${verbsStr}
];
`;

// Write file
fs.writeFileSync(filePath, fileContent, 'utf8');

console.log(`Successfully wrote ${formattedVerbs.length} total verbs (${uniqueNewVerbs.length} new)`);
