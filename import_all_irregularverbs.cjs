const fs = require('fs');

// First 50 verbs from the complete list
const verbsPart1 = [
{"Deutsch":"abbiegen","Englisch":"turn off / turn","Portugiesisch":"virar","Spanisch":"girar","Französisch":"tourner","Italienisch":"girare","Türkisch":"sapmak","Hindi":"मोड़ लेना","Urdu":"مڑنا","Tamil":"வளைவு"},
{"Deutsch":"abfahren","Englisch":"depart / set off","Portugiesisch":"partir / sair","Spanisch":"partir / salir","Französisch":"partir / s'en aller","Italienisch":"partire","Türkisch":"ayrılmak / hareket etmek","Hindi":"रवाना होना","Urdu":"روانہ ہونا","Tamil":"புறப்படுதல்"},
{"Deutsch":"abgeben","Englisch":"give / hand in / submit","Portugiesisch":"entregar / ceder","Spanisch":"entregar / ceder","Französisch":"donner / remettre","Italienisch":"consegnare / dare","Türkisch":"vermek / teslim etmek","Hindi":"सौंपना / देना","Urdu":"سپرد کرنا / دینا","Tamil":"கொடு / சமர்ப்பி"},
{"Deutsch":"abhängen","Englisch":"depend / hang off","Portugiesisch":"depender","Spanisch":"depender","Französisch":"dépendre","Italienisch":"dipendere","Türkisch":"bağlı olmak","Hindi":"निर्भर करना","Urdu":"مُعتمد ہونا","Tamil":"வலிமை அடைய"},
{"Deutsch":"abheben","Englisch":"lift off / withdraw","Portugiesisch":"levantar / levantar voo","Spanisch":"levantar / despegar","Französisch":"décoller / retirer","Italienisch":"sollevare / decollare","Türkisch":"çekmek / havalanmak","Hindi":"उठाना / उड़ान भरना","Urdu":"اٹھانا / پرواز کرنا","Tamil":"எழுச்சி / உயர்த்த"},
{"Deutsch":"abschreiben","Englisch":"copy / write off","Portugiesisch":"copiar / depreciar","Spanisch":"copiar / amortizar","Französisch":"copier / amortir","Italienisch":"copiare / ammortizzare","Türkisch":"kopyalamak / kaybetmek","Hindi":"नकल करना / लिख कर मिटाना","Urdu":"نقل کرنا / مٹا دینا","Tamil":"நகலெடு / அழிக்க"},
{"Deutsch":"ablehnen","Englisch":"refuse / reject","Portugiesisch":"recusar / rejeitar","Spanisch":"rechazar / negar","Französisch":"refuser","Italienisch":"rifiutare","Türkisch":"reddetmek / geri çevirmek","Hindi":"इंकार करना / अस्वीकार करना","Urdu":"انکار کرنا / مسترد کرنا","Tamil":"நிராகரிக்க"},
{"Deutsch":"abmachen","Englisch":"arrange / agree on / settle","Portugiesisch":"acertar / combinar","Spanisch":"arreglar / acordar","Französisch":"arranger / convenir","Italienisch":"accordare / sistemare","Türkisch":"ayarlamak / kararlaştırmak","Hindi":"तय करना / समझौता करना","Urdu":"طے کرنا / معاہدہ کرنا","Tamil":"ஒப்புக்கொள்ள"},
{"Deutsch":"abnehmen","Englisch":"decrease / take off / lose weight","Portugiesisch":"diminuir / tirar / emagrecer","Spanisch":"disminuir / quitar / adelgazar","Französisch":"diminuer / enlever / maigrir","Italienisch":"diminuire / togliere / dimagrire","Türkisch":"azalmak / çıkarmak / zayıflamak","Hindi":"घटाना / उतारना / वज़न कम करना","Urdu":"کم کرنا / اتارنا / وزن کم کرنا","Tamil":"குறை / எடுத்துச் சேமி / எடை குறை"},
{"Deutsch":"anbieten","Englisch":"offer / propose","Portugiesisch":"oferecer / propor","Spanisch":"ofrecer / proponer","Französisch":"offrir / proposer","Italienisch":"offrire / proporre","Türkisch":"sunmak / teklif etmek","Hindi":"प्रस्ताव करना / देना","Urdu":"پیشکش کرنا / تجویز کرنا","Tamil":"ஏற்பாடு / சுட்டிக்காட்டு"},
{"Deutsch":"anhaben","Englisch":"wear / have on","Portugiesisch":"vestir / usar","Spanisch":"llevar puesto / usar","Französisch":"porter / avoir sur soi","Italienisch":"indossare / avere addosso","Türkisch":"giymek / üzerinde olmak","Hindi":"पहनना / ऊपर होना","Urdu":"پہننا / اوپر ہونا","Tamil":"தாங்கி இருப்பது"},
{"Deutsch":"ankommen","Englisch":"arrive","Portugiesisch":"chegar","Spanisch":"llegar","Französisch":"arriver","Italienisch":"arrivare","Türkisch":"varmak","Hindi":"पहुचना","Urdu":"پہنچنا","Tamil":"வருதல்"},
{"Deutsch":"annehmen","Englisch":"accept / assume","Portugiesisch":"aceitar / assumir","Spanisch":"aceptar / asumir","Französisch":"accepter / supposer","Italienisch":"accettare / assumere","Türkisch":"kabul etmek / varsaymak","Hindi":"स्वीकार करना / अनुमान लगाना","Urdu":"قبول کرنا / مفروضہ کرنا","Tamil":"ஏற்க"},
{"Deutsch":"anrufen","Englisch":"call / phone","Portugiesisch":"ligar / telefonar","Spanisch":"llamar / telefonear","Französisch":"appeler / téléphoner","Italienisch":"chiamare / telefonare","Türkisch":"aramak / telefon etmek","Hindi":"बुलाना / फोन करना","Urdu":"بلانا / فون کرنا","Tamil":"அழை"},
{"Deutsch":"ansehen","Englisch":"look at / watch / regard","Portugiesisch":"ver / olhar / apreciar","Spanisch":"ver / mirar / contemplar","Französisch":"regarder / voir","Italienisch":"guardare / vedere","Türkisch":"bakmak / izlemek","Hindi":"देखना / निहारना","Urdu":"دیکھنا / نظارہ کرنا","Tamil":"பார்க்க"},
{"Deutsch":"ansprechen","Englisch":"address / speak to / approach","Portugiesisch":"dirigir-se / falar com / abordar","Spanisch":"dirigirse / hablar con / abordar","Französisch":"s'adresser à / parler / aborder","Italienisch":"rivolgersi / parlare a / avvicinarsi","Türkisch":"hitap etmek / konuşmak","Hindi":"संबोधित करना / बात करना","Urdu":"خطاب کرنا / بات کرنا","Tamil":"முகமிடு"},
{"Deutsch":"anziehen","Englisch":"put on / dress / attract","Portugiesisch":"vestir / colocar / atrair","Spanisch":"ponerse / vestir / atraer","Französisch":"mettre / habiller / attirer","Italienisch":"mettere / vestire / attrarre","Türkisch":"giymek / çekmek","Hindi":"पहनना / आकर्षित करना","Urdu":"پہننا / متوجہ کرنا","Tamil":"அணிய"},
{"Deutsch":"auffallen","Englisch":"stand out / attract attention","Portugiesisch":"chamar atenção / sobressair","Spanisch":"destacar / llamar la atención","Französisch":"se démarquer / attirer l'attention","Italienisch":"farsi notare / attirare attenzione","Türkisch":"dikkat çekmek","Hindi":"ध्यान देना / अलग दिखना","Urdu":"توجہ دلانا / نمایاں ہونا","Tamil":"கவனத்திற்"},
{"Deutsch":"aufgeben","Englisch":"give up / surrender / quit","Portugiesisch":"desistir / entregar / render-se","Spanisch":"rendirse / entregar / desistir","Französisch":"abandonner / céder / renoncer","Italienisch":"rinunciare / consegnare / arrendersi","Türkisch":"vazgeçmek / teslim etmek","Hindi":"त्याग देना / छोड़ना","Urdu":"چھوڑنا / تسلیم کرنا","Tamil":"விட்டு விடு"},
{"Deutsch":"aufheben","Englisch":"pick up / keep / repeal","Portugiesisch":"levantar / manter / revogar","Spanisch":"levantar / conservar / anular","Französisch":"ramasser / garder / abroger","Italienisch":"raccogliere / mantenere / abrogare","Türkisch":"toplamak / kaldırmak / iptal etmek","Hindi":"उठाना / रखना / रद्द करना","Urdu":"اٹھانا / برقرار رکھنا / منسوخ کرنا","Tamil":"எடுத்து / காப்பாற்ற / ரத்து"},
{"Deutsch":"aufnehmen","Englisch":"record / take / receive","Portugiesisch":"gravar / pegar / receber","Spanisch":"grabar / tomar / recibir","Französisch":"enregistrer / prendre / recevoir","Italienisch":"registrare / prendere / ricevere","Türkisch":"kaydetmek / almak / kabul etmek","Hindi":"रिकॉर्ड करना / लेना / प्राप्त करना","Urdu":"ریکارڈ کرنا / لینا / وصول کرنا","Tamil":"பதிவு / எறு / பெற"},
{"Deutsch":"aufstehen","Englisch":"stand up / get up","Portugiesisch":"levantar-se / pôr-se de pé","Spanisch":"levantarse","Französisch":"se lever","Italienisch":"alzarsi / stare in piedi","Türkisch":"ayağa kalkmak","Hindi":"उठना / खड़ा होना","Urdu":"کھڑا ہونا","Tamil":"உயர்தல்"},
{"Deutsch":"auftreten","Englisch":"appear / perform / occur","Portugiesisch":"aparecer / atuar / ocorrer","Spanisch":"aparecer / actuar / ocurrir","Französisch":"apparaître / se produire","Italienisch":"apparire / esibirsi / verificarsi","Türkisch":"ortaya çıkmak / sahneye çıkmak / meydana gelmek","Hindi":"उभरना / प्रदर्शन करना / घटना होना","Urdu":"ظاہر ہونا / پیش کرنا / وقوع پذیر ہونا","Tamil":"நிகழ"},
{"Deutsch":"ausfallen","Englisch":"fail / drop out / turn out","Portugiesisch":"falhar / não ocorrer / revelar-se","Spanisch":"fallar / suspender / resultar","Französisch":"échouer / ne pas avoir lieu / se révéler","Italienisch":"fallire / non avvenire / risultare","Türkisch":"düşmek / iptal olmak / çıkmak","Hindi":"नाकाम होना / बाहर होना / साबित होना","Urdu":"ناکام ہونا / خارج ہونا / ظاہر ہونا","Tamil":"தவறு / நிகழ"},
{"Deutsch":"ausgeben","Englisch":"spend / issue / distribute","Portugiesisch":"gastar / emitir / distribuir","Spanisch":"gastar / emitir / distribuir","Französisch":"dépenser / émettre / distribuer","Italienisch":"spendere / emettere / distribuire","Türkisch":"harcamak / vermek / dağıtmak","Hindi":"खर्च करना / जारी करना / बाँटना","Urdu":"خرچ کرنا / جاری کرنا / تقسیم کرنا","Tamil":"செலவு / வெளியிட / பகிர"},
{"Deutsch":"ausschließen","Englisch":"exclude / rule out / reject","Portugiesisch":"excluir / descartar / rejeitar","Spanisch":"excluir / descartar / rechazar","Französisch":"exclure / écarter","Italienisch":"escludere / scartare / respingere","Türkisch":"hariç tutmak / çıkarmak / reddetmek","Hindi":"निकालना / अस्वीकार करना","Urdu":"خارج کرنا / رد کرنا","Tamil":"மறுப்பு / நீக்கு"},
{"Deutsch":"aussehen","Englisch":"look / appear / seem","Portugiesisch":"parecer / ter aparência","Spanisch":"parecer / mirar","Französisch":"sembler / paraître","Italienisch":"sembrare / apparire","Türkisch":"görünmek / gözükmek","Hindi":"दिखाई देना / प्रतीत होना","Urdu":"دکھائی دینا / معلوم ہونا","Tamil":"திகழ்"},
{"Deutsch":"aussprechen","Englisch":"pronounce / express / articulate","Portugiesisch":"pronunciar / expressar","Spanisch":"pronunciar / expresar","Französisch":"prononcer / exprimer","Italienisch":"pronunciare / esprimere","Türkisch":"telaffuz etmek / ifade etmek","Hindi":"उच्चारण करना / अभिव्यक्त करना","Urdu":"تلفظ کرنا / اظہار کرنا","Tamil":"உச்சரிக்க / தெரிவிக்க"},
{"Deutsch":"ausziehen","Englisch":"take off / move out / undress","Portugiesisch":"tirar / mudar-se / despir","Spanisch":"quitar / mudarse / desvestir","Französisch":"enlever / déménager / déshabiller","Italienisch":"togliere / trasferirsi / spogliare","Türkisch":"çıkarmak / taşınmak / soyunmak","Hindi":"उतारना / निकल जाना / कपड़े उतारना","Urdu":"اتارنا / منتقل ہونا / لباس اتارنا","Tamil":"எழி / வெளியே செல் / உரித்தலை"},
{"Deutsch":"bekannt geben","Englisch":"announce / declare / proclaim","Portugiesisch":"anunciar / declarar / proclamar","Spanisch":"anunciar / declarar / proclamar","Französisch":"annoncer / déclarer / proclamer","Italienisch":"annunciare / dichiarare / proclamare","Türkisch":"açıklamak / duyurmak / ilân etmek","Hindi":"घोषणा करना / व्यक्त करना / उद्घोष करना","Urdu":"اعلان کرنا / بیان کرنا / اعلان کرنا","Tamil":"அறிவி / சொல்லி வெளியிட"},
{"Deutsch":"bekommen","Englisch":"get / receive","Portugiesisch":"obter / receber","Spanisch":"obtener / recibir","Französisch":"recevoir / obtenir","Italienisch":"ricevere / ottenere","Türkisch":"almak","Hindi":"पाना / प्राप्त करना","Urdu":"پانا / وصول کرنا","Tamil":"பெறு"},
{"Deutsch":"sich befinden","Englisch":"be located / find oneself / be situated","Portugiesisch":"localizar-se / situar-se","Spanisch":"ubicarse / encontrarse / situarse","Französisch":"se trouver / être situé","Italienisch":"trovarsi / essere situato","Türkisch":"bulunmak / kendini bulmak","Hindi":"स्थित होना / खुद को पाना","Urdu":"موقع ہونا / خود کو پانا","Tamil":"இருத்தல்"},
{"Deutsch":"begegnen","Englisch":"encounter / meet / run into","Portugiesisch":"encontrar / deparar-se com","Spanisch":"encontrar / toparse con","Französisch":"rencontrer / tomber sur","Italienisch":"incontrare / imbattersi","Türkisch":"karşılaşmak","Hindi":"मिलना / सामना करना","Urdu":"ملاقات کرنا / سامنا کرنا","Tamil":"சந்தி"},
{"Deutsch":"beginnen","Englisch":"begin / start","Portugiesisch":"começar / iniciar","Spanisch":"empezar / comenzar","Französisch":"commencer / débuter","Italienisch":"iniziare / cominciare","Türkisch":"başlamak","Hindi":"शुरू करना","Urdu":"شروع کرنا","Tamil":"தொடக்கம்"},
{"Deutsch":"behalten","Englisch":"keep / retain / hold on to","Portugiesisch":"manter / reter","Spanisch":"mantener / retener","Französisch":"garder / retenir","Italienisch":"tenere / conservare","Türkisch":"tutmak / saklamak","Hindi":"रखना / बनाए रखना","Urdu":"رکھنا / برقرار رکھنا","Tamil":"தாங்க"},
{"Deutsch":"beißen","Englisch":"bite","Portugiesisch":"morder","Spanisch":"morder","Französisch":"mordre","Italienisch":"mordere","Türkisch":"ısırmak","Hindi":"काटना","Urdu":"کنگنا / کاٹنا","Tamil":"திற்பு"},
{"Deutsch":"bleiben","Englisch":"stay / remain","Portugiesisch":"ficar / permanecer","Spanisch":"quedarse / permanecer","Französisch":"rester / demeurer","Italienisch":"rimanere","Türkisch":"kalmak","Hindi":"रहना","Urdu":"رہنا","Tamil":"இரு"},
{"Deutsch":"blitzen","Englisch":"flash / lightning","Portugiesisch":"relampejar / brilhar","Spanisch":"relampaguear / brillar","Französisch":"éclairer / flasher","Italienisch":"lampeggiare / brillare","Türkisch":"parlak ışık / flaş yapmak","Hindi":"चमकना","Urdu":"چمکنا","Tamil":"ஒளிர"},
{"Deutsch":"blühen","Englisch":"bloom / flourish","Portugiesisch":"florescer","Spanisch":"florecer","Französisch":"fleurir","Italienisch":"fiorire","Türkisch":"çiçek açmak","Hindi":"फूलना","Urdu":"کھلنا","Tamil":"மலர"},
{"Deutsch":"bluten","Englisch":"bleed","Portugiesisch":"sangrar","Spanisch":"sangrar","Französisch":"saigner","Italienisch":"sanguinare","Türkisch":"kanamak","Hindi":"खून बहना","Urdu":"خون بہنا","Tamil":"இரத்தப்போக்கு"},
{"Deutsch":"braten","Englisch":"roast / fry","Portugiesisch":"assar / fritar","Spanisch":"asar / freír","Französisch":"rôtir / frire","Italienisch":"arrostire / friggere","Türkisch":"kızartmak / pişirmek","Hindi":"भूनना / तलना","Urdu":"بھوننا / تلنا","Tamil":"வதக்க"},
{"Deutsch":"brauchen","Englisch":"need / require","Portugiesisch":"precisar / necessitar","Spanisch":"necesitar","Französisch":"avoir besoin / nécessiter","Italienisch":"avere bisogno / necessitare","Türkisch":"ihtiyacı olmak / gerek","Hindi":"ज़रूरत होना / आवश्यकता होना","Urdu":"ضرورت ہونا","Tamil":"தேவையான"},
{"Deutsch":"brechen","Englisch":"break","Portugiesisch":"quebrar / romper","Spanisch":"romper / quebrar","Französisch":"casser / rompre","Italienisch":"rompere","Türkisch":"kırmak","Hindi":"टोड़ना / टूटना","Urdu":"توڑنا / ٹوٹنا","Tamil":"பிளவு"},
{"Deutsch":"bremsen","Englisch":"brake / slow down","Portugiesisch":"frear / abrandar","Spanisch":"frenar / desacelerar","Französisch":"freiner / ralentir","Italienisch":"frenare / rallentare","Türkisch":"fren yapmak / yavaşlatmak","Hindi":"ब्रेक लगाना / धीमा करना","Urdu":"بریک لگانا / سست کرنا","Tamil":"மந்தப்படுத்த"},
{"Deutsch":"brennen","Englisch":"burn","Portugiesisch":"queimar","Spanisch":"quemar","Französisch":"brûler","Italienisch":"bruciare","Türkisch":"yanmak / yakmak","Hindi":"जलना / जलाना","Urdu":"جلنا / جلانا","Tamil":"எரிய"},
{"Deutsch":"bringen","Englisch":"bring / carry","Portugiesisch":"trazer / levar","Spanisch":"traer / llevar","Französisch":"apporter / amener","Italienisch":"portare / condurre","Türkisch":"getirmek / götürmek","Hindi":"लाना / ले जाना","Urdu":"لانا / لے جانا","Tamil":"கொண்டு"},
{"Deutsch":"dürfen","Englisch":"may / be allowed to","Portugiesisch":"poder / ter permissão","Spanisch":"poder / estar permitido","Französisch":"pouvoir / être permis","Italienisch":"potere / essere permesso","Türkisch":"izinli olmak / -ebilmek","Hindi":" सकना / अनुमति होना","Urdu":"کر سکتے ہیں / اجازت ہونا","Tamil":"முடிய"},
{"Deutsch":"einbrechen","Englisch":"break in / burglarize","Portugiesisch":"arrombar / invadir","Spanisch":"allanear / irrumpir","Französisch":"cambrioler / pénétrer","Italienisch":"irrompere / svaligiare","Türkisch":"zorla girmek / soymak","Hindi":"घुसपैठ करना / चोरी करना","Urdu":"کودنا / چوری کرنا","Tamil":"உள்நுழை"},
{"Deutsch":"einfallen","Englisch":"occur / come to mind / fall in","Portugiesisch":"ocorrer / vir à mente","Spanisch":"ocurrir / venir a la mente","Französisch":"venir à l'esprit / survenir","Italienisch":"venir in mente / capitare","Türkisch":"akla gelmek / meydana gelmek","Hindi":"याद आना / घटित होना","Urdu":"سوچنا / پیش آنا","Tamil":"நினைவு வரு / நிகழ"},
{"Deutsch":"einladen","Englisch":"invite / load","Portugiesisch":"convidar / carregar","Spanisch":"invitar / cargar","Französisch":"inviter / charger","Italienisch":"invitare / caricare","Türkisch":"davet etmek / yüklemek","Hindi":"निमंत्रण देना / लोड करना","Urdu":"دعوت دینا / لوڈ کرنا","Tamil":"அழை / ஏற்று"},
{"Deutsch":"einnehmen","Englisch":"take / occupy / collect","Portugiesisch":"tomar / ocupar / arrecadar","Spanisch":"tomar / ocupar / recaudar","Französisch":"prendre / occuper / percevoir","Italienisch":"prendere / occupare / riscuotere","Türkisch":"içermek / işgal etmek / toplamak","Hindi":"ले लेना / कब्जा करना / वसूल करना","Urdu":"لے لینا / قبضہ کرنا / وصول کرنا","Tamil":"பெற்று / பிடி / திரட்டி"}
];

