const fs = require('fs');
const path = require('path');

// Extended database with user-provided conjugations
const additionalVerbs = {
  'bleiben': { ich: 'bleibe', du: 'bleibst', er: 'bleibt', wir: 'bleiben', ihr: 'bleibt', sie: 'bleiben' },
  'blitzen': { ich: 'blitze', du: 'blitzt', er: 'blitzt', wir: 'blitzen', ihr: 'blitzt', sie: 'blitzen' },
  'blühen': { ich: 'blühe', du: 'blühst', er: 'blüht', wir: 'blühen', ihr: 'blüht', sie: 'blühen' },
  'bluten': { ich: 'blute', du: 'blutest', er: 'blutet', wir: 'bluten', ihr: 'blutet', sie: 'bluten' },
  'braten': { ich: 'brate', du: 'brätst', er: 'brät', wir: 'braten', ihr: 'bratet', sie: 'braten' },
  'brauchen': { ich: 'brauche', du: 'brauchst', er: 'braucht', wir: 'brauchen', ihr: 'braucht', sie: 'brauchen' },
  'brennen': { ich: 'brenne', du: 'brennst', er: 'brennt', wir: 'brennen', ihr: 'brennt', sie: 'brennen' },
  'dringen': { ich: 'dringe', du: 'dringst', er: 'dringt', wir: 'dringen', ihr: 'dringt', sie: 'dringen' },
  'empfangen': { ich: 'empfange', du: 'empfängst', er: 'empfängt', wir: 'empfangen', ihr: 'empfangt', sie: 'empfangen' },
  'empfehlen': { ich: 'empfehle', du: 'empfiehlst', er: 'empfiehlt', wir: 'empfehlen', ihr: 'empfehlt', sie: 'empfehlen' },
  'essen': { ich: 'esse', du: 'isst', er: 'isst', wir: 'essen', ihr: 'esst', sie: 'essen' },
  'fressen': { ich: 'fresse', du: 'frisst', er: 'frisst', wir: 'fressen', ihr: 'fresst', sie: 'fressen' },
  'frieren': { ich: 'friere', du: 'frierst', er: 'friert', wir: 'frieren', ihr: 'friert', sie: 'frieren' },
  'gebären': { ich: 'gebäre', du: 'gebärst', er: 'gebärt', wir: 'gebären', ihr: 'gebärt', sie: 'gebären' },
  'gelingen': { ich: 'gelinge', du: 'gelingst', er: 'gelingt', wir: 'gelingen', ihr: 'gelingt', sie: 'gelingen' },
  'gelten': { ich: 'gelte', du: 'giltst', er: 'gilt', wir: 'gelten', ihr: 'geltet', sie: 'gelten' },
  'genesen': { ich: 'genese', du: 'genest', er: 'genest', wir: 'genesen', ihr: 'genest', sie: 'genesen' },
  'geschehen': { ich: 'geschehe', du: 'geschehst', er: 'geschieht', wir: 'geschehen', ihr: 'gescheht', sie: 'geschehen' },
  'gewinnen': { ich: 'gewinne', du: 'gewinnst', er: 'gewinnt', wir: 'gewinnen', ihr: 'gewinnt', sie: 'gewinnen' },
  'gießen': { ich: 'gieße', du: 'gießt', er: 'gießt', wir: 'gießen', ihr: 'gießt', sie: 'gießen' },
  'graben': { ich: 'grabe', du: 'gräbst', er: 'gräbt', wir: 'graben', ihr: 'grabt', sie: 'graben' },
  'greifen': { ich: 'greife', du: 'greifst', er: 'greift', wir: 'greifen', ihr: 'greift', sie: 'greifen' },
  'hängen': { ich: 'hänge', du: 'hängst', er: 'hängt', wir: 'hängen', ihr: 'hängt', sie: 'hängen' },
  'hauen': { ich: 'haue', du: 'haust', er: 'haut', wir: 'hauen', ihr: 'haut', sie: 'hauen' },
  'heben': { ich: 'hebe', du: 'hebst', er: 'hebt', wir: 'heben', ihr: 'hebt', sie: 'heben' },
  'heißen': { ich: 'heiße', du: 'heißt', er: 'heißt', wir: 'heißen', ihr: 'heißt', sie: 'heißen' },
  'helfen': { ich: 'helfe', du: 'hilfst', er: 'hilft', wir: 'helfen', ihr: 'helft', sie: 'helfen' },
  'kennen': { ich: 'kenne', du: 'kennst', er: 'kennt', wir: 'kennen', ihr: 'kennt', sie: 'kennen' },
  'klingen': { ich: 'klinge', du: 'klingst', er: 'klingt', wir: 'klingen', ihr: 'klingt', sie: 'klingen' },
  'kneifen': { ich: 'kneife', du: 'kneifst', er: 'kneift', wir: 'kneifen', ihr: 'kneift', sie: 'kneifen' },
  'kriechen': { ich: 'krieche', du: 'kriechst', er: 'kriecht', wir: 'kriechen', ihr: 'kriecht', sie: 'kriechen' },
  'laden': { ich: 'lade', du: 'lädst', er: 'lädt', wir: 'laden', ihr: 'ladet', sie: 'laden' },
  'lassen': { ich: 'lasse', du: 'lässt', er: 'lässt', wir: 'lassen', ihr: 'lasst', sie: 'lassen' },
  'laufen': { ich: 'laufe', du: 'läufst', er: 'läuft', wir: 'laufen', ihr: 'lauft', sie: 'laufen' },
  'leiden': { ich: 'leide', du: 'leidest', er: 'leidet', wir: 'leiden', ihr: 'leidet', sie: 'leiden' },
  'leihen': { ich: 'leihe', du: 'leihst', er: 'leiht', wir: 'leihen', ihr: 'leiht', sie: 'leihen' },
  'lesen': { ich: 'lese', du: 'liest', er: 'liest', wir: 'lesen', ihr: 'lest', sie: 'lesen' },
  'liegen': { ich: 'liege', du: 'liegst', er: 'liegt', wir: 'liegen', ihr: 'liegt', sie: 'liegen' },
  'lügen': { ich: 'lüge', du: 'lügst', er: 'lügt', wir: 'lügen', ihr: 'lügt', sie: 'lügen' },
  'meiden': { ich: 'meide', du: 'meidest', er: 'meidet', wir: 'meiden', ihr: 'meidet', sie: 'meiden' },
  'messen': { ich: 'messe', du: 'misst', er: 'misst', wir: 'messen', ihr: 'messt', sie: 'messen' },
  'nennen': { ich: 'nenne', du: 'nennst', er: 'nennt', wir: 'nennen', ihr: 'nennt', sie: 'nennen' },
  'pfeifen': { ich: 'pfeife', du: 'pfeifst', er: 'pfeift', wir: 'pfeifen', ihr: 'pfeift', sie: 'pfeifen' },
  'preisen': { ich: 'preise', du: 'preist', er: 'preist', wir: 'preisen', ihr: 'preist', sie: 'preisen' },
  'quellen': { ich: 'quelle', du: 'quillst', er: 'quillt', wir: 'quellen', ihr: 'quellt', sie: 'quellen' },
  'raten': { ich: 'rate', du: 'rätst', er: 'rät', wir: 'raten', ihr: 'ratet', sie: 'raten' },
  'reiben': { ich: 'reibe', du: 'reibst', er: 'reibt', wir: 'reiben', ihr: 'reibt', sie: 'reiben' },
  'reißen': { ich: 'reiße', du: 'reißt', er: 'reißt', wir: 'reißen', ihr: 'reißt', sie: 'reißen' },
  'reiten': { ich: 'reite', du: 'reitest', er: 'reitet', wir: 'reiten', ihr: 'reitet', sie: 'reiten' },
  'rennen': { ich: 'renne', du: 'rennst', er: 'rennt', wir: 'rennen', ihr: 'rennt', sie: 'rennen' },
  'riechen': { ich: 'rieche', du: 'riechst', er: 'riecht', wir: 'riechen', ihr: 'riecht', sie: 'riechen' },
  'ringen': { ich: 'ringe', du: 'ringst', er: 'ringt', wir: 'ringen', ihr: 'ringt', sie: 'ringen' },
  'rinnen': { ich: 'rinne', du: 'rinnst', er: 'rinnt', wir: 'rinnen', ihr: 'rinnt', sie: 'rinnen' },
  'rufen': { ich: 'rufe', du: 'rufst', er: 'ruft', wir: 'rufen', ihr: 'ruft', sie: 'rufen' },
  'saufen': { ich: 'saufe', du: 'säufst', er: 'säuft', wir: 'saufen', ihr: 'sauft', sie: 'saufen' },
  'saugen': { ich: 'sauge', du: 'saugst', er: 'saugt', wir: 'saugen', ihr: 'saugt', sie: 'saugen' },
  'schaffen': { ich: 'schaffe', du: 'schaffst', er: 'schafft', wir: 'schaffen', ihr: 'schafft', sie: 'schaffen' },
  'scheiden': { ich: 'scheide', du: 'scheidest', er: 'scheidet', wir: 'scheiden', ihr: 'scheidet', sie: 'scheiden' },
  'scheinen': { ich: 'scheine', du: 'scheinst', er: 'scheint', wir: 'scheinen', ihr: 'scheint', sie: 'scheinen' },
  'scheißen': { ich: 'scheiße', du: 'scheißt', er: 'scheißt', wir: 'scheißen', ihr: 'scheißt', sie: 'scheißen' },
  'schelten': { ich: 'schelte', du: 'schiltst', er: 'schilt', wir: 'schelten', ihr: 'scheltet', sie: 'schelten' },
  'scheren': { ich: 'schere', du: 'scherst', er: 'schert', wir: 'scheren', ihr: 'schert', sie: 'scheren' },
  'schieben': { ich: 'schiebe', du: 'schiebst', er: 'schiebt', wir: 'schieben', ihr: 'schiebt', sie: 'schieben' },
  'schießen': { ich: 'schieße', du: 'schießt', er: 'schießt', wir: 'schießen', ihr: 'schießt', sie: 'schießen' },
  'schlafen': { ich: 'schlafe', du: 'schläfst', er: 'schläft', wir: 'schlafen', ihr: 'schlaft', sie: 'schlafen' },
  'schlagen': { ich: 'schlage', du: 'schlägst', er: 'schlägt', wir: 'schlagen', ihr: 'schlagt', sie: 'schlagen' },
  'schleichen': { ich: 'schleiche', du: 'schleichst', er: 'schleicht', wir: 'schleichen', ihr: 'schleicht', sie: 'schleichen' },
  'schleifen': { ich: 'schleife', du: 'schleifst', er: 'schleift', wir: 'schleifen', ihr: 'schleift', sie: 'schleifen' },
  'schließen': { ich: 'schließe', du: 'schließt', er: 'schließt', wir: 'schließen', ihr: 'schließt', sie: 'schließen' },
  'schlingen': { ich: 'schlinge', du: 'schlingst', er: 'schlingt', wir: 'schlingen', ihr: 'schlingt', sie: 'schlingen' },
  'schmeißen': { ich: 'schmeiße', du: 'schmeißt', er: 'schmeißt', wir: 'schmeißen', ihr: 'schmeißt', sie: 'schmeißen' },
  'schmelzen': { ich: 'schmelze', du: 'schmilzt', er: 'schmilzt', wir: 'schmelzen', ihr: 'schmelzt', sie: 'schmelzen' },
  'schneiden': { ich: 'schneide', du: 'schneidest', er: 'schneidet', wir: 'schneiden', ihr: 'schneidet', sie: 'schneiden' },
  'schreiben': { ich: 'schreibe', du: 'schreibst', er: 'schreibt', wir: 'schreiben', ihr: 'schreibt', sie: 'schreiben' },
  'schreien': { ich: 'schreie', du: 'schreist', er: 'schreit', wir: 'schreien', ihr: 'schreit', sie: 'schreien' },
  'schreiten': { ich: 'schreite', du: 'schreitest', er: 'schreitet', wir: 'schreiten', ihr: 'schreitet', sie: 'schreiten' },
  'schweigen': { ich: 'schweige', du: 'schweigst', er: 'schweigt', wir: 'schweigen', ihr: 'schweigt', sie: 'schweigen' },
  'schwellen': { ich: 'schwelle', du: 'schwillst', er: 'schwillt', wir: 'schwellen', ihr: 'schwellt', sie: 'schwellen' },
  'schwimmen': { ich: 'schwimme', du: 'schwimmst', er: 'schwimmt', wir: 'schwimmen', ihr: 'schwimmt', sie: 'schwimmen' },
  'schwinden': { ich: 'schwinde', du: 'schwindest', er: 'schwindet', wir: 'schwinden', ihr: 'schwindet', sie: 'schwinden' },
  'schwingen': { ich: 'schwinge', du: 'schwingst', er: 'schwingt', wir: 'schwingen', ihr: 'schwingt', sie: 'schwingen' },
  'schwören': { ich: 'schwöre', du: 'schwörst', er: 'schwört', wir: 'schwören', ihr: 'schwört', sie: 'schwören' },
  'sehen': { ich: 'sehe', du: 'siehst', er: 'sieht', wir: 'sehen', ihr: 'seht', sie: 'sehen' },
  'sein': { ich: 'bin', du: 'bist', er: 'ist', wir: 'sind', ihr: 'seid', sie: 'sind' },
  'senden': { ich: 'sende', du: 'sendest', er: 'sendet', wir: 'senden', ihr: 'sendet', sie: 'senden' },
  'singen': { ich: 'singe', du: 'singst', er: 'singt', wir: 'singen', ihr: 'singt', sie: 'singen' },
  'sinken': { ich: 'sinke', du: 'sinkst', er: 'sinkt', wir: 'sinken', ihr: 'sinkt', sie: 'sinken' },
  'sinnen': { ich: 'sinne', du: 'sinnst', er: 'sinnt', wir: 'sinnen', ihr: 'sinnt', sie: 'sinnen' },
  'sitzen': { ich: 'sitze', du: 'sitzt', er: 'sitzt', wir: 'sitzen', ihr: 'sitzt', sie: 'sitzen' },
  'spalten': { ich: 'spalte', du: 'spaltest', er: 'spaltet', wir: 'spalten', ihr: 'spaltet', sie: 'spalten' },
  'speien': { ich: 'speie', du: 'speist', er: 'speit', wir: 'speien', ihr: 'speit', sie: 'speien' },
  'spinnen': { ich: 'spinne', du: 'spinnst', er: 'spinnt', wir: 'spinnen', ihr: 'spinnt', sie: 'spinnen' },
  'sprechen': { ich: 'spreche', du: 'sprichst', er: 'spricht', wir: 'sprechen', ihr: 'sprecht', sie: 'sprechen' },
  'sprießen': { ich: 'sprieße', du: 'sprießt', er: 'sprießt', wir: 'sprießen', ihr: 'sprießt', sie: 'sprießen' },
  'springen': { ich: 'springe', du: 'springst', er: 'springt', wir: 'springen', ihr: 'springt', sie: 'springen' },
  'stechen': { ich: 'steche', du: 'stichst', er: 'sticht', wir: 'stechen', ihr: 'stecht', sie: 'stechen' },
  'stecken': { ich: 'stecke', du: 'steckst', er: 'steckt', wir: 'stecken', ihr: 'steckt', sie: 'stecken' },
  'stehen': { ich: 'stehe', du: 'stehst', er: 'steht', wir: 'stehen', ihr: 'steht', sie: 'stehen' },
  'stehlen': { ich: 'stehle', du: 'stiehlst', er: 'stiehlt', wir: 'stehlen', ihr: 'stehlt', sie: 'stehlen' },
  'steigen': { ich: 'steige', du: 'steigst', er: 'steigt', wir: 'steigen', ihr: 'steigt', sie: 'steigen' },
  'sterben': { ich: 'sterbe', du: 'stirbst', er: 'stirbt', wir: 'sterben', ihr: 'sterbt', sie: 'sterben' },
  'stinken': { ich: 'stinke', du: 'stinkst', er: 'stinkt', wir: 'stinken', ihr: 'stinkt', sie: 'stinken' },
  'stoßen': { ich: 'stoße', du: 'stößt', er: 'stößt', wir: 'stoßen', ihr: 'stoßt', sie: 'stoßen' },
  'streichen': { ich: 'streiche', du: 'streichst', er: 'streicht', wir: 'streichen', ihr: 'streicht', sie: 'streichen' },
  'streiten': { ich: 'streite', du: 'streitest', er: 'streitet', wir: 'streiten', ihr: 'streitet', sie: 'streiten' },
  'tragen': { ich: 'trage', du: 'trägst', er: 'trägt', wir: 'tragen', ihr: 'tragt', sie: 'tragen' },
  'treffen': { ich: 'treffe', du: 'triffst', er: 'trifft', wir: 'treffen', ihr: 'trefft', sie: 'treffen' },
  'treiben': { ich: 'treibe', du: 'treibst', er: 'treibt', wir: 'treiben', ihr: 'treibt', sie: 'treiben' },
  'treten': { ich: 'trete', du: 'trittst', er: 'tritt', wir: 'treten', ihr: 'tretet', sie: 'treten' },
  'triefen': { ich: 'triefe', du: 'triefst', er: 'trieft', wir: 'triefen', ihr: 'trieft', sie: 'triefen' },
  'trinken': { ich: 'trinke', du: 'trinkst', er: 'trinkt', wir: 'trinken', ihr: 'trinkt', sie: 'trinken' },
  'trügen': { ich: 'trüge', du: 'trügst', er: 'trügt', wir: 'trügen', ihr: 'trügt', sie: 'trügen' },
  'tun': { ich: 'tue', du: 'tust', er: 'tut', wir: 'tun', ihr: 'tut', sie: 'tun' },
  'verderben': { ich: 'verderbe', du: 'verdirbst', er: 'verdirbt', wir: 'verderben', ihr: 'verderbt', sie: 'verderben' },
  'verdrießen': { ich: 'verdrieße', du: 'verdrießt', er: 'verdrießt', wir: 'verdrießen', ihr: 'verdrießt', sie: 'verdrießen' },
  'vergessen': { ich: 'vergesse', du: 'vergisst', er: 'vergisst', wir: 'vergessen', ihr: 'vergesst', sie: 'vergessen' },
  'verlieren': { ich: 'verliere', du: 'verlierst', er: 'verliert', wir: 'verlieren', ihr: 'verliert', sie: 'verlieren' },
  'verzeihen': { ich: 'verzeihe', du: 'verzeihst', er: 'verzeiht', wir: 'verzeihen', ihr: 'verzeiht', sie: 'verzeihen' },
  'wachsen': { ich: 'wachse', du: 'wächst', er: 'wächst', wir: 'wachsen', ihr: 'wachst', sie: 'wachsen' },
  'waschen': { ich: 'wasche', du: 'wäschst', er: 'wäscht', wir: 'waschen', ihr: 'wascht', sie: 'waschen' },
  'weben': { ich: 'webe', du: 'webst', er: 'webt', wir: 'weben', ihr: 'webt', sie: 'weben' },
  'weichen': { ich: 'weiche', du: 'weichst', er: 'weicht', wir: 'weichen', ihr: 'weicht', sie: 'weichen' },
  'weisen': { ich: 'weise', du: 'weist', er: 'weist', wir: 'weisen', ihr: 'weist', sie: 'weisen' },
  'wenden': { ich: 'wende', du: 'wendest', er: 'wendet', wir: 'wenden', ihr: 'wendet', sie: 'wenden' },
  'werben': { ich: 'werbe', du: 'wirbst', er: 'wirbt', wir: 'werben', ihr: 'werbt', sie: 'werben' },
  'werden': { ich: 'werde', du: 'wirst', er: 'wird', wir: 'werden', ihr: 'werdet', sie: 'werden' },
  'werfen': { ich: 'werfe', du: 'wirfst', er: 'wirft', wir: 'werfen', ihr: 'werft', sie: 'werfen' },
  'wiegen': { ich: 'wiege', du: 'wiegst', er: 'wiegt', wir: 'wiegen', ihr: 'wiegt', sie: 'wiegen' },
  'winden': { ich: 'winde', du: 'windest', er: 'windet', wir: 'winden', ihr: 'windet', sie: 'winden' },
  'winken': { ich: 'winke', du: 'winkst', er: 'winkt', wir: 'winken', ihr: 'winkt', sie: 'winken' },
  'wissen': { ich: 'weiß', du: 'weißt', er: 'weiß', wir: 'wissen', ihr: 'wisst', sie: 'wissen' },
  'wringen': { ich: 'wringe', du: 'wringst', er: 'wringt', wir: 'wringen', ihr: 'wringt', sie: 'wringen' },
  'zeihen': { ich: 'zeihe', du: 'zeihst', er: 'zeiht', wir: 'zeihen', ihr: 'zeiht', sie: 'zeihen' },
  'ziehen': { ich: 'ziehe', du: 'ziehst', er: 'zieht', wir: 'ziehen', ihr: 'zieht', sie: 'ziehen' },
  'zwingen': { ich: 'zwinge', du: 'zwingst', er: 'zwingt', wir: 'zwingen', ihr: 'zwingt', sie: 'zwingen' }
};

