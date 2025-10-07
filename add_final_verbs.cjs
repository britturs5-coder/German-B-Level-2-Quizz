const fs = require('fs');

// Final batch of verbs
const verbspart3 = [
{"Deutsch":"nachholen","Englisch":"make up / catch up / fetch later","Portugiesisch":"compensar / recuperar / buscar depois","Spanisch":"compensar / recuperar / buscar más tarde","Französisch":"rattraper / compenser","Italienisch":"recuperare / fare dopo","Türkisch":"telafi etmek / yetişmek","Hindi":"पूरा करना / पकड़ना","Urdu":"پورا کرنا / پکڑنا","Tamil":"மீட்ட"},
{"Deutsch":"nachmachen","Englisch":"imitate / copy / replicate","Portugiesisch":"imitar / copiar / replicar","Spanisch":"imitar / copiar / replicar","Französisch":"imiter / copier / reproduire","Italienisch":"imitare / copiare / replicare","Türkisch":"taklit etmek / kopyalamak","Hindi":"अनुकरण करना / नकल करना","Urdu":"نقل کرنا","Tamil":"நகலெடு"},
{"Deutsch":"nachzählen","Englisch":"recount / count again","Portugiesisch":"recontar / contar de novo","Spanisch":"recontar / contar de nuevo","Französisch":"recompter / compter de nouveau","Italienisch":"ricontare / contare di nuovo","Türkisch":"yeniden saymak","Hindi":"फिर से गिनना","Urdu":"دوبارہ گننا","Tamil":"மீண்டும் எண்ண"},
{"Deutsch":"nachlassen","Englisch":"abate / slacken / diminish","Portugiesisch":"diminuir / afrouxar / baixar","Spanisch":"disminuir / aflojar / reducir","Französisch":"diminuer / relâcher","Italienisch":"diminuire / allentare","Türkisch":"azalmak / gevşetmek","Hindi":"कम होना / ढीला करना","Urdu":"کم کرنا / نرم کرنا","Tamil":"குறை / சல"},
{"Deutsch":"nachreichen","Englisch":"submit later / furnish later","Portugiesisch":"enviar depois / fornecer depois","Spanisch":"entregar más tarde / suministrar después","Französisch":"soumettre plus tard / fournir plus tard","Italienisch":"inviare dopo / fornire dopo","Türkisch":"sonra sunmak / tamamlamak","Hindi":"बाद में जमा करना / देना","Urdu":"بعد میں جمع کرنا / دینا","Tamil":"மீறுதலாக வழங்கு"},
{"Deutsch":"nachvollziehen","Englisch":"comprehend / understand thoroughly / retrace","Portugiesisch":"compreender / entender completamente / rastrear","Spanisch":"comprender / entender completamente / rastrear","Französisch":"comprendre / saisir / retracer","Italienisch":"comprendere / capire pienamente / ripercorrere","Türkisch":"anlamak / kavramak / izlemek","Hindi":"समझना / पूरी तरह समझना / पुनरावलोकन करना","Urdu":"سمجھنا / اچھی طرح سمجھنا / پیچھا کرنا","Tamil":"அடையாளம் காண"},
{"Deutsch":"nennen","Englisch":"name / call / dub","Portugiesisch":"chamar / nomear / denominar","Spanisch":"llamar / nombrar / denominar","Französisch":"nommer / appeler / désigner","Italienisch":"chiamare / nominare / designare","Türkisch":"adlandırmak / çağırmak","Hindi":"नाम करना / पुकारना / कहना","Urdu":"نام کرنا / کہنا / پکارنا","Tamil":"பெயரிட"},
{"Deutsch":"niederschlagen","Englisch":"knock down / suppress / subdue","Portugiesisch":"derrubar / suprimir / subjugar","Spanisch":"derribar / suprimir / someter","Französisch":"abattre / réprimer / soumettre","Italienisch":"abbattere / sopprimere / sottomettere","Türkisch":"yıkmak / bastırmak / zaptetmek","Hindi":"नीचे गिराना / दबाना / वश करना","Urdu":"گرا دینا / دبانا / قابو کرنا","Tamil":"தள்ளிவிடு"},
{"Deutsch":"nehmen","Englisch":"take / seize / accept","Portugiesisch":"tomar / pegar / aceitar","Spanisch":"tomar / coger / aceptar","Französisch":"prendre / saisir / accepter","Italienisch":"prendere / afferrare / accettare","Türkisch":"almak / yakalamak / kabul etmek","Hindi":"लेना / पकड़ना / स्वीकार करना","Urdu":"لینا / پکڑنا / قبول کرنا","Tamil":"எடு"},
{"Deutsch":"platz nehmen","Englisch":"take a seat / sit down","Portugiesisch":"tomar assento / sentar-se","Spanisch":"tomar asiento / sentarse","Französisch":"prendre place / s'asseoir","Italienisch":"prendere posto / sedersi","Türkisch":"yer almak / oturmak","Hindi":"बैठना / जगह लेना","Urdu":"بیٹھنا / جگہ لینا","Tamil":"உரிச் கொள்ள"},
{"Deutsch":"raten","Englisch":"guess / advise","Portugiesisch":"adivinhar / aconselhar","Spanisch":"adivinar / aconsejar","Französisch":"deviner / conseiller","Italienisch":"indovinare / consigliare","Türkisch":"tahmin etmek / tavsiye etmek","Hindi":"अनुमान लगाना / सलाह देना","Urdu":"اندازہ لگانا / مشورہ دینا","Tamil":"கவனி / ஆலோசிச்"},
{"Deutsch":"recht haben","Englisch":"be right / be correct","Portugiesisch":"estar certo / ter razão","Spanisch":"tener razón","Französisch":"avoir raison","Italienisch":"avere ragione","Türkisch":"haklı olmak","Hindi":"सही होना / तर्क रखना","Urdu":"صحیح ہونا / دلیل ہونا","Tamil":"உண்மை இருப்பது"},
{"Deutsch":"rücksicht nehmen","Englisch":"show consideration / take into account","Portugiesisch":"ter consideração / levar em conta","Spanisch":"tener consideración / tener en cuenta","Französisch":"montrer de la considération / tenir compte","Italienisch":"avere riguardo / tenere conto","Türkisch":"dikkate almak / saygı göstermek","Hindi":"ख्याल रखना / विचार करना","Urdu":"خیال کرنا / مدنظر رکھنا","Tamil":"கவனிக்க"},
{"Deutsch":"rufen","Englisch":"call / shout / call out","Portugiesisch":"chamar / gritar","Spanisch":"llamar / gritar","Französisch":"appeler / crier","Italienisch":"chiamare / gridare","Türkisch":"çağırmak / bağırmak","Hindi":"बुलाना / चिल्लाना","Urdu":"بلانا / چیخنا","Tamil":"அழை"},
{"Deutsch":"runterfahren","Englisch":"shut down / turn down / drive down","Portugiesisch":"desligar / baixar / descer","Spanisch":"apagar / bajar / descender","Französisch":"éteindre / abaisser / descendre","Italienisch":"spegnere / abbassare / scendere","Türkisch":"kapatmak / alçaltmak / indir","Hindi":"बंद करना / कम करना","Urdu":"بند کرنا / نیچا کرنا","Tamil":"முடி / குறை"},
{"Deutsch":"schlafen","Englisch":"sleep","Portugiesisch":"dormir","Spanisch":"dormir","Französisch":"dormir","Italienisch":"dormire","Türkisch":"uyumak","Hindi":"सोना","Urdu":"سونا","Tamil":"உறங்க"},
{"Deutsch":"schlagen","Englisch":"beat / hit / strike","Portugiesisch":"bater / golpear","Spanisch":"golpear / latir","Französisch":"frapper / battre","Italienisch":"battere / colpire","Türkisch":"vurmak / dövmek","Hindi":"मारना / पीटना","Urdu":"مارنا / ٹھونکنا","Tamil":"அடி"},
{"Deutsch":"schließen","Englisch":"close / shut / conclude","Portugiesisch":"fechar / encerrar","Spanisch":"cerrar / concluir","Französisch":"fermer / conclure","Italienisch":"chiudere / concludere","Türkisch":"kapatmak / bitirmek","Hindi":"बंद करना / समाप्त करना","Urdu":"بند کرنا / مکمل کرنا","Tamil":"முடி"},
{"Deutsch":"schlüpfen","Englisch":"slip / creep in / slide","Portugiesisch":"escorregar / entrar furtivamente","Spanisch":"resbalar / escabullirse","Französisch":"glisser / se faufiler","Italienisch":"scivolare / intrufolarsi","Türkisch":"kaymak / sızmak","Hindi":"फिसलना / घुस जाना","Urdu":"پسلنا / داخل ہونا","Tamil":"கை குறிக்க"},
{"Deutsch":"schmecken","Englisch":"taste / savor","Portugiesisch":"saborer / provar","Spanisch":"saborear / gustar","Französisch":"goûter / avoir du goût","Italienisch":"assaporare / gustare","Türkisch":"tadını almak / tatmak","Hindi":"स्वाद लेना","Urdu":"ذائقہ لینا","Tamil":"รุசி"},
{"Deutsch":"schneiden","Englisch":"cut / slice","Portugiesisch":"cortar / fatiar","Spanisch":"cortar / rebanar","Französisch":"couper / trancher","Italienisch":"tagliare / affettare","Türkisch":"kesmek / dilimlemek","Hindi":"काटना / टुकड़ा करना","Urdu":"کاٹنا / ٹکڑے کرنا","Tamil":"வெட்டு"},
{"Deutsch":"schreiben","Englisch":"write","Portugiesisch":"escrever","Spanisch":"escribir","Französisch":"écrire","Italienisch":"scrivere","Türkisch":"yazmak","Hindi":"लिखना","Urdu":"لکھنا","Tamil":"எழுது"},
{"Deutsch":"schwimmen","Englisch":"swim","Portugiesisch":"nadar","Spanisch":"nadar","Französisch":"nager","Italienisch":"nuotare","Türkisch":"yüzmek","Hindi":"तैरना","Urdu":"تیرنا","Tamil":"நீரில் நீர்க்கால்"},
{"Deutsch":"sehen","Englisch":"see / view / look","Portugiesisch":"ver / enxergar / olhar","Spanisch":"ver / mirar / contemplar","Französisch":"voir / regarder","Italienisch":"vedere / guardare","Türkisch":"görmek / bakmak","Hindi":"देखना","Urdu":"دیکھنا","Tamil":"பார்"},
{"Deutsch":"sein","Englisch":"be","Portugiesisch":"ser / estar","Spanisch":"ser / estar","Französisch":"être","Italienisch":"essere / stare","Türkisch":"olmak","Hindi":"होना","Urdu":"ہونا","Tamil":"இரு"},
{"Deutsch":"sitzen","Englisch":"sit / be seated","Portugiesisch":"sentar / estar sentado","Spanisch":"sentar / estar sentado","Französisch":"s'asseoir / être assis","Italienisch":"sedersi / stare seduto","Türkisch":"oturmak","Hindi":"बैठना","Urdu":"بیٹھنا","Tamil":"கூடு"},
{"Deutsch":"sitzen bleiben","Englisch":"remain seated / stay behind","Portugiesisch":"permanecer sentado / ficar para trás","Spanisch":"permanecer sentado / quedarse atrás","Französisch":"rester assis / rester en arrière","Italienisch":"rimanere seduto / restare indietro","Türkisch":"oturmaya devam etmek / geride kalmak","Hindi":"बैठा रहना / पीछे रह जाना","Urdu":"بیٹھا رہنا / پیچھے رہ جانا","Tamil":"நின்றவிடு"},
{"Deutsch":"spazieren gehen","Englisch":"go for a walk / stroll","Portugiesisch":"dar um passeio / caminhar","Spanisch":"dar un paseo / caminar","Französisch":"se promener / marcher","Italienisch":"fare una passeggiata / camminare","Türkisch":"yürümeye çıkmak / dolaşmak","Hindi":"सैर करना / टहलना","Urdu":"چلنے جانا / سیر کرنا","Tamil":"நடுக்க"},
{"Deutsch":"sprechen","Englisch":"speak / talk","Portugiesisch":"falar / dizer","Spanisch":"hablar / decir","Französisch":"parler / dire","Italienisch":"parlare / dire","Türkisch":"konuşmak / söylemek","Hindi":"बोलना / कहना","Urdu":"بولنا / کہنا","Tamil":"பேச"},
{"Deutsch":"springen","Englisch":"jump / leap","Portugiesisch":"pular / saltar","Spanisch":"saltar / brincar","Französisch":"sauter","Italienisch":"saltare","Türkisch":"zıplamak","Hindi":"कूदना","Urdu":"چھلانگ لگانا","Tamil":"தூக்க"},
{"Deutsch":"stattfinden","Englisch":"take place / occur","Portugiesisch":"ocorrer / realizar-se","Spanisch":"tener lugar / ocurrir","Französisch":"avoir lieu / se dérouler","Italienisch":"avvenire / avere luogo","Türkisch":"gerçekleşmek","Hindi":"घटना / होना","Urdu":"واقع ہونا / انعقاد ہونا","Tamil":"நிகழ"},
{"Deutsch":"stehen","Englisch":"stand / be standing","Portugiesisch":"ficar em pé / estar parado","Spanisch":"estar de pie / estar parado","Französisch":"être debout / tenir","Italienisch":"stare in piedi / trovarsi","Türkisch":"ayakta durmak","Hindi":"खड़ा होना","Urdu":"کھڑا ہونا","Tamil":"நிற"},
{"Deutsch":"stehenbleiben","Englisch":"stop / remain standing","Portugiesisch":"parar / permanecer em pé","Spanisch":"parar / permanecer de pie","Französisch":"s'arrêter / rester debout","Italienisch":"fermarsi / restare in piedi","Türkisch":"durmak / ayakta durmak","Hindi":"रुक जाना / खड़ा रहना","Urdu":"رک جانا / کھڑا رہنا","Tamil":"நின்று இரு"},
{"Deutsch":"stehenlassen","Englisch":"leave standing / leave as is","Portugiesisch":"deixar como está / deixar em pé","Spanisch":"dejar como está / dejar de pie","Französisch":"laisser debout / laisser tel quel","Italienisch":"lasciare in piedi / lasciare com'è","Türkisch":"ayakta bırakmak / olduğu gibi bırakmak","Hindi":"खड़ा छोड़ देना / जैसा है वैसे छोड़ देना","Urdu":"کھڑا چھوڑ دینا / جیسے ہے ویسا چھوڑ دینا","Tamil":"நின்றவிட்ட"},
{"Deutsch":"steigen","Englisch":"climb / rise / ascend","Portugiesisch":"subir / escalar / elevar-se","Spanisch":"subir / ascender / elevar","Französisch":"monter / s'élever / grimper","Italienisch":"salire / crescere","Türkisch":"yükselmek / tırmanmak","Hindi":"चढ़ना / बढ़ना / ऊपर जाना","Urdu":"چڑھنا / بڑھنا","Tamil":"மேம்படு"},
{"Deutsch":"tragen","Englisch":"carry / wear / bear","Portugiesisch":"carregar / usar / suportar","Spanisch":"llevar / portar / cargar","Französisch":"porter / porter sur soi / supporter","Italienisch":"portare / indossare / sostenere","Türkisch":"taşımak / giymek / dayanmak","Hindi":"ले जाना / पहनना / सहन करना","Urdu":"لے جانا / پہننا / برداشت کرنا","Tamil":"தாங்க"},
{"Deutsch":"treffen","Englisch":"meet / hit / strike / run into","Portugiesisch":"encontrar / golpear / acertar","Spanisch":"encontrar / golpear / acertar","Französisch":"rencontrer / frapper / heurter","Italienisch":"incontrare / colpire / incontrare","Türkisch":"buluşmak / vurmak / karşılaşmak","Hindi":"मिलना / मारना / टकराना","Urdu":"مِلنا / مارنا / ٹکرانا","Tamil":"சந்தி"},
{"Deutsch":"treiben","Englisch":"drive / float / push / drift","Portugiesisch":"dirigir / flutuar / impulsionar","Spanisch":"conducir / flotar / empujar","Französisch":"pousser / flotter / conduire","Italienisch":"guidare / spingere / flottare","Türkisch":"sürmek / yüzdürmek / itmek","Hindi":"ढकेलना / बहना","Urdu":"پھینکنا / بہنا","Tamil":"தள்ளு / ஓடு"},
{"Deutsch":"trinken","Englisch":"drink","Portugiesisch":"beber","Spanisch":"beber","Französisch":"boire","Italienisch":"bere / bere","Türkisch":"içmek","Hindi":"पीना","Urdu":"پینا","Tamil":"குடி"},
{"Deutsch":"tun","Englisch":"do / perform / act","Portugiesisch":"fazer / realizar / agir","Spanisch":"hacer / realizar / actuar","Französisch":"faire / accomplir / agir","Italienisch":"fare / compiere / agire","Türkisch":"yapmak / etmek / davranmak","Hindi":"करना / प्रदर्शन करना","Urdu":"کرنا / انجام دینا / عمل کرنا","Tamil":"செய்"},
{"Deutsch":"übernehmen","Englisch":"take over / assume / adopt","Portugiesisch":"assumir / tomar conta","Spanisch":"asumir / hacerse cargo","Französisch":"assumer / prendre en charge","Italienisch":"assumere / prendere carico","Türkisch":"üstlenmek / devralmak","Hindi":"ले लेना / स्वीकार करना","Urdu":"لیکینا / قبول کرنا","Tamil":"உறுதிசெய்"},
{"Deutsch":"verlassen","Englisch":"leave / abandon / depart","Portugiesisch":"deixar / abandonar / partir","Spanisch":"dejar / abandonar / ir","Französisch":"quitter / abandonner","Italienisch":"lasciare / abbandonare","Türkisch":"terketmek / bırakmak","Hindi":"छोड़ना / त्यागना","Urdu":"چھوڑنا / ترک کرنا","Tamil":"விட்டு"},
{"Deutsch":"verlieren","Englisch":"lose / misplace / fail","Portugiesisch":"perder / extraviar","Spanisch":"perder / extraviar","Französisch":"perdre","Italienisch":"perdere","Türkisch":"kaybetmek","Hindi":"खोना / हारना","Urdu":"کھونا / نقصان کرنا","Tamil":"கழி"},
{"Deutsch":"verlaufen","Englisch":"run / pass / go off","Portugiesisch":"decorrer / passar","Spanisch":"transcurrir / pasar","Französisch":"se dérouler / passer","Italienisch":"correre / trascorrere","Türkisch":"geçmek / akıp gitmek","Hindi":"बीतना / चलना","Urdu":"گزرنا / چلنا","Tamil":"காலம்"},
{"Deutsch":"verlegen","Englisch":"misplace / postpone / embarrass","Portugiesisch":"colocar mal / adiar / avergonnar","Spanisch":"colocar mal / posponer / avergonzar","Französisch":"placer mal / reporter / embarrasser","Italienisch":"posizionare male / rinviare / imbarazzare","Türkisch":"yanlış koymak / ertelemek / utandırmak","Hindi":"खो देना / स्थगित करना / शर्मिंदा करना","Urdu":"غلط رکھنا / مؤخر کرنا / شرمندہ کرنا","Tamil":"தவறு / அள்ள / வெடிப்"},
{"Deutsch":"verleihen","Englisch":"lend / loan / grant","Portugiesisch":"emprestar / ceder / conceder","Spanisch":"prestar / conceder / alquilar","Französisch":"prêter / louer / accorder","Italienisch":"prestare / concedere / dare in prestito","Türkisch":"ödünç vermek / kiraya vermek","Hindi":"उधार देना / देना","Urdu":"قرض دینا / دینے کرنا","Tamil":"கடன்"},
{"Deutsch":"verschwinden","Englisch":"disappear / vanish / fade away","Portugiesisch":"desaparecer / sumir / desaparecer","Spanisch":"desaparecer / sumir / esfumarse","Französisch":"disparaître / s'évanouir","Italienisch":"scomparire / svanire","Türkisch":"kaybolmak / yok olmak","Hindi":"गायब होना / खो जाना","Urdu":"غائب ہونا / مٹ جانا","Tamil":"அழிதல்"},
{"Deutsch":"versprechen","Englisch":"promise / pledge / vow","Portugiesisch":"prometer / jurar","Spanisch":"prometer / jurar","Französisch":"promettre / jurer","Italienisch":"promettere / giurare","Türkisch":"söz vermek / vaat etmek","Hindi":"वाद करना / श्राप देना","Urdu":"وعدہ کرنا / قسم کھانا","Tamil":"வாக்குறுதி"},
{"Deutsch":"verstehen","Englisch":"understand / comprehend","Portugiesisch":"entender / compreender","Spanisch":"entender / comprender","Französisch":"comprendre","Italienisch":"capire / comprendere","Türkisch":"anlamak / kavramak","Hindi":"समझना","Urdu":"سمجھنا","Tamil":"புரிந்து கொள்ள"},
{"Deutsch":"wissen","Englisch":"know / know about","Portugiesisch":"saber / conhecer","Spanisch":"saber / conocer","Französisch":"savoir / connaître","Italienisch":"sapere / conoscere","Türkisch":"bilmek / tanımak","Hindi":"जानना","Urdu":"جاننا","Tamil":"அறிவு"},
{"Deutsch":"wollen","Englisch":"want / intend / wish","Portugiesisch":"querer / pretender","Spanisch":"querer / pretender","Französisch":"vouloir / souhaiter","Italienisch":"volere / desiderare","Türkisch":"istemek / niyet etmek","Hindi":"चाहना / इरादा करना","Urdu":"چاہنا / ارادہ کرنا","Tamil":"விரும்ப"}
];

console.log(`Final batch: ${verbspart3.length} verbs`);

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

const uniqueNew = verbspart3.filter(v => !existingVerbs.includes(v.Deutsch));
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