console.log(`Part 1: Processing ${verbsPart1.length} verbs...`);

const filePath = '/tmp/cc-agent/57835837/project/src/data/b1/irregularverbs.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Extract existing verbs
const existingMatch = content.match(/export const irregularVerbs = \[([\s\S]*?)\];/);
if (!existingMatch) {
  console.error('Could not parse existing verbs');
  process.exit(1);
}

// Parse existing verb names
const existingVerbs = [];
const verbRegex = /deutsch:\s*'([^'\\]*(?:\\.[^'\\]*)*)'/g;
let match;
while ((match = verbRegex.exec(existingMatch[1])) !== null) {
  existingVerbs.push(match[1].replace(/\\'/g, "'"));
}

console.log(`Found ${existingVerbs.length} existing verbs`);

// Filter unique new verbs
const uniqueNew = verbsPart1.filter(v => !existingVerbs.includes(v.Deutsch));
console.log(`Adding ${uniqueNew.length} new verbs from part 1`);

// Format new verbs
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

// Get all existing verbs objects
const allVerbs = [...existingVerbs.map(de => {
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
}).filter(Boolean), ...formatted];

// Sort alphabetically
allVerbs.sort((a, b) => a.deutsch.localeCompare(b.deutsch, 'de'));

// Escape function
const esc = (str) => str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

// Generate file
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
