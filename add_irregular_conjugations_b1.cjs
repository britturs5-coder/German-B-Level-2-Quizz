const fs = require('fs');
const path = require('path');

// Comprehensive database of irregular German verb stems
const irregularVerbs = {
  // Basic irregular verbs
  'biegen': { ich: 'biege', du: 'biegst', er: 'biegt', wir: 'biegen', ihr: 'biegt', sie: 'biegen' },
  'fahren': { ich: 'fahre', du: 'fährst', er: 'fährt', wir: 'fahren', ihr: 'fahrt', sie: 'fahren' },
  'geben': { ich: 'gebe', du: 'gibst', er: 'gibt', wir: 'geben', ihr: 'gebt', sie: 'geben' },
  'hängen': { ich: 'hänge', du: 'hängst', er: 'hängt', wir: 'hängen', ihr: 'hängt', sie: 'hängen' },
  'heben': { ich: 'hebe', du: 'hebst', er: 'hebt', wir: 'heben', ihr: 'hebt', sie: 'heben' },
  'lehnen': { ich: 'lehne', du: 'lehnst', er: 'lehnt', wir: 'lehnen', ihr: 'lehnt', sie: 'lehnen' },
  'machen': { ich: 'mache', du: 'machst', er: 'macht', wir: 'machen', ihr: 'macht', sie: 'machen' },
  'nehmen': { ich: 'nehme', du: 'nimmst', er: 'nimmt', wir: 'nehmen', ihr: 'nehmt', sie: 'nehmen' },
  'schreiben': { ich: 'schreibe', du: 'schreibst', er: 'schreibt', wir: 'schreiben', ihr: 'schreibt', sie: 'schreiben' },
  'bieten': { ich: 'biete', du: 'bietest', er: 'bietet', wir: 'bieten', ihr: 'bietet', sie: 'bieten' },
  'haben': { ich: 'habe', du: 'hast', er: 'hat', wir: 'haben', ihr: 'habt', sie: 'haben' },
  'kommen': { ich: 'komme', du: 'kommst', er: 'kommt', wir: 'kommen', ihr: 'kommt', sie: 'kommen' },
  'rufen': { ich: 'rufe', du: 'rufst', er: 'ruft', wir: 'rufen', ihr: 'ruft', sie: 'rufen' },
  'sehen': { ich: 'sehe', du: 'siehst', er: 'sieht', wir: 'sehen', ihr: 'seht', sie: 'sehen' },
  'sprechen': { ich: 'spreche', du: 'sprichst', er: 'spricht', wir: 'sprechen', ihr: 'sprecht', sie: 'sprechen' },
  'ziehen': { ich: 'ziehe', du: 'ziehst', er: 'zieht', wir: 'ziehen', ihr: 'zieht', sie: 'ziehen' },
  'fallen': { ich: 'falle', du: 'fällst', er: 'fällt', wir: 'fallen', ihr: 'fallt', sie: 'fallen' },
  'stehen': { ich: 'stehe', du: 'stehst', er: 'steht', wir: 'stehen', ihr: 'steht', sie: 'stehen' },
  'treten': { ich: 'trete', du: 'trittst', er: 'tritt', wir: 'treten', ihr: 'tretet', sie: 'treten' },
  'schließen': { ich: 'schließe', du: 'schließt', er: 'schließt', wir: 'schließen', ihr: 'schließt', sie: 'schließen' },
  'begegnen': { ich: 'begegne', du: 'begegnest', er: 'begegnet', wir: 'begegnen', ihr: 'begegnet', sie: 'begegnen' },
  'beginnen': { ich: 'beginne', du: 'beginnst', er: 'beginnt', wir: 'beginnen', ihr: 'beginnt', sie: 'beginnen' },
  'behalten': { ich: 'behalte', du: 'behältst', er: 'behält', wir: 'behalten', ihr: 'behaltet', sie: 'behalten' },
  'bekommen': { ich: 'bekomme', du: 'bekommst', er: 'bekommt', wir: 'bekommen', ihr: 'bekommt', sie: 'bekommen' },
  'beschreiben': { ich: 'beschreibe', du: 'beschreibst', er: 'beschreibt', wir: 'beschreiben', ihr: 'beschreibt', sie: 'beschreiben' },
  'besprechen': { ich: 'bespreche', du: 'besprichst', er: 'bespricht', wir: 'besprechen', ihr: 'besprecht', sie: 'besprechen' },
  'bestehen': { ich: 'bestehe', du: 'bestehst', er: 'besteht', wir: 'bestehen', ihr: 'besteht', sie: 'bestehen' },
  'betreten': { ich: 'betrete', du: 'betrittst', er: 'betritt', wir: 'betreten', ihr: 'betretet', sie: 'betreten' },
  'bewerben': { ich: 'bewerbe', du: 'bewirbst', er: 'bewirbt', wir: 'bewerben', ihr: 'bewerbt', sie: 'bewerben' },
  'beziehen': { ich: 'beziehe', du: 'beziehst', er: 'bezieht', wir: 'beziehen', ihr: 'bezieht', sie: 'beziehen' },
  'bitten': { ich: 'bitte', du: 'bittest', er: 'bittet', wir: 'bitten', ihr: 'bittet', sie: 'bitten' },
  'bleiben': { ich: 'bleibe', du: 'bleibst', er: 'bleibt', wir: 'bleiben', ihr: 'bleibt', sie: 'bleiben' },
  'brechen': { ich: 'breche', du: 'brichst', er: 'bricht', wir: 'brechen', ihr: 'brecht', sie: 'brechen' },
  'bringen': { ich: 'bringe', du: 'bringst', er: 'bringt', wir: 'bringen', ihr: 'bringt', sie: 'bringen' },
  'denken': { ich: 'denke', du: 'denkst', er: 'denkt', wir: 'denken', ihr: 'denkt', sie: 'denken' },
  'dürfen': { ich: 'darf', du: 'darfst', er: 'darf', wir: 'dürfen', ihr: 'dürft', sie: 'dürfen' },
  'empfangen': { ich: 'empfange', du: 'empfängst', er: 'empfängt', wir: 'empfangen', ihr: 'empfangt', sie: 'empfangen' },
  'empfehlen': { ich: 'empfehle', du: 'empfiehlst', er: 'empfiehlt', wir: 'empfehlen', ihr: 'empfehlt', sie: 'empfehlen' },
  'enthalten': { ich: 'enthalte', du: 'enthältst', er: 'enthält', wir: 'enthalten', ihr: 'enthaltet', sie: 'enthalten' },
  'entscheiden': { ich: 'entscheide', du: 'entscheidest', er: 'entscheidet', wir: 'entscheiden', ihr: 'entscheidet', sie: 'entscheiden' },
  'entstehen': { ich: 'entstehe', du: 'entstehst', er: 'entsteht', wir: 'entstehen', ihr: 'entsteht', sie: 'entstehen' },
  'erfahren': { ich: 'erfahre', du: 'erfährst', er: 'erfährt', wir: 'erfahren', ihr: 'erfahrt', sie: 'erfahren' },
  'erfinden': { ich: 'erfinde', du: 'erfindest', er: 'erfindet', wir: 'erfinden', ihr: 'erfindet', sie: 'erfinden' },
  'erhalten': { ich: 'erhalte', du: 'erhältst', er: 'erhält', wir: 'erhalten', ihr: 'erhaltet', sie: 'erhalten' },
  'erkennen': { ich: 'erkenne', du: 'erkennst', er: 'erkennt', wir: 'erkennen', ihr: 'erkennt', sie: 'erkennen' },
  'erscheinen': { ich: 'erscheine', du: 'erscheinst', er: 'erscheint', wir: 'erscheinen', ihr: 'erscheint', sie: 'erscheinen' },
  'essen': { ich: 'esse', du: 'isst', er: 'isst', wir: 'essen', ihr: 'esst', sie: 'essen' },
  'fangen': { ich: 'fange', du: 'fängst', er: 'fängt', wir: 'fangen', ihr: 'fangt', sie: 'fangen' },
  'finden': { ich: 'finde', du: 'findest', er: 'findet', wir: 'finden', ihr: 'findet', sie: 'finden' },
  'fliegen': { ich: 'fliege', du: 'fliegst', er: 'fliegt', wir: 'fliegen', ihr: 'fliegt', sie: 'fliegen' },
  'fließen': { ich: 'fließe', du: 'fließt', er: 'fließt', wir: 'fließen', ihr: 'fließt', sie: 'fließen' },
  'gehen': { ich: 'gehe', du: 'gehst', er: 'geht', wir: 'gehen', ihr: 'geht', sie: 'gehen' },
  'gelten': { ich: 'gelte', du: 'giltst', er: 'gilt', wir: 'gelten', ihr: 'geltet', sie: 'gelten' },
  'genießen': { ich: 'genieße', du: 'genießt', er: 'genießt', wir: 'genießen', ihr: 'genießt', sie: 'genießen' },
  'geschehen': { ich: 'geschehe', du: 'geschehst', er: 'geschieht', wir: 'geschehen', ihr: 'gescheht', sie: 'geschehen' },
  'gewinnen': { ich: 'gewinne', du: 'gewinnst', er: 'gewinnt', wir: 'gewinnen', ihr: 'gewinnt', sie: 'gewinnen' },
  'halten': { ich: 'halte', du: 'hältst', er: 'hält', wir: 'halten', ihr: 'haltet', sie: 'halten' },
  'hängen': { ich: 'hänge', du: 'hängst', er: 'hängt', wir: 'hängen', ihr: 'hängt', sie: 'hängen' },
  'heißen': { ich: 'heiße', du: 'heißt', er: 'heißt', wir: 'heißen', ihr: 'heißt', sie: 'heißen' },
  'helfen': { ich: 'helfe', du: 'hilfst', er: 'hilft', wir: 'helfen', ihr: 'helft', sie: 'helfen' },
  'kennen': { ich: 'kenne', du: 'kennst', er: 'kennt', wir: 'kennen', ihr: 'kennt', sie: 'kennen' },
  'können': { ich: 'kann', du: 'kannst', er: 'kann', wir: 'können', ihr: 'könnt', sie: 'können' },
  'laden': { ich: 'lade', du: 'lädst', er: 'lädt', wir: 'laden', ihr: 'ladet', sie: 'laden' },
  'lassen': { ich: 'lasse', du: 'lässt', er: 'lässt', wir: 'lassen', ihr: 'lasst', sie: 'lassen' },
  'laufen': { ich: 'laufe', du: 'läufst', er: 'läuft', wir: 'laufen', ihr: 'lauft', sie: 'laufen' },
  'leiden': { ich: 'leide', du: 'leidest', er: 'leidet', wir: 'leiden', ihr: 'leidet', sie: 'leiden' },
  'leihen': { ich: 'leihe', du: 'leihst', er: 'leiht', wir: 'leihen', ihr: 'leiht', sie: 'leihen' },
  'lesen': { ich: 'lese', du: 'liest', er: 'liest', wir: 'lesen', ihr: 'lest', sie: 'lesen' },
  'liegen': { ich: 'liege', du: 'liegst', er: 'liegt', wir: 'liegen', ihr: 'liegt', sie: 'liegen' },
  'lügen': { ich: 'lüge', du: 'lügst', er: 'lügt', wir: 'lügen', ihr: 'lügt', sie: 'lügen' },
  'messen': { ich: 'messe', du: 'misst', er: 'misst', wir: 'messen', ihr: 'messt', sie: 'messen' },
  'mögen': { ich: 'mag', du: 'magst', er: 'mag', wir: 'mögen', ihr: 'mögt', sie: 'mögen' },
  'müssen': { ich: 'muss', du: 'musst', er: 'muss', wir: 'müssen', ihr: 'müsst', sie: 'müssen' },
  'nennen': { ich: 'nenne', du: 'nennst', er: 'nennt', wir: 'nennen', ihr: 'nennt', sie: 'nennen' },
  'raten': { ich: 'rate', du: 'rätst', er: 'rät', wir: 'raten', ihr: 'ratet', sie: 'raten' },
  'reiten': { ich: 'reite', du: 'reitest', er: 'reitet', wir: 'reiten', ihr: 'reitet', sie: 'reiten' },
  'rennen': { ich: 'renne', du: 'rennst', er: 'rennt', wir: 'rennen', ihr: 'rennt', sie: 'rennen' },
  'riechen': { ich: 'rieche', du: 'riechst', er: 'riecht', wir: 'riechen', ihr: 'riecht', sie: 'riechen' },
  'scheinen': { ich: 'scheine', du: 'scheinst', er: 'scheint', wir: 'scheinen', ihr: 'scheint', sie: 'scheinen' },
  'schieben': { ich: 'schiebe', du: 'schiebst', er: 'schiebt', wir: 'schieben', ihr: 'schiebt', sie: 'schieben' },
  'schießen': { ich: 'schieße', du: 'schießt', er: 'schießt', wir: 'schießen', ihr: 'schießt', sie: 'schießen' },
  'schlafen': { ich: 'schlafe', du: 'schläfst', er: 'schläft', wir: 'schlafen', ihr: 'schlaft', sie: 'schlafen' },
  'schlagen': { ich: 'schlage', du: 'schlägst', er: 'schlägt', wir: 'schlagen', ihr: 'schlagt', sie: 'schlagen' },
  'schneiden': { ich: 'schneide', du: 'schneidest', er: 'schneidet', wir: 'schneiden', ihr: 'schneidet', sie: 'schneiden' },
  'schreien': { ich: 'schreie', du: 'schreist', er: 'schreit', wir: 'schreien', ihr: 'schreit', sie: 'schreien' },
  'schweigen': { ich: 'schweige', du: 'schweigst', er: 'schweigt', wir: 'schweigen', ihr: 'schweigt', sie: 'schweigen' },
  'schwimmen': { ich: 'schwimme', du: 'schwimmst', er: 'schwimmt', wir: 'schwimmen', ihr: 'schwimmt', sie: 'schwimmen' },
  'sein': { ich: 'bin', du: 'bist', er: 'ist', wir: 'sind', ihr: 'seid', sie: 'sind' },
  'singen': { ich: 'singe', du: 'singst', er: 'singt', wir: 'singen', ihr: 'singt', sie: 'singen' },
  'sinken': { ich: 'sinke', du: 'sinkst', er: 'sinkt', wir: 'sinken', ihr: 'sinkt', sie: 'sinken' },
  'sitzen': { ich: 'sitze', du: 'sitzt', er: 'sitzt', wir: 'sitzen', ihr: 'sitzt', sie: 'sitzen' },
  'sollen': { ich: 'soll', du: 'sollst', er: 'soll', wir: 'sollen', ihr: 'sollt', sie: 'sollen' },
  'spinnen': { ich: 'spinne', du: 'spinnst', er: 'spinnt', wir: 'spinnen', ihr: 'spinnt', sie: 'spinnen' },
  'springen': { ich: 'springe', du: 'springst', er: 'springt', wir: 'springen', ihr: 'springt', sie: 'springen' },
  'stechen': { ich: 'steche', du: 'stichst', er: 'sticht', wir: 'stechen', ihr: 'stecht', sie: 'stechen' },
  'stehlen': { ich: 'stehle', du: 'stiehlst', er: 'stiehlt', wir: 'stehlen', ihr: 'stehlt', sie: 'stehlen' },
  'steigen': { ich: 'steige', du: 'steigst', er: 'steigt', wir: 'steigen', ihr: 'steigt', sie: 'steigen' },
  'sterben': { ich: 'sterbe', du: 'stirbst', er: 'stirbt', wir: 'sterben', ihr: 'sterbt', sie: 'sterben' },
  'stoßen': { ich: 'stoße', du: 'stößt', er: 'stößt', wir: 'stoßen', ihr: 'stoßt', sie: 'stoßen' },
  'streiten': { ich: 'streite', du: 'streitest', er: 'streitet', wir: 'streiten', ihr: 'streitet', sie: 'streiten' },
  'tragen': { ich: 'trage', du: 'trägst', er: 'trägt', wir: 'tragen', ihr: 'tragt', sie: 'tragen' },
  'treffen': { ich: 'treffe', du: 'triffst', er: 'trifft', wir: 'treffen', ihr: 'trefft', sie: 'treffen' },
  'treiben': { ich: 'treibe', du: 'treibst', er: 'treibt', wir: 'treiben', ihr: 'treibt', sie: 'treiben' },
  'trinken': { ich: 'trinke', du: 'trinkst', er: 'trinkt', wir: 'trinken', ihr: 'trinkt', sie: 'trinken' },
  'tun': { ich: 'tue', du: 'tust', er: 'tut', wir: 'tun', ihr: 'tut', sie: 'tun' },
  'unterbrechen': { ich: 'unterbreche', du: 'unterbrichst', er: 'unterbricht', wir: 'unterbrechen', ihr: 'unterbrecht', sie: 'unterbrechen' },
  'unterhalten': { ich: 'unterhalte', du: 'unterhältst', er: 'unterhält', wir: 'unterhalten', ihr: 'unterhaltet', sie: 'unterhalten' },
  'unternehmen': { ich: 'unternehme', du: 'unternimmst', er: 'unternimmt', wir: 'unternehmen', ihr: 'unternehmt', sie: 'unternehmen' },
  'unterscheiden': { ich: 'unterscheide', du: 'unterscheidest', er: 'unterscheidet', wir: 'unterscheiden', ihr: 'unterscheidet', sie: 'unterscheiden' },
  'unterziehen': { ich: 'unterziehe', du: 'unterziehst', er: 'unterzieht', wir: 'unterziehen', ihr: 'unterzieht', sie: 'unterziehen' },
  'verbieten': { ich: 'verbiete', du: 'verbietest', er: 'verbietet', wir: 'verbieten', ihr: 'verbietet', sie: 'verbieten' },
  'verbinden': { ich: 'verbinde', du: 'verbindest', er: 'verbindet', wir: 'verbinden', ihr: 'verbindet', sie: 'verbinden' },
  'verbringen': { ich: 'verbringe', du: 'verbringst', er: 'verbringt', wir: 'verbringen', ihr: 'verbringt', sie: 'verbringen' },
  'vergessen': { ich: 'vergesse', du: 'vergisst', er: 'vergisst', wir: 'vergessen', ihr: 'vergesst', sie: 'vergessen' },
  'vergleichen': { ich: 'vergleiche', du: 'vergleichst', er: 'vergleicht', wir: 'vergleichen', ihr: 'vergleicht', sie: 'vergleichen' },
  'verhalten': { ich: 'verhalte', du: 'verhältst', er: 'verhält', wir: 'verhalten', ihr: 'verhaltet', sie: 'verhalten' },
  'verlassen': { ich: 'verlasse', du: 'verlässt', er: 'verlässt', wir: 'verlassen', ihr: 'verlasst', sie: 'verlassen' },
  'verlieren': { ich: 'verliere', du: 'verlierst', er: 'verliert', wir: 'verlieren', ihr: 'verliert', sie: 'verlieren' },
  'vermeiden': { ich: 'vermeide', du: 'vermeidest', er: 'vermeidet', wir: 'vermeiden', ihr: 'vermeidet', sie: 'vermeiden' },
  'verschieben': { ich: 'verschiebe', du: 'verschiebst', er: 'verschiebt', wir: 'verschieben', ihr: 'verschiebt', sie: 'verschieben' },
  'verschwinden': { ich: 'verschwinde', du: 'verschwindest', er: 'verschwindet', wir: 'verschwinden', ihr: 'verschwindet', sie: 'verschwinden' },
  'versprechen': { ich: 'verspreche', du: 'versprichst', er: 'verspricht', wir: 'versprechen', ihr: 'versprecht', sie: 'versprechen' },
  'verstehen': { ich: 'verstehe', du: 'verstehst', er: 'versteht', wir: 'verstehen', ihr: 'versteht', sie: 'verstehen' },
  'vertreten': { ich: 'vertrete', du: 'vertrittst', er: 'vertritt', wir: 'vertreten', ihr: 'vertretet', sie: 'vertreten' },
  'wachsen': { ich: 'wachse', du: 'wächst', er: 'wächst', wir: 'wachsen', ihr: 'wachst', sie: 'wachsen' },
  'waschen': { ich: 'wasche', du: 'wäschst', er: 'wäscht', wir: 'waschen', ihr: 'wascht', sie: 'waschen' },
  'werden': { ich: 'werde', du: 'wirst', er: 'wird', wir: 'werden', ihr: 'werdet', sie: 'werden' },
  'werfen': { ich: 'werfe', du: 'wirfst', er: 'wirft', wir: 'werfen', ihr: 'werft', sie: 'werfen' },
  'wiegen': { ich: 'wiege', du: 'wiegst', er: 'wiegt', wir: 'wiegen', ihr: 'wiegt', sie: 'wiegen' },
  'wissen': { ich: 'weiß', du: 'weißt', er: 'weiß', wir: 'wissen', ihr: 'wisst', sie: 'wissen' },
  'wollen': { ich: 'will', du: 'willst', er: 'will', wir: 'wollen', ihr: 'wollt', sie: 'wollen' },
  'ziehen': { ich: 'ziehe', du: 'ziehst', er: 'zieht', wir: 'ziehen', ihr: 'zieht', sie: 'ziehen' },
  'zwingen': { ich: 'zwinge', du: 'zwingst', er: 'zwingt', wir: 'zwingen', ihr: 'zwingt', sie: 'zwingen' }
};