// Read and parse the file
const filePath = path.join(__dirname, 'src', 'data', 'b1', 'irregularverbs.ts');
let content = fs.readFileSync(filePath, 'utf8');

// For each verb without conjugations, add them
let updated = 0;

Object.keys(additionalVerbs).forEach(verb => {
  const pattern = new RegExp(
    `(deutsch: '${verb}',\\s*[\\s\\S]*?tamil: '[^']*')(?!,\\s*conjugations:)`,
    'g'
  );

  if (pattern.test(content)) {
    content = content.replace(pattern, (match) => {
      const conjugation = additionalVerbs[verb];
      updated++;
      return `${match},\n    conjugations: {\n` +
        `      ich: 'ich ${conjugation.ich}',\n` +
        `      du: 'du ${conjugation.du}',\n` +
        `      er_sie_es: 'er/sie/es ${conjugation.er}',\n` +
        `      wir: 'wir ${conjugation.wir}',\n` +
        `      ihr: 'ihr ${conjugation.ihr}',\n` +
        `      Sie_sie: 'Sie/sie ${conjugation.sie}'\n` +
        `    }`;
    });
  }
});

// Also handle verbs with prefixes
const separablePrefixes = ['ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'her', 'hin', 'los', 'mit', 'nach', 'vor', 'weg', 'zu', 'zurück', 'zusammen', 'weiter', 'teil', 'durch', 'über', 'um', 'unter', 'wieder'];
const nonSeparablePrefixes = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer', 'hinter'];

// Find all verbs in file that don't have conjugations yet
const verbMatches = content.matchAll(/deutsch: '([^']+)',[\s\S]*?tamil: '[^']*'(?!,\s*conjugations:)/g);

