const fs = require('fs');

// Remaining verbs from the complete list (next 50)
const verbsPart2 = [
{"Deutsch":"einsteigen","Englisch":"get in / board","Portugiesisch":"embarcar / entrar","Spanisch":"subir / abordar","Französisch":"monter / embarquer","Italienisch":"salire / imbarcarsi","Türkisch":"binmek","Hindi":"चढ़ना / सवार होना","Urdu":"چڑھنا / سوار ہونا","Tamil":"உள்ளே செல்ல"},
{"Deutsch":"eintreten","Englisch":"enter / come in","Portugiesisch":"entrar / ingressar","Spanisch":"entrar / ingresar","Französisch":"entrer","Italienisch":"entrare","Türkisch":"girmek","Hindi":"प्रवेश करना","Urdu":"داخل ہونا","Tamil":"உள் செல்ல"},
{"Deutsch":"einziehen","Englisch":"move in / collect / draw in","Portugiesisch":"mudar-se / cobrar / atrair","Spanisch":"mudarse / cobrar / atraer","Französisch":"emménager / percevoir / tirer","Italienisch":"trasferirsi / riscuotere / tirare dentro","Türkisch":"taşınmak / toplamak / çekmek","Hindi":"स्थानांतरित होना / वसूल करना / खींचना","Urdu":"منتقل ہونا / وصول کرنا / کھینچنا","Tamil":"வசம் / திரட்டு / இழுக்க"},
{"Deutsch":"empfangen","Englisch":"receive / welcome / accept","Portugiesisch":"receber / acolher / aceitar","Spanisch":"recibir / acoger / aceptar","Französisch":"recevoir / accueillir","Italienisch":"ricevere / accogliere","Türkisch":"almak / karşılamak / kabul etmek","Hindi":"प्राप्त करना / स्वागत करना","Urdu":"وصول کرنا / خوش آمدید کہنا / قبول کرنا","Tamil":"பெறு / வரவேற்க"},
{"Deutsch":"empfehlen","Englisch":"recommend","Portugiesisch":"recomendar / sugerir","Spanisch":"recomendar / sugerir","Französisch":"recommander","Italienisch":"raccomandare / suggerire","Türkisch":"tavsiye etmek / önerme","Hindi":"सिफारिश करना / सुझाव देना","Urdu":"تجویز کرنا","Tamil":"பரிந்துரை"},
{"Deutsch":"entgegenkommen","Englisch":"accommodate / come towards / yield","Portugiesisch":"acometer / vir ao encontro","Spanisch":"acomodar / ir al encuentro / ceder","Französisch":"accommoder / venir à la rencontre","Italienisch":"accomodare / venire incontro","Türkisch":"uyum sağlamak / yana gelmek","Hindi":"सहमति देना / मिलना","Urdu":"موافقت کرنا / طرف آنا","Tamil":"ஒப்புதல் / வந்து"},
{"Deutsch":"enthalten","Englisch":"contain / include / comprise","Portugiesisch":"conter / incluir","Spanisch":"contener / incluir","Französisch":"contenir / inclure","Italienisch":"contenere / includere","Türkisch":"içermek / kapsamak","Hindi":"शामिल करना / समाहित करना","Urdu":"شامل کرنا / مشتمل ہونا","Tamil":"உடைய / உள்ளடங்கு"},
{"Deutsch":"entscheiden","Englisch":"decide / choose / determine","Portugiesisch":"decidir / determinar","Spanisch":"decidir / determinar","Französisch":"décider / déterminer","Italienisch":"decidere / determinare","Türkisch":"karar vermek / belirlemek","Hindi":"निर्णय लेना / तय करना","Urdu":"فیصلہ کرنا / متعین کرنا","Tamil":"தீர்மானிக்க"},
{"Deutsch":"sich entschließen","Englisch":"decide / make up one's mind","Portugiesisch":"decidir-se / resolver","Spanisch":"decidirse / resolverse","Französisch":"se décider / se résoudre","Italienisch":"decidersi / risolversi","Türkisch":"karar vermek / kendini kararlılığa getirmek","Hindi":"निश्चय करना / फैसला करना","Urdu":"فیصلہ کرنا / ٹھہرنا","Tamil":"தீர்மானி"},
{"Deutsch":"sich ereignen","Englisch":"occur / happen","Portugiesisch":"ocorrer / suceder","Spanisch":"ocurrir / suceder","Französisch":"se produire / arriver","Italienisch":"avvenire / succedere","Türkisch":"meydana gelmek / olmak","Hindi":"घटना / होना","Urdu":"پیش آنا / واقع ہونا","Tamil":"நிகழ"},
{"Deutsch":"erfahren","Englisch":"learn / experience / find out","Portugiesisch":"experimentar / receber / descobrir","Spanisch":"experimentar / saber / averiguar","Französisch":"expérimenter / apprendre / découvrir","Italienisch":"sperimentare / apprendere / scoprire","Türkisch":"deneyimlemek / öğrenmek / anlamak","Hindi":"अनुभव करना / जानना / सीखना","Urdu":"تجربہ کرنا / جاننا / پتہ چلنا","Tamil":"அனுபவிக்க / அறிய"},
{"Deutsch":"erhalten","Englisch":"receive / obtain / retain","Portugiesisch":"receber / obter / manter","Spanisch":"recibir / obtener / mantener","Französisch":"recevoir / obtenir / tenir","Italienisch":"ricevere / ottenere / mantenere","Türkisch":"almak / elde etmek / korumak","Hindi":"प्राप्त करना / हासिल करना / बनाए रखना","Urdu":"وصول کرنا / حاصل کرنا / برقرار رکھنا","Tamil":"பெறு / பெற / வைத்திரு"},
{"Deutsch":"erkennen","Englisch":"recognize / realize / identify","Portugiesisch":"reconhecer / identificar","Spanisch":"reconocer / identificar","Französisch":"reconnaître / identifier","Italienisch":"riconoscere / identificare","Türkisch":"tanımak / fark etmek","Hindi":"पहचानना / महसूस करना","Urdu":"پہچاننا / احساس کرنا","Tamil":"அறிய"},
{"Deutsch":"erschrecken","Englisch":"frighten / be startled / scare","Portugiesisch":"assustar / assustar-se","Spanisch":"asustar / asustarse","Französisch":"effrayer / s'effrayer","Italienisch":"spaventare / spaventarsi","Türkisch":"korkutmak / ürkütmek","Hindi":"डराना / डर जाना","Urdu":"ڈرنا / خوف کرنا","Tamil":"பயப்படுத்த"},
{"Deutsch":"essen","Englisch":"eat","Portugiesisch":"comer","Spanisch":"comer","Französisch":"manger","Italienisch":"mangiare","Türkisch":"yemek","Hindi":"खाना","Urdu":"کھانا","Tamil":"சாப்பிட"},
{"Deutsch":"fahren","Englisch":"drive / travel / ride","Portugiesisch":"dirigir / viajar / andar","Spanisch":"conducir / viajar / ir","Französisch":"conduire / voyager / aller","Italienisch":"guidare / viaggiare / andare","Türkisch":"sürmek / seyahat etmek / gitmek","Hindi":"चलाना / जाना / यात्रा करना","Urdu":"چلانا / جانا / سفر کرنا","Tamil":"ஓடு / செல்ல"},
{"Deutsch":"fallen","Englisch":"fall","Portugiesisch":"cair","Spanisch":"caer","Französisch":"tomber","Italienisch":"cadere","Türkisch":"düşmek","Hindi":"गिरना","Urdu":"گرنا","Tamil":"விழு"},
{"Deutsch":"fangen","Englisch":"catch / capture","Portugiesisch":"capturar / apanhar","Spanisch":"capturar / atrapar","Französisch":"attraper / capturer","Italienisch":"catturare / prendere","Türkisch":"yakalamak / tutmak","Hindi":"पकड़ना / लेना","Urdu":"پکڑنا / لانا","Tamil":"பிடி"},
{"Deutsch":"fassen","Englisch":"grasp / seize / catch","Portugiesisch":"agarrar / segurar","Spanisch":"agarrar / asir","Französisch":"saisir / attraper","Italienisch":"afferrare / prendere","Türkisch":"yakalamak / kavramak","Hindi":"पकड़ना / ग्रहण करना","Urdu":"پکڑنا / سمجھنا","Tamil":"பிடி"},
{"Deutsch":"finden","Englisch":"find","Portugiesisch":"encontrar / achar","Spanisch":"encontrar / hallar","Französisch":"trouver","Italienisch":"trovare","Türkisch":"bulmak","Hindi":"पाना / मिलना","Urdu":"پانا / تلاش کرنا","Tamil":"-find"},
{"Deutsch":"fliegen","Englisch":"fly","Portugiesisch":"voar","Spanisch":"volar","Französisch":"voler","Italienisch":"volare","Türkisch":"uçmak","Hindi":"उड़ना","Urdu":"اڑنا","Tamil":"பற"},
{"Deutsch":"fliehen","Englisch":"flee / escape","Portugiesisch":"fugir / escapar","Spanisch":"huir / escapar","Französisch":"fuir / échapper","Italienisch":"fuggire / scappare","Türkisch":"kaçmak / kaçırmak","Hindi":"भागना / बच निकलना","Urdu":"فرار ہونا / بچنا","Tamil":"தப்ப"},
{"Deutsch":"fließen","Englisch":"flow","Portugiesisch":"fluir / correr","Spanisch":"fluir / correr","Französisch":"couler / s'écouler","Italienisch":"fluire","Türkisch":"akmak","Hindi":"बहना","Urdu":"بہنا","Tamil":"ஓடு"},
{"Deutsch":"geben","Englisch":"give","Portugiesisch":"dar","Spanisch":"dar","Französisch":"donner","Italienisch":"dare","Türkisch":"vermek","Hindi":"देना","Urdu":"دینا","Tamil":"இருக்கு"},
{"Deutsch":"gefallen","Englisch":"please / like","Portugiesisch":"agradar / gustar","Spanisch":"gustar / agradar","Französisch":"plaire / aimer","Italienisch":"piacere / piacere","Türkisch":"hoşlanmak","Hindi":"पसंद आना","Urdu":"پسند کرنا","Tamil":"மனம் மகிழ்"},
{"Deutsch":"gehen","Englisch":"go / walk","Portugiesisch":"ir / caminhar","Spanisch":"ir / caminar","Französisch":"aller / marcher","Italienisch":"andare / camminare","Türkisch":"gitmek / yürümek","Hindi":"जाना / चलना","Urdu":"جانا / چلنا","Tamil":"செல்"},
{"Deutsch":"gehören","Englisch":"belong / pertain","Portugiesisch":"pertencer / corresponder","Spanisch":"pertenecer / corresponder","Französisch":"appartenir / correspondre","Italienisch":"appartenere / corrispondere","Türkisch":"ait olmak / uygun olmak","Hindi":"संबंधित होना / होना","Urdu":"مربوط ہونا / ہونا","Tamil":"சார்"},
{"Deutsch":"gelingen","Englisch":"succeed / manage / work out","Portugiesisch":"conseguir / obter êxito","Spanisch":"lograr / tener éxito","Französisch":"réussir / réussir","Italienisch":"riuscire / avere successo","Türkisch":"başarmak / başarılı olmak","Hindi":"सफल होना / काम करना","Urdu":"کامیاب ہونا / کرنا","Tamil":"வெற்றி"},
{"Deutsch":"gelten","Englisch":"apply / be valid / count","Portugiesisch":"valer / aplicar-se","Spanisch":"valer / aplicar / contar","Französisch":"valoir / s'appliquer","Italienisch":"valere / applicarsi","Türkisch":"geçerli olmak / uygulanmak","Hindi":"लागू होना / माने जाना","Urdu":"لاگو ہونا / شمار ہونا","Tamil":"சட்ட"},
{"Deutsch":"genießen","Englisch":"enjoy / savour","Portugiesisch":"desfrutar / saborear","Spanisch":"disfrutar / saborear","Französisch":"profiter / savourer","Italienisch":"godere / assaporare","Türkisch":"zevk almak / tadını çıkarmak","Hindi":"आनंद लेना / चखना","Urdu":"لطف اٹھانا / چکھنا","Tamil":"இன்பு"},
{"Deutsch":"geschehen","Englisch":"happen / occur","Portugiesisch":"acontecer / suceder","Spanisch":"suceder / ocurrir","Französisch":"se produire / arriver","Italienisch":"avvenire / succedere","Türkisch":"gerçekleşmek / olmak","Hindi":"घटना / होना","Urdu":"پیش آنا / ہونا","Tamil":"நிகழ"},
{"Deutsch":"gewinnen","Englisch":"gain / win","Portugiesisch":"ganhar / obter","Spanisch":"ganar / obtener","Französisch":"gagner / obtenir","Italienisch":"vincere / guadagnare","Türkisch":"kazanmak / elde etmek","Hindi":"जीतना / प्राप्त करना","Urdu":"جیتنا / حاصل کرنا","Tamil":"வெற்றி"},
{"Deutsch":"halten","Englisch":"hold / stop / keep","Portugiesisch":"segurar / parar / manter","Spanisch":"mantener / detener / sostener","Französisch":"tenir / garder / arrêter","Italienisch":"tenere / mantenere / fermare","Türkisch":"tutmak / durdurmak / saklamak","Hindi":"पकड़ना / रोकना / रखना","Urdu":"پکڑنا / روکنا / رکھنا","Tamil":"பிடி / நிறுத்த / வைத்திரு"},
{"Deutsch":"hängen","Englisch":"hang / be hung","Portugiesisch":"pendurar / estar pendurado","Spanisch":"colgar / estar colgado","Französisch":"pendre / être suspendu","Italienisch":"appendere / essere appeso","Türkisch":"asmak / asılı olmak","Hindi":"टकना / लटकना","Urdu":"لٹکانا / لٹکنا","Tamil":"தங்க"},
{"Deutsch":"kaputtgehen","Englisch":"break down / get broken / malfunction","Portugiesisch":"estragar / quebrar-se / falhar","Spanisch":"averiar / romperse / fallar","Französisch":"se casser / tomber en panne","Italienisch":"rompersi / guastarsi","Türkisch":"bozulmak / kırılmak / arızalanmak","Hindi":"टूट जाना / खराब होना","Urdu":"خراب ہونا","Tamil":"முட்டி"},
{"Deutsch":"kennen","Englisch":"know / be familiar with","Portugiesisch":"conhecer / saber","Spanisch":"conocer / saber","Französisch":"connaître / savoir","Italienisch":"conoscere / sapere","Türkisch":"tanımak / bilmek","Hindi":"जानना / परिचित होना","Urdu":"جاننا / واقف ہونا","Tamil":"அறிந்து கொள்"},
{"Deutsch":"kommen","Englisch":"come / arrive","Portugiesisch":"vir / chegar","Spanisch":"venir / llegar","Französisch":"venir / arriver","Italienisch":"venire / arrivare","Türkisch":"gelmek / varmak","Hindi":"आना / पहुंचना","Urdu":"آنا / پہنچنا","Tamil":"வா"},
{"Deutsch":"können","Englisch":"can / be able to","Portugiesisch":"poder / ser capaz","Spanisch":"poder / ser capaz","Französisch":"pouvoir / être capable","Italienisch":"potere / essere in grado","Türkisch":"ebilmek / yapabilmek","Hindi":"सकना / करने में सक्षम होना","Urdu":"سکنا / کرنے کے قابل ہونا","Tamil":"சாத்திய"},
{"Deutsch":"kriegen","Englisch":"get / receive / catch","Portugiesisch":"receber / conseguir","Spanisch":"recibir / conseguir","Französisch":"obtenir / recevoir","Italienisch":"ottenere / ricevere","Türkisch":"almak / edinmek","Hindi":"पाना / प्राप्त करना","Urdu":"پانا / حاصل کرنا","Tamil":"பெறு"},
{"Deutsch":"lassen","Englisch":"let / allow / leave","Portugiesisch":"deixar / permitir / deixar","Spanisch":"dejar / permitir / dejar","Französisch":"laisser / permettre / quitter","Italienisch":"lasciare / permettere / lasciare","Türkisch":"bırakmak / izin vermek / bırakmak","Hindi":"छोड़ना / अनुमति देना / छोड़ देना","Urdu":"چھوڑنا / اجازت دینا / چھوڑ دینا","Tamil":"விட்டு"},
{"Deutsch":"laufen","Englisch":"run / walk / run","Portugiesisch":"correr / andar","Spanisch":"correr / caminar","Französisch":"courir / marcher","Italienisch":"correre / camminare","Türkisch":"koşmak / yürümek","Hindi":"दौड़ना / चलना","Urdu":"دوڑنا / چلنا","Tamil":"ஓடு / நடை"},
{"Deutsch":"leidtun","Englisch":"be sorry / regret","Portugiesisch":"lamentar / sentir","Spanisch":"lamentar / sentir","Französisch":"être désolé / regretter","Italienisch":"dispiacersi / rimpiangere","Türkisch":"üzülmek / pişman olmak","Hindi":"माफ करना / पछताना","Urdu":"افسوس کرنا","Tamil":"மன்னி"},
{"Deutsch":"leihen","Englisch":"lend / borrow","Portugiesisch":"emprestar / pegar emprestado","Spanisch":"prestar / tomar prestado","Französisch":"prêter / emprunter","Italienisch":"prestare / prendere in prestito","Türkisch":"ödünç vermek / ödünç almak","Hindi":"उधार देना / उधार लेना","Urdu":"قرض دینا / قرض لینا","Tamil":"கடன்"},
{"Deutsch":"lesen","Englisch":"read","Portugiesisch":"ler","Spanisch":"leer","Französisch":"lire","Italienisch":"leggere","Türkisch":"okumak","Hindi":"पढ़ना","Urdu":"پڑھنا","Tamil":"படிக்க"},
{"Deutsch":"mögen","Englisch":"like / want","Portugiesisch":"gostar / querer","Spanisch":"gustar / querer","Französisch":"aimer / vouloir","Italienisch":"piacere / volere","Türkisch":"sevmek / istemek","Hindi":"पसंद करना / चाहना","Urdu":"پسند کرنا / چاہنا","Tamil":"விரும்பு"},
{"Deutsch":"möchten","Englisch":"would like / want","Portugiesisch":"gostaria / desejar","Spanisch":"quisiera / querer","Französisch":"aimer / vouloir","Italienisch":"vorrei / desiderare","Türkisch":"istemek isterim","Hindi":"चाहिए / चाहना","Urdu":"چاہنا چاہوں گا","Tamil":"விரும்பவேண்டும்"},
{"Deutsch":"müssen","Englisch":"must / have to","Portugiesisch":"dever / ter que","Spanisch":"deber / tener que","Französisch":"devoir / falloir","Italienisch":"dovere / dover","Türkisch":"zorunda olmak / gerek","Hindi":"करना ही होगा / होना चाहिए","Urdu":"کرنا ہوگا / ضروری ہے","Tamil":"வேண்டும்"},
{"Deutsch":"nachdenken","Englisch":"reflect / think over / ponder","Portugiesisch":"refletir / pensar sobre / ponderar","Spanisch":"reflexionar / pensar sobre / ponderar","Französisch":"réfléchir / penser à / méditer","Italienisch":"riflettere / pensare su / ponderare","Türkisch":"düşünmek / üzerinde düşünmek","Hindi":"सोचना / विचार करना","Urdu":"سوچنا / غور کرنا","Tamil":"மெய்யாய்"},
{"Deutsch":"nachgeben","Englisch":"give in / yield / concede","Portugiesisch":"ceder / desistir / conceder","Spanisch":"ceder / desistir / conceder","Französisch":"céder / capituler / concéder","Italienisch":"cedere / cedere / concedere","Türkisch":"boyun eğmek / kabullenmek","Hindi":"समर्पण करना / झुक जाना","Urdu":"سر تسلیم خم کرنا / قبول کرنا","Tamil":"ஒப்புக்கொள்"},
{"Deutsch":"nachgehen","Englisch":"follow / pursue / go after","Portugiesisch":"seguir / perseguir / ir atrás","Spanisch":"seguir / perseguir / ir tras","Französisch":"suivre / poursuivre / aller après","Italienisch":"seguire / perseguire / andare dietro","Türkisch":"izlemek / peşinden gitmek","Hindi":"अनुसरण करना / पीछा करना","Urdu":"پیچھا کرنا / جانا","Tamil":"பின்தொடர்"},
{"Deutsch":"nachschauen","Englisch":"check / look up / verify","Portugiesisch":"verificar / olhar / consultar","Spanisch":"revisar / mirar / consultar","Französisch":"vérifier / regarder / consulter","Italienisch":"controllare / guardare / consultare","Türkisch":"kontrol etmek / bakmak / doğrulamak","Hindi":"जांचना / देखना / सत्यापित करना","Urdu":"چیک کرنا / دیکھنا / تصدیق کرنا","Tamil":"பரிசோதனை"}
];

