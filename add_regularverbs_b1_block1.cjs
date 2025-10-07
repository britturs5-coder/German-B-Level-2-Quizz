const fs = require('fs');
const path = require('path');

const newVerbs = [
  {
    "Deutsch": "abholen",
    "Englisch": "pick up / fetch",
    "Portugiesisch": "buscar / apanhar",
    "Spanisch": "recoger",
    "Französisch": "ramasser / venir chercher",
    "Italienisch": "ritirare / andare a prendere",
    "Türkisch": "almaya gitmek / almak",
    "Hindi": "ले जाना / लेने जाना",
    "Urdu": "لے جانا / لینے جانا",
    "Tamil": "எடுத்து வர"
  },
  {
    "Deutsch": "ablehnen",
    "Englisch": "refuse / reject",
    "Portugiesisch": "recusar / rejeitar",
    "Spanisch": "rechazar",
    "Französisch": "refuser",
    "Italienisch": "rifiutare",
    "Türkisch": "reddetmek",
    "Hindi": "इंकार करना",
    "Urdu": "انکار کرنا",
    "Tamil": "நிராகரிக்க"
  },
  {
    "Deutsch": "abmachen",
    "Englisch": "arrange / agree on / settle",
    "Portugiesisch": "acertar / combinar / acordar",
    "Spanisch": "arreglar / acordar / convenir",
    "Französisch": "arranger / convenir",
    "Italienisch": "accordare / stabilire",
    "Türkisch": "kararlaştırmak / ayarlamak",
    "Hindi": "तय करना / समझौता करना",
    "Urdu": "معاہدہ کرنا / ترتیب دینا",
    "Tamil": "ஒப்புக்கொள்ள"
  },
  {
    "Deutsch": "abonnieren",
    "Englisch": "subscribe",
    "Portugiesisch": "assinar / subscrever",
    "Spanisch": "suscribirse",
    "Französisch": "s'abonner",
    "Italienisch": "abbonarsi / sottoscrivere",
    "Türkisch": "abone olmak",
    "Hindi": "सदस्यता लेना",
    "Urdu": "رکنیت لینا",
    "Tamil": "சப்ஸ்கிரைப்ஸ்"
  },
  {
    "Deutsch": "absagen",
    "Englisch": "cancel / decline",
    "Portugiesisch": "cancelar / recusar",
    "Spanisch": "cancelar / rechazar",
    "Französisch": "annuler / décliner",
    "Italienisch": "cancellare / rifiutare",
    "Türkisch": "iptal etmek / reddetmek",
    "Hindi": "रद्द करना / इनकार करना",
    "Urdu": "منسوخ کرنا / انکار کرنا",
    "Tamil": "ரத்து செய்ய"
  },
  {
    "Deutsch": "abstimmen",
    "Englisch": "vote / coordinate / harmonize",
    "Portugiesisch": "votar / coordenar / harmonizar",
    "Spanisch": "votar / coordinar / armonizar",
    "Französisch": "voter / coordonner",
    "Italienisch": "votare / coordinare / armonizzare",
    "Türkisch": "oy vermek / koordine etmek",
    "Hindi": "मत देना / समन्वय करना",
    "Urdu": "ووٹ کرنا / ہم آہنگ کرنا",
    "Tamil": "வாக் கொள்ள"
  },
  {
    "Deutsch": "abwaschen",
    "Englisch": "wash up / wash dishes",
    "Portugiesisch": "lavar / lavar louça",
    "Spanisch": "lavar / lavar los platos",
    "Französisch": "laver / faire la vaisselle",
    "Italienisch": "lavare / lavare i piatti",
    "Türkisch": "yıkamak / bulaşık yıkamak",
    "Hindi": "धोना / बर्तन धोना",
    "Urdu": "دھونا / برتن دھونا",
    "Tamil": "கொல்லுதல்"
  },
  {
    "Deutsch": "achten",
    "Englisch": "pay attention / heed / respect",
    "Portugiesisch": "prestar atenção / respeitar",
    "Spanisch": "prestar atención / respetar",
    "Französisch": "faire attention / respecter",
    "Italienisch": "prestare attenzione / rispettare",
    "Türkisch": "dikkat etmek / saygı göstermek",
    "Hindi": "ध्यान देना / सम्मान करना",
    "Urdu": "توجہ دینا / احترام کرنا",
    "Tamil": "கவனித்தல்"
  },
  {
    "Deutsch": "achtgeben",
    "Englisch": "be careful / pay heed",
    "Portugiesisch": "ter cuidado / atentar",
    "Spanisch": "tener cuidado / prestar atención",
    "Französisch": "faire attention / prêter attention",
    "Italienisch": "fare attenzione / prestare attenzione",
    "Türkisch": "dikkat etmek / önem vermek",
    "Hindi": "सावधान होना / ध्यान देना",
    "Urdu": "محتاط ہونا / توجہ دینا",
    "Tamil": "கவனிக்க"
  },
  {
    "Deutsch": "akzeptieren",
    "Englisch": "accept",
    "Portugiesisch": "aceitar / aceitar",
    "Spanisch": "aceptar",
    "Französisch": "accepter",
    "Italienisch": "accettare",
    "Türkisch": "kabul etmek",
    "Hindi": "स्वीकार करना",
    "Urdu": "قبول کرنا",
    "Tamil": "ஏற்க"
  },
  {
    "Deutsch": "sich amüsieren",
    "Englisch": "have fun / amuse oneself",
    "Portugiesisch": "divertir-se",
    "Spanisch": "divertirse",
    "Französisch": "s'amuser",
    "Italienisch": "divertirsi",
    "Türkisch": "eğlenmek / hoş vakit geçirmek",
    "Hindi": "मज़ा करना / आनंद लेना",
    "Urdu": "تفریح کرنا / لطف اندوز ہونا",
    "Tamil": "உகந்த விருந்தினராக இரு"
  },
  {
    "Deutsch": "analysieren",
    "Englisch": "analyze / analyse",
    "Portugiesisch": "analisar",
    "Spanisch": "analizar",
    "Französisch": "analyser",
    "Italienisch": "analizzare",
    "Türkisch": "analiz etmek",
    "Hindi": "विश्लेषण करना",
    "Urdu": "تجزیہ کرنا",
    "Tamil": "விசாரணை"
  },
  {
    "Deutsch": "anklicken",
    "Englisch": "click / click on",
    "Portugiesisch": "clicar / clicar em",
    "Spanisch": "hacer clic / clicar en",
    "Französisch": "cliquer / cliquer sur",
    "Italienisch": "cliccare",
    "Türkisch": "tıklamak / üzerine tıklamak",
    "Hindi": "क्लिक करना / क्लिक करना पर",
    "Urdu": "کلک کرنا / کلک کرنا پر",
    "Tamil": "கிளிக்"
  },
  {
    "Deutsch": "ankündigen",
    "Englisch": "announce / proclaim",
    "Portugiesisch": "anunciar / proclamar",
    "Spanisch": "anunciar / proclamar",
    "Französisch": "annoncer / proclamer",
    "Italienisch": "annunciare / proclamare",
    "Türkisch": "duyurmak / ilan etmek",
    "Hindi": "घोषणा करना",
    "Urdu": "اعلان کرنا",
    "Tamil": "அறிவித்தல்"
  },
  {
    "Deutsch": "anmelden",
    "Englisch": "register / sign up / log in",
    "Portugiesisch": "registrar / inscrever-se / logar",
    "Spanisch": "registrar / inscribirse / iniciar sesión",
    "Französisch": "s'inscrire / enregistrer / se connecter",
    "Italienisch": "registrarsi / iscriversi / accedere",
    "Türkisch": "kayıt olmak / giriş yapmak",
    "Hindi": "पंजीकरण करना / साइन अप करना",
    "Urdu": "رجسٹر کرنا / سائن اپ کرنا",
    "Tamil": "பதிவு செய்"
  },
  {
    "Deutsch": "anreden",
    "Englisch": "address (someone) / speak to",
    "Portugiesisch": "dirigir-se a / dirigir",
    "Spanisch": "dirigirse a / hablar con",
    "Französisch": "s'adresser à / appeler",
    "Italienisch": "rivolgersi a / indirizzare",
    "Türkisch": "hitap etmek / seslenmek",
    "Hindi": "उद्दिष्ट करना / संबोधित करना",
    "Urdu": "خطاب کرنا / بلا کرنا",
    "Tamil": "சமர்ப்பி"
  },
  {
    "Deutsch": "anschaffen",
    "Englisch": "acquire / procure / get",
    "Portugiesisch": "adquirir / comprar",
    "Spanisch": "adquirir / comprar",
    "Französisch": "acquérir / procurer",
    "Italienisch": "acquisire / procurarsi",
    "Türkisch": "edinmek / satın almak",
    "Hindi": "प्राप्त करना / खरीदना",
    "Urdu": "حاصل کرنا / خریدنا",
    "Tamil": "பெற்று கொள்"
  },
  {
    "Deutsch": "anschließen",
    "Englisch": "connect / join / attach",
    "Portugiesisch": "conectar / juntar / anexar",
    "Spanisch": "conectar / unir / adjuntar",
    "Französisch": "brancher / connecter / joindre",
    "Italienisch": "collegare / connettere / unire",
    "Türkisch": "bağlamak / katılmak / eklemek",
    "Hindi": "जोड़ना / मिलाना",
    "Urdu": "جوڑنا / منسلک کرنا",
    "Tamil": "இணை"
  },
  {
    "Deutsch": "anschnallen",
    "Englisch": "fasten / buckle up / strap on",
    "Portugiesisch": "afivelar / prender / apertar",
    "Spanisch": "abrochar / abrocharse",
    "Französisch": "attacher / boucler / sangler",
    "Italienisch": "allacciare / fissare / mettere la cintura",
    "Türkisch": "kemer takmak / bağlamak",
    "Hindi": "बाँधना / बेल्ट बाँधना",
    "Urdu": "باندھنا / باندھنا بیلٹ",
    "Tamil": "பெட்டி"
  },
  {
    "Deutsch": "anstellen",
    "Englisch": "employ / hire / turn on",
    "Portugiesisch": "empregar / contratar / ligar",
    "Spanisch": "emplear / contratar / encender",
    "Französisch": "employer / engager / allumer",
    "Italienisch": "assumere / ingaggiare / attivare",
    "Türkisch": "işe almak / çalıştırmak / açmak",
    "Hindi": "नियुक्त करना / काम देना / शुरू करना",
    "Urdu": "ملازم رکھنا / کام پر رکھنا / چلانا",
    "Tamil": "வேலைக்குப் போடு"
  },
  {
    "Deutsch": "sich anstrengen",
    "Englisch": "make an effort / strive / exert oneself",
    "Portugiesisch": "esforçar-se / empenhar-se",
    "Spanisch": "esforzarse / hacer un esfuerzo",
    "Französisch": "s'efforcer / faire un effort",
    "Italienisch": "sforzarsi / fare uno sforzo",
    "Türkisch": "çabalamak / gayret etmek",
    "Hindi": "प्रयास करना / संघर्ष करना",
    "Urdu": "کوشش کرنا / جدوجہد کرنا",
    "Tamil": "முயற்சி செய்"
  },
  {
    "Deutsch": "anwenden",
    "Englisch": "apply / use / employ",
    "Portugiesisch": "aplicar / usar / empregar",
    "Spanisch": "aplicar / usar / emplear",
    "Französisch": "appliquer / utiliser / employer",
    "Italienisch": "applicare / usare / impiegare",
    "Türkisch": "uygulamak / kullanmak",
    "Hindi": "लागू करना / उपयोग करना",
    "Urdu": "لاگو کرنا / استعمال کرنا",
    "Tamil": "விண்ணப்பி"
  },
  {
    "Deutsch": "antworten",
    "Englisch": "answer / respond",
    "Portugiesisch": "responder / responder",
    "Spanisch": "responder / contestar",
    "Französisch": "répondre",
    "Italienisch": "rispondere",
    "Türkisch": "cevap vermek / yanıtlamak",
    "Hindi": "उत्तर देना / जवाब देना",
    "Urdu": "جواب دینا / رد کرنا",
    "Tamil": "பதில்"
  },
  {
    "Deutsch": "arbeiten",
    "Englisch": "work",
    "Portugiesisch": "trabalhar",
    "Spanisch": "trabajar",
    "Französisch": "travailler",
    "Italienisch": "lavorare",
    "Türkisch": "çalışmak",
    "Hindi": "काम करना / मेहनत करना",
    "Urdu": "کام کرنا",
    "Tamil": "பணி செய்"
  },
  {
    "Deutsch": "sich ärgern",
    "Englisch": "get angry / be annoyed",
    "Portugiesisch": "irritar-se / zangar-se",
    "Spanisch": "enojarse / molestarse",
    "Französisch": "se fâcher / être ennuyé",
    "Italienisch": "arrabbiarsi / essere infastidito",
    "Türkisch": "kızmak / sinirlenmek",
    "Hindi": "गुस्सा होना / नाराज़ होना",
    "Urdu": "غصہ ہونا / ناراض ہونا",
    "Tamil": "கோபம் கொள்ள"
  },
  {
    "Deutsch": "atmen",
    "Englisch": "breathe",
    "Portugiesisch": "respirar",
    "Spanisch": "respirar",
    "Französisch": "respirer",
    "Italienisch": "respirare",
    "Türkisch": "nefes almak",
    "Hindi": "साँस लेना",
    "Urdu": "سانس لینا",
    "Tamil": "மூச்சு விடு"
  },
  {
    "Deutsch": "auffordern",
    "Englisch": "request / urge / call on",
    "Portugiesisch": "solicitar / instar",
    "Spanisch": "instar / requerir / exhortar",
    "Französisch": "exiger / inviter",
    "Italienisch": "richiedere / sollecitare",
    "Türkisch": "talep etmek / çağırmak",
    "Hindi": "अनुरोध करना / आग्रह करना",
    "Urdu": "درخواست کرنا / تاکید کرنا",
    "Tamil": "அரசு கேள்"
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

console.log(`Block 1: ${newVerbs.length} verbs`);
console.log(`Found ${existingVerbs.size} existing verbs`);
console.log(`Adding ${filteredVerbs.length} new verbs`);

const allVerbsMap = new Map();

const existingVerbPattern = /\{[\s\S]*?deutsch:\s*'([^']+)'[\s\S]*?\}/g;
while ((match = existingVerbPattern.exec(fileContent)) !== null) {
  const verbBlock = match[0];
  const deutschMatch = verbBlock.match(/deutsch:\s*'([^']+)'/);
  if (deutschMatch && deutschMatch[1] !== 'beispiel1' && deutschMatch[1] !== 'beispiel2') {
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
