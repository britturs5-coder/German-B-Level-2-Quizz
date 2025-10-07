const fs = require('fs');
const path = require('path');

const newVerbs = [
  {
    "Deutsch": "aufführen",
    "Englisch": "perform / stage",
    "Portugiesisch": "performar / encenar",
    "Spanisch": "actuar / representar",
    "Französisch": "jouer / exécuter",
    "Italienisch": "rappresentare / eseguire",
    "Türkisch": "temsil etmek / sahnelemek",
    "Hindi": "प्रस्तुत करना / प्रदर्शन करना",
    "Urdu": "پیش کرنا / اجرا کرنا",
    "Tamil": "நிகழ்வு காண"
  },
  {
    "Deutsch": "aufhalten",
    "Englisch": "stop / hold up / detain",
    "Portugiesisch": "parar / deter / manter",
    "Spanisch": "detener / parar / mantener",
    "Französisch": "arrêter / retenir",
    "Italienisch": "fermarsi / trattenere",
    "Türkisch": "durmak / tutmak",
    "Hindi": "रोकना / रोके रखना",
    "Urdu": "روکنا / روک کر رکھنا",
    "Tamil": "நிறுத்த"
  },
  {
    "Deutsch": "aufhören",
    "Englisch": "stop / cease / quit",
    "Portugiesisch": "parar / cessar / acabar",
    "Spanisch": "parar / cesar / terminar",
    "Französisch": "arrêter / cesser",
    "Italienisch": "smettere / cessare",
    "Türkisch": "durmak / sona ermek",
    "Hindi": "रोकना / बंद करना",
    "Urdu": "رکنا / بند کرنا",
    "Tamil": "நிறுத்த"
  },
  {
    "Deutsch": "aufladen",
    "Englisch": "charge (battery) / load",
    "Portugiesisch": "carregar / carregar (bateria)",
    "Spanisch": "cargar / cargar (batería)",
    "Französisch": "charger / recharger",
    "Italienisch": "caricare / ricaricare",
    "Türkisch": "şarj etmek / yüklemek",
    "Hindi": "लोड करना / चार्ज करना",
    "Urdu": "لوڈ کرنا / چارج کرنا",
    "Tamil": "பதிவிடு"
  },
  {
    "Deutsch": "auflösen",
    "Englisch": "dissolve / dissolve / disband",
    "Portugiesisch": "dissolver / desagregar",
    "Spanisch": "disolver / deshacer",
    "Französisch": "dissoudre / dissoudre",
    "Italienisch": "risolvere / sciogliere",
    "Türkisch": "çözmek / feshetmek",
    "Hindi": "घोलना / समाप्त करना",
    "Urdu": "ختم کرنا / تحلیل کرنا",
    "Tamil": "ரத்து செய்"
  },
  {
    "Deutsch": "aufpassen",
    "Englisch": "pay attention / watch out / take care",
    "Portugiesisch": "prestar atenção / tomar cuidado",
    "Spanisch": "prestar atención / tener cuidado / vigilar",
    "Französisch": "faire attention / surveiller",
    "Italienisch": "fare attenzione / stare attento",
    "Türkisch": "dikkat etmek / gözetmek",
    "Hindi": "ध्यान देना / सावधान रहना",
    "Urdu": "توجہ دینا / خبردار ہونا",
    "Tamil": "கவனிக்க"
  },
  {
    "Deutsch": "aufräumen",
    "Englisch": "tidy up / clean up / arrange",
    "Portugiesisch": "arrumar / organizar / limpar",
    "Spanisch": "ordenar / limpiar / arreglar",
    "Französisch": "ranger / nettoyer",
    "Italienisch": "riordinare / mettere in ordine",
    "Türkisch": "toplamak / düzene sokmak / temizlemek",
    "Hindi": "सजा देना / साफ करना",
    "Urdu": "صفائی کرنا / ترتیب دینا",
    "Tamil": "அமைக்க"
  },
  {
    "Deutsch": "aufregen",
    "Englisch": "get upset / excite / disturb",
    "Portugiesisch": "incomodar / agitar / excitar",
    "Spanisch": "alterar / excitar / molestar",
    "Französisch": "exciter / troubler / irriter",
    "Italienisch": "agitare / disturbare / eccitare",
    "Türkisch": "üzmek / heyecanlandırmak / rahatsız etmek",
    "Hindi": "उत्तेजित करना / परेशान करना",
    "Urdu": "پریشان کرنا / جھنجھلانا",
    "Tamil": "உத்வேகம் கொள்"
  },
  {
    "Deutsch": "aufwachen",
    "Englisch": "wake up / awaken",
    "Portugiesisch": "acordar / despertar",
    "Spanisch": "despertar",
    "Französisch": "se réveiller",
    "Italienisch": "svegliarsi",
    "Türkisch": "uyanmak",
    "Hindi": "जागना / जगाना",
    "Urdu": "جاگنا / جگانا",
    "Tamil": "எழு"
  },
  {
    "Deutsch": "ausdrucken",
    "Englisch": "print / print out",
    "Portugiesisch": "imprimir / imprimir",
    "Spanisch": "imprimir",
    "Französisch": "imprimer / imprimer",
    "Italienisch": "stampare",
    "Türkisch": "yazdırmak / çıktı almak",
    "Hindi": "छापना / प्रिंट करना",
    "Urdu": "پرنٹ کرنا",
    "Tamil": "அச்சிடு"
  },
  {
    "Deutsch": "ausfüllen",
    "Englisch": "fill out / fill in / complete",
    "Portugiesisch": "preencher / preencher",
    "Spanisch": "llenar / rellenar",
    "Französisch": "remplir / compléter",
    "Italienisch": "riempire / compilare",
    "Türkisch": "doldurmak / tamamlamak",
    "Hindi": "भरना / पूरी करना",
    "Urdu": "پُر کرنا / مکمل کرنا",
    "Tamil": "நிறை"
  },
  {
    "Deutsch": "ausmachen",
    "Englisch": "turn off / extinguish / arrange",
    "Portugiesisch": "apagar / combinar / desligar",
    "Spanisch": "apagar / acordar / convenir",
    "Französisch": "éteindre / convenir",
    "Italienisch": "spegnere / accordarsi",
    "Türkisch": "kapatmak / kararlaştırmak",
    "Hindi": "बुझाना / तय करना",
    "Urdu": "بجھانا / طے کرنا",
    "Tamil": "முடி / ஒப்புக்கொள்ள"
  },
  {
    "Deutsch": "ausreichen",
    "Englisch": "suffice / be enough / reach",
    "Portugiesisch": "suficientar / bastar",
    "Spanisch": "sufrir / bastar",
    "Französisch": "suffire / être suffisant",
    "Italienisch": "sufficiente / bastare",
    "Türkisch": "yeterli olmak",
    "Hindi": "पर्याप्त होना",
    "Urdu": "کافی ہونا",
    "Tamil": "போத"
  },
  {
    "Deutsch": "ausrichten",
    "Englisch": "align / carry out / direct",
    "Portugiesisch": "alinhar / organizar / dirigir",
    "Spanisch": "alinear / organizar / dirigir",
    "Französisch": "aligner / diriger / organiser",
    "Italienisch": "allineare / organizzare / orientare",
    "Türkisch": "hizalamak / düzenlemek / yönlendirmek",
    "Hindi": "संरेखित करना / पूरा करना",
    "Urdu": "ساتھ کرنا / ترتیب دینا",
    "Tamil": "நடாத்த"
  },
  {
    "Deutsch": "sich ausruhen",
    "Englisch": "rest / relax / repose",
    "Portugiesisch": "descansar / relaxar",
    "Spanisch": "descansar / relajarse",
    "Französisch": "se reposer / se détendre",
    "Italienisch": "riposa / rilassarsi",
    "Türkisch": "dinlenmek / rahatlamak",
    "Hindi": "आराम करना / विश्राम करना",
    "Urdu": "آرام کرنا / سکون کرنا",
    "Tamil": "இயல்பு"
  },
  {
    "Deutsch": "ausstellen",
    "Englisch": "exhibit / issue / display",
    "Portugiesisch": "exibir / emitir / expor",
    "Spanisch": "exhibir / emitir / exponer",
    "Französisch": "exposer / délivrer",
    "Italienisch": "esporre / emettere / esibire",
    "Türkisch": "sergilemek / düzenlemek",
    "Hindi": "प्रदर्शित करना / जारी करना",
    "Urdu": "نمائش کرنا / جاری کرنا",
    "Tamil": "காட்ட"
  },
  {
    "Deutsch": "aussuchen",
    "Englisch": "choose / select / pick out",
    "Portugiesisch": "escolher / selecionar / escolher",
    "Spanisch": "elegir / seleccionar / escoger",
    "Französisch": "choisir / sélectionner",
    "Italienisch": "scegliere / selezionare",
    "Türkisch": "seçmek / ayırt etmek",
    "Hindi": "चुनना / चयन करना",
    "Urdu": "چننا / منتخب کرنا",
    "Tamil": "தேர்வு"
  },
  {
    "Deutsch": "auswählen",
    "Englisch": "select / choose / pick",
    "Portugiesisch": "selecionar / escolher",
    "Spanisch": "seleccionar / elegir",
    "Französisch": "sélectionner / choisir",
    "Italienisch": "selezionare / scegliere",
    "Türkisch": "seçmek / tercih etmek",
    "Hindi": "चुनना / चयन करना",
    "Urdu": "منتخب کرنا / چننا",
    "Tamil": "தேர்வு"
  },
  {
    "Deutsch": "bauen",
    "Englisch": "build / construct",
    "Portugiesisch": "construir / edificar",
    "Spanisch": "construir / edificar",
    "Französisch": "construire / bâtir",
    "Italienisch": "costruire / edificare",
    "Türkisch": "inşa etmek / kurmak",
    "Hindi": "निर्माण करना / बनाना",
    "Urdu": "تعمیر کرنا / بنانا",
    "Tamil": "கட்ட"
  },
  {
    "Deutsch": "bedeuten",
    "Englisch": "mean / signify",
    "Portugiesisch": "significar / querer dizer",
    "Spanisch": "significar / querer decir",
    "Französisch": "signifier / vouloir dire",
    "Italienisch": "significare / voler dire",
    "Türkisch": "anlamına gelmek / demek",
    "Hindi": "मतलब होना / अर्थ देना",
    "Urdu": "معنی ہونا / معنی دینا",
    "Tamil": "அர்த்தம்"
  },
  {
    "Deutsch": "beeindrucken",
    "Englisch": "impress / wow",
    "Portugiesisch": "impressionar / impressionar",
    "Spanisch": "impresionar",
    "Französisch": "impressionner",
    "Italienisch": "impressionare",
    "Türkisch": "etkilemek / etkile",
    "Hindi": "प्रभावित करना / आश्चर्यचकित करना",
    "Urdu": "متاثر کرنا / حیران کرنا",
    "Tamil": "ஆகச் செய்ய"
  },
  {
    "Deutsch": "benutzen",
    "Englisch": "use / utilize / employ",
    "Portugiesisch": "usar / utilizar",
    "Spanisch": "usar / utilizar",
    "Französisch": "utiliser / employer",
    "Italienisch": "usare / utilizzare",
    "Türkisch": "kullanmak / yararlanmak",
    "Hindi": "उपयोग करना / इस्तेमाल करना",
    "Urdu": "استعمال کرنا / استعمال کرنا",
    "Tamil": "பயன்படுத்து"
  },
  {
    "Deutsch": "beobachten",
    "Englisch": "observe / watch / monitor",
    "Portugiesisch": "observar / assistir / monitorar",
    "Spanisch": "observar / mirar / vigilar",
    "Französisch": "observer / surveiller",
    "Italienisch": "osservare / monitorare",
    "Türkisch": "gözlemlemek / izlemek",
    "Hindi": "निरिक्षण करना / देखना",
    "Urdu": "مشاہدہ کرنا / دیکھنا",
    "Tamil": "கவணிக்க"
  },
  {
    "Deutsch": "beraten",
    "Englisch": "advise / counsel / consult",
    "Portugiesisch": "aconselhar / aconselhar / consultar",
    "Spanisch": "asesorar / aconsejar",
    "Französisch": "conseiller / consulter",
    "Italienisch": "consigliare / consultare",
    "Türkisch": "danışmak / tavsiye vermek",
    "Hindi": "सलाह देना / परामर्श करना",
    "Urdu": "مشورہ دینا / مشاورت کرنا",
    "Tamil": "பரிந்துரைக்க"
  },
  {
    "Deutsch": "berichten",
    "Englisch": "report / inform / narrate",
    "Portugiesisch": "relatar / informar",
    "Spanisch": "informar / reportar",
    "Französisch": "rapporter / informer",
    "Italienisch": "riportare / informare",
    "Türkisch": "bildirmek / rapor vermek",
    "Hindi": "रिपोर्ट करना / सूचना देना",
    "Urdu": "رپورٹ کرنا / مطلع کرنا",
    "Tamil": "அறிக்கை"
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

console.log(`Block 2: ${newVerbs.length} verbs`);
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