console.log(`Part 2: Processing ${verbsPart2.length} verbs...`);

const filePath = '/tmp/cc-agent/57835837/project/src/data/b1/irregularverbs.ts';
let content = fs.readFileSync(filePath, 'utf8');

const existingMatch = content.match(/export const irregularVerbs = \[([\s\S]*?)\];/);
if (!existingMatch) {
  console.error('Could not parse');
  process.exit(1);
}

const existingVerbs = [];
const verbRegex = /deutsch:\s*'([^'\\]*(?:\\.[^'\\]*)*)'/g;
let match;
while ((match = verbRegex.exec(existingMatch[1])) !== null) {
  existingVerbs.push(match[1].replace(/\\'/g, "'"));
}

console.log(`Found ${existingVerbs.length} existing verbs`);

const uniqueNew = verbsPart2.filter(v => !existingVerbs.includes(v.Deutsch));
console.log(`Adding ${uniqueNew.length} new verbs`);

const formatted = uniqueNew.map(v => ({
  deutsch: v.Deutsch,
  englisch: v.Englisch,
  portugiesisch: v.Portugiesisch,
  spanisch: v.Spanisch,
  franzoesisch: v.Französisch || v.Französich,
  italienisch: v.Italienisch,
  tuerkisch: v.Türkisch,
  hindi: v.Hindi,
  urdu: v.Urdu,
  tamil: v.Tamil
}));

const allVerbs = [...existingVerbs.map(de => {
  const escDe = de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "\\\\'");
  const regex = new RegExp(`\\{[^}]*deutsch:\\s*'${escDe}'[^}]*\\}`, 's');
  const m = content.match(regex);
  if (m) {
    const obj = m[0];
    const extract = (key) => {
      const r = new RegExp(`${key}:\\s*'([^'\\\\]*(?:\\\\.[^'\\\\]*)*)'`);
      const mm = obj.match(r);
      return mm ? mm[1] : '';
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
}).filter(Boolean), ...formatted];

allVerbs.sort((a, b) => a.deutsch.localeCompare(b.deutsch, 'de'));

const esc = (str) => str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const verbsStr = allVerbs.map(v =>
  `  {\n    deutsch: '${esc(v.deutsch)}',\n    englisch: '${esc(v.englisch)}',\n    portugiesisch: '${esc(v.portugiesisch)}',\n    spanisch: '${esc(v.spanisch)}',\n    franzoesisch: '${esc(v.franzoesisch)}',\n    italienisch: '${esc(v.italienisch)}',\n    tuerkisch: '${esc(v.tuerkisch)}',\n    hindi: '${v.hindi}',\n    urdu: '${v.urdu}',\n    tamil: '${v.tamil}'\n  }`
).join(',\n');

const fileContent = `import { commonLanguages as languages } from '../commonLanguages';

export const irregularVerbs = [
${verbsStr}
];
`;

fs.writeFileSync(filePath, fileContent, 'utf8');
console.log(`Successfully wrote ${allVerbs.length} total verbs`);
