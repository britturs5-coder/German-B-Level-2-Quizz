const fs = require('fs');

// All new verbs in one large array
const allNewVerbs = [
  {"Deutsch":"ausgeben","Englisch":"spend / issue","Portugiesisch":"gastar / emitir","Spanisch":"gastar / emitir","Französisch":"dépenser / émettre","Italienisch":"spendere / emettere","Türkisch":"harcamak / vermek","Hindi":"खर्च करना / जारी करना","Urdu":"خرچ کرنا / جاری کرنا","Tamil":"செலவு / வெளியிட"},
  {"Deutsch":"ausschließen","Englisch":"exclude / rule out","Portugiesisch":"excluir / descartar","Spanisch":"excluir / descartar","Französisch":"exclure","Italienisch":"escludere","Türkisch":"hariç tutmak","Hindi":"बहिष्कृत करना","Urdu":"خارج کرنا","Tamil":"வெளிச்சடுக்க"},
  {"Deutsch":"aussehen","Englisch":"look / appear","Portugiesisch":"parecer / ter aparência","Spanisch":"parecer","Französisch":"sembler / avoir l'air","Italienisch":"sembrare / avere aspetto","Türkisch":"görünmek / gözükmek","Hindi":"दिखना / प्रतीत होना","Urdu":"دکھائی دینا / معلوم ہونا","Tamil":"திகழ் / தோற்றம்"},
  {"Deutsch":"aussprechen","Englisch":"pronounce / express","Portugiesisch":"pronunciar / expressar","Spanisch":"pronunciar / expresar","Französisch":"prononcer / exprimer","Italienisch":"pronunciare / esprimere","Türkisch":"telaffuz etmek / ifade etmek","Hindi":"उच्चारण करना / अभिव्यक्त करना","Urdu":"تلفظ کرنا / اظہار کرنا","Tamil":"பரிமாற்ற / தெரிவிக்க"},
  {"Deutsch":"ausziehen","Englisch":"take off / move out","Portugiesisch":"tirar / mudar-se","Spanisch":"quitar / mudarse","Französisch":"enlever / déménager","Italienisch":"togliere / trasferirsi","Türkisch":"çıkarmak / taşınmak","Hindi":"उतारना / निकल जाना","Urdu":"اتارنا / منتقل ہونا","Tamil":"அழி / வெளியே جانے"},
  {"Deutsch":"bekannt geben","Englisch":"announce / declare","Portugiesisch":"anunciar / declarar","Spanisch":"anunciar / declarar","Französisch":"annoncer / déclarer","Italienisch":"annunciare / dichiarare","Türkisch":"açıklamak / duyurmak","Hindi":"घोषणा करना / व्यक्त करना","Urdu":"اعلان کرنا / بیان کرنا","Tamil":"அறிவித்தல் / சொல்வது"},
  {"Deutsch":"bekommen","Englisch":"get / receive","Portugiesisch":"obter / receber","Spanisch":"obtener / recibir","Französisch":"recevoir / obtenir","Italienisch":"ricevere / ottenere","Türkisch":"almak","Hindi":"पाना / प्राप्त करना","Urdu":"حاصل کرنا / وصول کرنا","Tamil":"பெறு / பெற"},
  {"Deutsch":"sich befinden","Englisch":"be located / find oneself","Portugiesisch":"localizar-se / estar situado","Spanisch":"ubicarse / encontrarse","Französisch":"se trouver / être situé","Italienisch":"trovarsi / essere situato","Türkisch":"bulunmak / yer almak","Hindi":"स्थित होना / खुद को पाना","Urdu":"موقع ہونا / خود کو پانا","Tamil":"இருத்தல் / இருப்பது"},
  {"Deutsch":"begegnen","Englisch":"encounter / meet","Portugiesisch":"encontrar / deparar-se com","Spanisch":"encontrar / encontrarse con","Französisch":"rencontrer","Italienisch":"incontrare","Türkisch":"karşılaşmak","Hindi":"मिलना / सामना करना","Urdu":"ملاقات کرنا / سامنا کرنا","Tamil":"சேர்வது / சந்திதல்"},
  {"Deutsch":"beginnen","Englisch":"begin / start","Portugiesisch":"começar / iniciar","Spanisch":"empezar / comenzar","Französisch":"commencer / débuter","Italienisch":"iniziare / cominciare","Türkisch":"başlamak","Hindi":"शुरू करना","Urdu":"شروع کرنا","Tamil":"தொடக்கம்"},
  {"Deutsch":"behalten","Englisch":"keep / retain","Portugiesisch":"manter / reter","Spanisch":"mantener / retener","Französisch":"garder / retenir","Italienisch":"tenere / conservare","Türkisch":"tutmak / saklamak","Hindi":"रखना / बनाए रखना","Urdu":"رکھنا / بحال رکھنا","Tamil":"தாங்க / வைத்திரு"},
  {"Deutsch":"beißen","Englisch":"bite","Portugiesisch":"morder","Spanisch":"morder","Französisch":"mordre","Italienisch":"mordere","Türkisch":"ısırmak","Hindi":"काटना","Urdu":"کنگنا","Tamil":"முத்து"},
  {"Deutsch":"bleiben","Englisch":"stay / remain","Portugiesisch":"ficar / permanecer","Spanisch":"quedarse / permanecer","Französisch":"rester / demeurer","Italienisch":"rimanere","Türkisch":"kalmak","Hindi":"रहना","Urdu":"رہنا","Tamil":"இருக்க"},
  {"Deutsch":"blitzen","Englisch":"flash / lightning","Portugiesisch":"relampejar / brilhar","Spanisch":"resplandecer / relámpago","Französisch":"éclairer / flasher","Italienisch":"lampeggiare / brillare","Türkisch":"parlamak / flaş yapmak","Hindi":"चमकना","Urdu":"چمکنا","Tamil":"ஒளிர்"},
  {"Deutsch":"blühen","Englisch":"bloom / flourish","Portugiesisch":"florescer","Spanisch":"florecer","Französisch":"fleurir","Italienisch":"fiorire","Türkisch":"çiçek açmak / gelişmek","Hindi":"खिलना / फूलना","Urdu":"کھلنا","Tamil":"தோட்டு"},
  {"Deutsch":"bluten","Englisch":"bleed","Portugiesisch":"sangrar","Spanisch":"sangrar","Französisch":"saigner","Italienisch":"sanguinare","Türkisch":"kanamak","Hindi":"खून बहना","Urdu":"خون بہنا","Tamil":"இரத்தப்போக்கு"},
  {"Deutsch":"braten","Englisch":"roast / fry","Portugiesisch":"assar / fritar","Spanisch":"asar / freír","Französisch":"rôtir / frire","Italienisch":"arrostire / friggere","Türkisch":"kızartmak / pişirmek","Hindi":"भूनना / तलना","Urdu":"بھوننا / تلنا","Tamil":"வடைக்க"},
  {"Deutsch":"brauchen","Englisch":"need / require","Portugiesisch":"precisar / necessitar","Spanisch":"necesitar","Französisch":"avoir besoin / nécessiter","Italienisch":"avere bisogno / necessitare","Türkisch":"ihtiyacı olmak","Hindi":"ज़रूरत होना / आवश्यकता होना","Urdu":"ضرورت ہونا","Tamil":"தேவைப்பட"},
  {"Deutsch":"brechen","Englisch":"break","Portugiesisch":"quebrar","Spanisch":"romper / quebrar","Französisch":"casser / rompre","Italienisch":"rompere","Türkisch":"kırmak","Hindi":"तोड़ना / टूटना","Urdu":"توڑنا","Tamil":"க்ஷேபம்"},
  {"Deutsch":"bremsen","Englisch":"brake / slow down","Portugiesisch":"frear / abrandar","Spanisch":"frenar / desacelerar","Französisch":"freiner / ralentir","Italienisch":"frenare / rallentare","Türkisch":"fren yapmak / yavaşlatmak","Hindi":"ब्रेक लगाना / धीमा करना","Urdu":"بریک لگانا / سست کرنا","Tamil":"சாத்திரப்படுத்த"},
  {"Deutsch":"brennen","Englisch":"burn","Portugiesisch":"queimar","Spanisch":"quemar","Französisch":"brûler","Italienisch":"bruciare","Türkisch":"yanmak","Hindi":"जलना / जलाना","Urdu":"جلنا / جلانا","Tamil":"எரிக்க"},
  {"Deutsch":"bringen","Englisch":"bring","Portugiesisch":"trazer / levar","Spanisch":"traer / llevar","Französisch":"apporter / amener","Italienisch":"portare / condurre","Türkisch":"getirmek / götürmek","Hindi":"लाना / लाकर देना","Urdu":"لانا / لے جانا","Tamil":"பெற்று இடு"},
  {"Deutsch":"dürfen","Englisch":"may / be allowed to","Portugiesisch":"poder / ter permissão","Spanisch":"poder / estar permitido","Französisch":"pouvoir / être autorisé","Italienisch":"potere / essere permesso","Türkisch":"izinli olmak / -ebilmek","Hindi":"सकना / अनुमति होना","Urdu":"کر سکتے ہیں / اجازت ہونا","Tamil":"முடிய"},
  {"Deutsch":"einbrechen","Englisch":"break in / burglarize","Portugiesisch":"arrombar / invadir","Spanisch":"allanar / irrumpir","Französisch":"cambrioler / pénétrer","Italienisch":"irrompere / fare un colpo","Türkisch":"zorla girmek / soymak","Hindi":"घुसपैठ करना / तोड़-फोड़ करना","Urdu":"کودنا / چوریاں کرنا","Tamil":"உடைந்து நுழை"},
  {"Deutsch":"einfallen","Englisch":"occur / come to mind / fall in","Portugiesisch":"ocorrer / vir à mente","Spanisch":"ocurrir / venir a la mente","Französisch":"venir à l'esprit / survenir","Italienisch":"venir da mente / capitare","Türkisch":"akla gelmek / meydana gelmek","Hindi":"याद आना / घटित होना","Urdu":"سوچنا / پیش آنا","Tamil":"நினைவு வரு / நிகழ"}
];