// Function to find base verb by removing prefixes
function findBaseVerb(verb) {
  // Check if it's in the database directly
  if (irregularVerbs[verb]) return verb;

  // Separable prefixes
  const separablePrefixes = ['ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'her', 'hin', 'los', 'mit', 'nach', 'vor', 'weg', 'zu', 'zurück', 'zusammen', 'weiter', 'teil', 'durch', 'über', 'um', 'unter', 'wieder'];

  for (const prefix of separablePrefixes) {
    if (verb.startsWith(prefix)) {
      const baseVerb = verb.slice(prefix.length);
      if (irregularVerbs[baseVerb]) {
        return { base: baseVerb, prefix, separable: true };
      }
    }
  }

  // Non-separable prefixes
  const nonSeparablePrefixes = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer', 'hinter'];

  for (const prefix of nonSeparablePrefixes) {
    if (verb.startsWith(prefix)) {
      const baseVerb = verb.slice(prefix.length);
      if (irregularVerbs[baseVerb]) {
        return { base: baseVerb, prefix, separable: false };
      }
    }
  }

  return null;
}

// Function to conjugate a verb
function conjugateVerb(verb) {
  const info = findBaseVerb(verb);

  if (!info) return null;

  if (typeof info === 'string') {
    // Direct match
    const conj = irregularVerbs[info];
    return {
      ich: `ich ${conj.ich}`,
      du: `du ${conj.du}`,
      er_sie_es: `er/sie/es ${conj.er}`,
      wir: `wir ${conj.wir}`,
      ihr: `ihr ${conj.ihr}`,
      Sie_sie: `Sie/sie ${conj.sie}`
    };
  }

  // Verb with prefix
  const baseConj = irregularVerbs[info.base];

  if (info.separable) {
    // Separable: ich biege ab, du biegst ab, etc.
    return {
      ich: `ich ${baseConj.ich} ${info.prefix}`,
      du: `du ${baseConj.du} ${info.prefix}`,
      er_sie_es: `er/sie/es ${baseConj.er} ${info.prefix}`,
      wir: `wir ${baseConj.wir} ${info.prefix}`,
      ihr: `ihr ${baseConj.ihr} ${info.prefix}`,
      Sie_sie: `Sie/sie ${baseConj.sie} ${info.prefix}`
    };
  } else {
    // Non-separable: ich verbiete, du verbietest, etc.
    return {
      ich: `ich ${info.prefix}${baseConj.ich}`,
      du: `du ${info.prefix}${baseConj.du}`,
      er_sie_es: `er/sie/es ${info.prefix}${baseConj.er}`,
      wir: `wir ${info.prefix}${baseConj.wir}`,
      ihr: `ihr ${info.prefix}${baseConj.ihr}`,
      Sie_sie: `Sie/sie ${info.prefix}${baseConj.sie}`
    };
  }
}

// Read the irregularverbs.ts file
const filePath = path.join(__dirname, 'src', 'data', 'b1', 'irregularverbs.ts');
const content = fs.readFileSync(filePath, 'utf8');

// Parse and update
const lines = content.split('\n');
let result = [];
let currentVerb = null;
let inObject = false;
let objectIndent = '';
let bufferedLines = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Detect object start
  if (line.trim() === '{') {
    inObject = true;
    objectIndent = line.match(/^(\s+)/)?.[1] || '';
    bufferedLines = [line];
    continue;
  }

  // Collect lines in object
  if (inObject) {
    bufferedLines.push(line);

    // Extract deutsch field
    const deutschMatch = line.match(/deutsch:\s*'([^']+)'/);
    if (deutschMatch) {
      currentVerb = deutschMatch[1];
    }

    // Detect object end
    if (line.match(/^\s+},?\s*$/)) {
      inObject = false;

      // Check if conjugations already exist
      const hasConjugations = bufferedLines.some(l => l.includes('conjugations:'));

      if (!hasConjugations && currentVerb) {
        const conjugation = conjugateVerb(currentVerb);

        if (conjugation) {
          // Insert conjugations before the closing brace
          const lastLine = bufferedLines.pop();
          bufferedLines.push(`${objectIndent}  conjugations: {`);
          bufferedLines.push(`${objectIndent}    ich: '${conjugation.ich}',`);
          bufferedLines.push(`${objectIndent}    du: '${conjugation.du}',`);
          bufferedLines.push(`${objectIndent}    er_sie_es: '${conjugation.er_sie_es}',`);
          bufferedLines.push(`${objectIndent}    wir: '${conjugation.wir}',`);
          bufferedLines.push(`${objectIndent}    ihr: '${conjugation.ihr}',`);
          bufferedLines.push(`${objectIndent}    Sie_sie: '${conjugation.Sie_sie}'`);
          bufferedLines.push(`${objectIndent}  },`);
          bufferedLines.push(lastLine);
        } else {
          bufferedLines.push(line);
        }
      }

      result.push(...bufferedLines);
      bufferedLines = [];
      currentVerb = null;
      continue;
    }
  } else {
    result.push(line);
  }
}

// Write back
fs.writeFileSync(filePath, result.join('\n'), 'utf8');
console.log('✓ Successfully added conjugations to B1 irregular verbs');