for (const match of verbMatches) {
  const verbName = match[1];
  let baseVerb = null;
  let prefix = null;
  let isSeparable = false;

  // Check for separable prefix
  for (const pre of separablePrefixes) {
    if (verbName.startsWith(pre)) {
      const base = verbName.slice(pre.length);
      if (additionalVerbs[base]) {
        baseVerb = base;
        prefix = pre;
        isSeparable = true;
        break;
      }
    }
  }

  // Check for non-separable prefix
  if (!baseVerb) {
    for (const pre of nonSeparablePrefixes) {
      if (verbName.startsWith(pre)) {
        const base = verbName.slice(pre.length);
        if (additionalVerbs[base]) {
          baseVerb = base;
          prefix = pre;
          isSeparable = false;
          break;
        }
      }
    }
  }

  if (baseVerb && prefix) {
    const baseConj = additionalVerbs[baseVerb];
    let conjugation;

    if (isSeparable) {
      conjugation = {
        ich: `ich ${baseConj.ich} ${prefix}`,
        du: `du ${baseConj.du} ${prefix}`,
        er_sie_es: `er/sie/es ${baseConj.er} ${prefix}`,
        wir: `wir ${baseConj.wir} ${prefix}`,
        ihr: `ihr ${baseConj.ihr} ${prefix}`,
        Sie_sie: `Sie/sie ${baseConj.sie} ${prefix}`
      };
    } else {
      conjugation = {
        ich: `ich ${prefix}${baseConj.ich}`,
        du: `du ${prefix}${baseConj.du}`,
        er_sie_es: `er/sie/es ${prefix}${baseConj.er}`,
        wir: `wir ${prefix}${baseConj.wir}`,
        ihr: `ihr ${prefix}${baseConj.ihr}`,
        Sie_sie: `Sie/sie ${prefix}${baseConj.sie}`
      };
    }

    const pattern = new RegExp(
      `(deutsch: '${verbName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}',\\s*[\\s\\S]*?tamil: '[^']*')(?!,\\s*conjugations:)`,
      'g'
    );

    content = content.replace(pattern, (match) => {
      updated++;
      return `${match},\n    conjugations: {\n` +
        `      ich: '${conjugation.ich}',\n` +
        `      du: '${conjugation.du}',\n` +
        `      er_sie_es: '${conjugation.er_sie_es}',\n` +
        `      wir: '${conjugation.wir}',\n` +
        `      ihr: '${conjugation.ihr}',\n` +
        `      Sie_sie: '${conjugation.Sie_sie}'\n` +
        `    }`;
    });
  }
}

fs.writeFileSync(filePath, content, 'utf8');
console.log(`✓ Successfully added ${updated} more conjugations to B1 irregular verbs`);