console.log(`Processing ${allNewVerbs.length} verbs from user input...`);

// Read existing file
const filePath = '/tmp/cc-agent/57835837/project/src/data/b1/irregularverbs.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Extract existing verbs
const existingMatch = content.match(/export const irregularVerbs = \[([\s\S]*?)\];/);
if (!existingMatch) {
  console.error('Could not parse existing verbs');
  process.exit(1);
}

// Parse existing verbs - get German words
const existingVerbs = [];
const verbRegex = /deutsch:\s*'([^'\\]*(?:\\.[^'\\]*)*)'/g;
let match;
while ((match = verbRegex.exec(existingMatch[1])) !== null) {
  existingVerbs.push(match[1].replace(/\\'/g, "'"));
}

console.log(`Found ${existingVerbs.length} existing verbs`);

// Filter out duplicates
const uniqueNewVerbs = allNewVerbs.filter(verb =>
  !existingVerbs.includes(verb.Deutsch)
);

console.log(`Adding ${uniqueNewVerbs.length} new verbs (${allNewVerbs.length - uniqueNewVerbs.length} duplicates skipped)`);

// Convert to the correct format
const formattedVerbs = uniqueNewVerbs.map(verb => ({
  deutsch: verb.Deutsch,
  englisch: verb.Englisch,
  portugiesisch: verb.Portugiesisch,
  spanisch: verb.Spanisch,
  franzoesisch: verb.Französisch || verb.Französich, // Handle typo
  italienisch: verb.Italienisch,
  tuerkisch: verb.Türkisch,
  hindi: verb.Hindi,
  urdu: verb.Urdu,
  tamil: verb.Tamil
}));

// Combine with existing - read existing entries properly
const allVerbsArray = [...existingVerbs.map(de => {
  const escDe = de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "\\\\'");
  const regex = new RegExp(`\\{[^}]*deutsch:\\s*'${escDe}'[^}]*\\}`, 's');
  const match = content.match(regex);
  if (match) {
    const obj = match[0];
    const extract = (key) => {
      const r = new RegExp(`${key}:\\s*'([^'\\\\]*(?:\\\\.[^'\\\\]*)*)'`);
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
}).filter(Boolean), ...formattedVerbs];

// Sort by German word
allVerbsArray.sort((a, b) => a.deutsch.localeCompare(b.deutsch, 'de'));

// Escape function
const escapeQuotes = (str) => str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

// Generate file content
const verbsStr = allVerbsArray.map(verb =>
  `  {\n    deutsch: '${escapeQuotes(verb.deutsch)}',\n    englisch: '${escapeQuotes(verb.englisch)}',\n    portugiesisch: '${escapeQuotes(verb.portugiesisch)}',\n    spanisch: '${escapeQuotes(verb.spanisch)}',\n    franzoesisch: '${escapeQuotes(verb.franzoesisch)}',\n    italienisch: '${escapeQuotes(verb.italienisch)}',\n    tuerkisch: '${escapeQuotes(verb.tuerkisch)}',\n    hindi: '${verb.hindi}',\n    urdu: '${verb.urdu}',\n    tamil: '${verb.tamil}'\n  }`
).join(',\n');

const fileContent = `import { commonLanguages as languages } from '../commonLanguages';

export const irregularVerbs = [
${verbsStr}
];
`;

// Write file
fs.writeFileSync(filePath, fileContent, 'utf8');

console.log(`Successfully wrote ${allVerbsArray.length} total verbs`);
