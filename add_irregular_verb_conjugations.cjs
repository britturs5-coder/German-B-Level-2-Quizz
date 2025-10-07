const fs = require('fs');
const path = require('path');

// Database of common irregular German verbs with their conjugations
const irregularVerbConjugations = {
  // Strong verbs with vowel changes
  'fahren': { ich: 'ich fahre', du: 'du fährst', er_sie_es: 'er/sie/es fährt', wir: 'wir fahren', ihr: 'ihr fahrt', Sie_sie: 'Sie/sie fahren' },
  'fallen': { ich: 'ich falle', du: 'du fällst', er_sie_es: 'er/sie/es fällt', wir: 'wir fallen', ihr: 'ihr fallt', Sie_sie: 'Sie/sie fallen' },
  'halten': { ich: 'ich halte', du: 'du hältst', er_sie_es: 'er/sie/es hält', wir: 'wir halten', ihr: 'ihr haltet', Sie_sie: 'Sie/sie halten' },
  'lassen': { ich: 'ich lasse', du: 'du lässt', er_sie_es: 'er/sie/es lässt', wir: 'wir lassen', ihr: 'ihr lasst', Sie_sie: 'Sie/sie lassen' },
  'laufen': { ich: 'ich laufe', du: 'du läufst', er_sie_es: 'er/sie/es läuft', wir: 'wir laufen', ihr: 'ihr lauft', Sie_sie: 'Sie/sie laufen' },
  'schlafen': { ich: 'ich schlafe', du: 'du schläfst', er_sie_es: 'er/sie/es schläft', wir: 'wir schlafen', ihr: 'ihr schlaft', Sie_sie: 'Sie/sie schlafen' },
  'tragen': { ich: 'ich trage', du: 'du trägst', er_sie_es: 'er/sie/es trägt', wir: 'wir tragen', ihr: 'ihr tragt', Sie_sie: 'Sie/sie tragen' },
  'waschen': { ich: 'ich wasche', du: 'du wäschst', er_sie_es: 'er/sie/es wäscht', wir: 'wir waschen', ihr: 'ihr wascht', Sie_sie: 'Sie/sie waschen' },

  // e -> i/ie changes
  'essen': { ich: 'ich esse', du: 'du isst', er_sie_es: 'er/sie/es isst', wir: 'wir essen', ihr: 'ihr esst', Sie_sie: 'Sie/sie essen' },
  'geben': { ich: 'ich gebe', du: 'du gibst', er_sie_es: 'er/sie/es gibt', wir: 'wir geben', ihr: 'ihr gebt', Sie_sie: 'Sie/sie geben' },
  'lesen': { ich: 'ich lese', du: 'du liest', er_sie_es: 'er/sie/es liest', wir: 'wir lesen', ihr: 'ihr lest', Sie_sie: 'Sie/sie lesen' },
  'nehmen': { ich: 'ich nehme', du: 'du nimmst', er_sie_es: 'er/sie/es nimmt', wir: 'wir nehmen', ihr: 'ihr nehmt', Sie_sie: 'Sie/sie nehmen' },
  'sehen': { ich: 'ich sehe', du: 'du siehst', er_sie_es: 'er/sie/es sieht', wir: 'wir sehen', ihr: 'ihr seht', Sie_sie: 'Sie/sie sehen' },
  'sprechen': { ich: 'ich spreche', du: 'du sprichst', er_sie_es: 'er/sie/es spricht', wir: 'wir sprechen', ihr: 'ihr sprecht', Sie_sie: 'Sie/sie sprechen' },
  'treffen': { ich: 'ich treffe', du: 'du triffst', er_sie_es: 'er/sie/es trifft', wir: 'wir treffen', ihr: 'ihr trefft', Sie_sie: 'Sie/sie treffen' },
  'vergessen': { ich: 'ich vergesse', du: 'du vergisst', er_sie_es: 'er/sie/es vergisst', wir: 'wir vergessen', ihr: 'ihr vergesst', Sie_sie: 'Sie/sie vergessen' },
  'helfen': { ich: 'ich helfe', du: 'du hilfst', er_sie_es: 'er/sie/es hilft', wir: 'wir helfen', ihr: 'ihr helft', Sie_sie: 'Sie/sie helfen' },
  'sterben': { ich: 'ich sterbe', du: 'du stirbst', er_sie_es: 'er/sie/es stirbt', wir: 'wir sterben', ihr: 'ihr sterbt', Sie_sie: 'Sie/sie sterben' },
  'werfen': { ich: 'ich werfe', du: 'du wirfst', er_sie_es: 'er/sie/es wirft', wir: 'wir werfen', ihr: 'ihr werft', Sie_sie: 'Sie/sie werfen' },

  // Common irregular verbs
  'haben': { ich: 'ich habe', du: 'du hast', er_sie_es: 'er/sie/es hat', wir: 'wir haben', ihr: 'ihr habt', Sie_sie: 'Sie/sie haben' },
  'sein': { ich: 'ich bin', du: 'du bist', er_sie_es: 'er/sie/es ist', wir: 'wir sind', ihr: 'ihr seid', Sie_sie: 'Sie/sie sind' },
  'werden': { ich: 'ich werde', du: 'du wirst', er_sie_es: 'er/sie/es wird', wir: 'wir werden', ihr: 'ihr werdet', Sie_sie: 'Sie/sie werden' },
  'wissen': { ich: 'ich weiß', du: 'du weißt', er_sie_es: 'er/sie/es weiß', wir: 'wir wissen', ihr: 'ihr wisst', Sie_sie: 'Sie/sie wissen' },

  // More irregular verbs
  'backen': { ich: 'ich backe', du: 'du bäckst', er_sie_es: 'er/sie/es bäckt', wir: 'wir backen', ihr: 'ihr backt', Sie_sie: 'Sie/sie backen' },
  'braten': { ich: 'ich brate', du: 'du brätst', er_sie_es: 'er/sie/es brät', wir: 'wir braten', ihr: 'ihr bratet', Sie_sie: 'Sie/sie braten' },
  'empfehlen': { ich: 'ich empfehle', du: 'du empfiehlst', er_sie_es: 'er/sie/es empfiehlt', wir: 'wir empfehlen', ihr: 'ihr empfehlt', Sie_sie: 'Sie/sie empfehlen' },
  'fangen': { ich: 'ich fange', du: 'du fängst', er_sie_es: 'er/sie/es fängt', wir: 'wir fangen', ihr: 'ihr fangt', Sie_sie: 'Sie/sie fangen' },
  'finden': { ich: 'ich finde', du: 'du findest', er_sie_es: 'er/sie/es findet', wir: 'wir finden', ihr: 'ihr findet', Sie_sie: 'Sie/sie finden' },
  'fliegen': { ich: 'ich fliege', du: 'du fliegst', er_sie_es: 'er/sie/es fliegt', wir: 'wir fliegen', ihr: 'ihr fliegt', Sie_sie: 'Sie/sie fliegen' },
  'gehen': { ich: 'ich gehe', du: 'du gehst', er_sie_es: 'er/sie/es geht', wir: 'wir gehen', ihr: 'ihr geht', Sie_sie: 'Sie/sie gehen' },
  'gewinnen': { ich: 'ich gewinne', du: 'du gewinnst', er_sie_es: 'er/sie/es gewinnt', wir: 'wir gewinnen', ihr: 'ihr gewinnt', Sie_sie: 'Sie/sie gewinnen' },
  'greifen': { ich: 'ich greife', du: 'du greifst', er_sie_es: 'er/sie/es greift', wir: 'wir greifen', ihr: 'ihr greift', Sie_sie: 'Sie/sie greifen' },
  'hängen': { ich: 'ich hänge', du: 'du hängst', er_sie_es: 'er/sie/es hängt', wir: 'wir hängen', ihr: 'ihr hängt', Sie_sie: 'Sie/sie hängen' },
  'heben': { ich: 'ich hebe', du: 'du hebst', er_sie_es: 'er/sie/es hebt', wir: 'wir heben', ihr: 'ihr hebt', Sie_sie: 'Sie/sie heben' },
  'heißen': { ich: 'ich heiße', du: 'du heißt', er_sie_es: 'er/sie/es heißt', wir: 'wir heißen', ihr: 'ihr heißt', Sie_sie: 'Sie/sie heißen' },
  'kommen': { ich: 'ich komme', du: 'du kommst', er_sie_es: 'er/sie/es kommt', wir: 'wir kommen', ihr: 'ihr kommt', Sie_sie: 'Sie/sie kommen' },
  'laden': { ich: 'ich lade', du: 'du lädst', er_sie_es: 'er/sie/es lädt', wir: 'wir laden', ihr: 'ihr ladet', Sie_sie: 'Sie/sie laden' },
  'liegen': { ich: 'ich liege', du: 'du liegst', er_sie_es: 'er/sie/es liegt', wir: 'wir liegen', ihr: 'ihr liegt', Sie_sie: 'Sie/sie liegen' },
  'rufen': { ich: 'ich rufe', du: 'du rufst', er_sie_es: 'er/sie/es ruft', wir: 'wir rufen', ihr: 'ihr ruft', Sie_sie: 'Sie/sie rufen' },
  'schlafen': { ich: 'ich schlafe', du: 'du schläfst', er_sie_es: 'er/sie/es schläft', wir: 'wir schlafen', ihr: 'ihr schlaft', Sie_sie: 'Sie/sie schlafen' },
  'schließen': { ich: 'ich schließe', du: 'du schließt', er_sie_es: 'er/sie/es schließt', wir: 'wir schließen', ihr: 'ihr schließt', Sie_sie: 'Sie/sie schließen' },
  'schreiben': { ich: 'ich schreibe', du: 'du schreibst', er_sie_es: 'er/sie/es schreibt', wir: 'wir schreiben', ihr: 'ihr schreibt', Sie_sie: 'Sie/sie schreiben' },
  'schwimmen': { ich: 'ich schwimme', du: 'du schwimmst', er_sie_es: 'er/sie/es schwimmt', wir: 'wir schwimmen', ihr: 'ihr schwimmt', Sie_sie: 'Sie/sie schwimmen' },
  'singen': { ich: 'ich singe', du: 'du singst', er_sie_es: 'er/sie/es singt', wir: 'wir singen', ihr: 'ihr singt', Sie_sie: 'Sie/sie singen' },
  'sitzen': { ich: 'ich sitze', du: 'du sitzt', er_sie_es: 'er/sie/es sitzt', wir: 'wir sitzen', ihr: 'ihr sitzt', Sie_sie: 'Sie/sie sitzen' },
  'stehen': { ich: 'ich stehe', du: 'du stehst', er_sie_es: 'er/sie/es steht', wir: 'wir stehen', ihr: 'ihr steht', Sie_sie: 'Sie/sie stehen' },
  'trinken': { ich: 'ich trinke', du: 'du trinkst', er_sie_es: 'er/sie/es trinkt', wir: 'wir trinken', ihr: 'ihr trinkt', Sie_sie: 'Sie/sie trinken' },
  'tun': { ich: 'ich tue', du: 'du tust', er_sie_es: 'er/sie/es tut', wir: 'wir tun', ihr: 'ihr tut', Sie_sie: 'Sie/sie tun' },
  'ziehen': { ich: 'ich ziehe', du: 'du ziehst', er_sie_es: 'er/sie/es zieht', wir: 'wir ziehen', ihr: 'ihr zieht', Sie_sie: 'Sie/sie ziehen' },

  // Verbs with prefixes - we'll handle these programmatically
};

// Function to get conjugation for a verb with separable prefix
function getConjugationWithPrefix(baseVerb, prefix, isReflexive = false) {
  const baseConj = irregularVerbConjugations[baseVerb];
  if (!baseConj) return null;

  const reflexivePronouns = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];

  return {
    ich: baseConj.ich.replace('ich ', `ich `) + (isReflexive ? ` ${reflexivePronouns[0]}` : '') + ` ${prefix}`,
    du: baseConj.du.replace('du ', `du `) + (isReflexive ? ` ${reflexivePronouns[1]}` : '') + ` ${prefix}`,
    er_sie_es: baseConj.er_sie_es.replace('er/sie/es ', `er/sie/es `) + (isReflexive ? ` ${reflexivePronouns[2]}` : '') + ` ${prefix}`,
    wir: baseConj.wir.replace('wir ', `wir `) + (isReflexive ? ` ${reflexivePronouns[3]}` : '') + ` ${prefix}`,
    ihr: baseConj.ihr.replace('ihr ', `ihr `) + (isReflexive ? ` ${reflexivePronouns[4]}` : '') + ` ${prefix}`,
    Sie_sie: baseConj.Sie_sie.replace('Sie/sie ', `Sie/sie `) + (isReflexive ? ` ${reflexivePronouns[5]}` : '') + ` ${prefix}`
  };
}

// Function to find conjugation for a verb
function findConjugation(verb) {
  // Direct match
  if (irregularVerbConjugations[verb]) {
    return irregularVerbConjugations[verb];
  }

  // Check for separable prefix verbs
  const separablePrefixes = ['ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'her', 'hin', 'los', 'mit', 'nach', 'vor', 'weg', 'zu', 'zurück'];

  for (const prefix of separablePrefixes) {
    if (verb.startsWith(prefix)) {
      const baseVerb = verb.slice(prefix.length);
      const conj = getConjugationWithPrefix(baseVerb, prefix);
      if (conj) return conj;
    }
  }

  // Check for non-separable prefix verbs (no change needed, conjugate like base verb)
  const nonSeparablePrefixes = ['be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer'];

  for (const prefix of nonSeparablePrefixes) {
    if (verb.startsWith(prefix)) {
      const baseVerb = verb.slice(prefix.length);
      if (irregularVerbConjugations[baseVerb]) {
        const baseConj = irregularVerbConjugations[baseVerb];
        return {
          ich: baseConj.ich.replace(baseVerb, verb),
          du: baseConj.du.replace(baseVerb, verb),
          er_sie_es: baseConj.er_sie_es.replace(baseVerb, verb),
          wir: baseConj.wir.replace(baseVerb, verb),
          ihr: baseConj.ihr.replace(baseVerb, verb),
          Sie_sie: baseConj.Sie_sie.replace(baseVerb, verb)
        };
      }
    }
  }

  return null;
}

// Read the file
const filePath = path.join(__dirname, 'src', 'data', 'b1', 'irregularverbs.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Parse the file to find verbs and add conjugations
const lines = content.split('\n');
let newContent = '';
let inVerbObject = false;
let currentVerb = '';
let verbIndent = '';

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Detect start of verb object
  if (line.match(/^\s+{$/)) {
    inVerbObject = true;
    verbIndent = line.match(/^(\s+)/)[1];
  }

  // Detect deutsch field
  if (inVerbObject && line.includes("deutsch: '")) {
    const match = line.match(/deutsch: '([^']+)'/);
    if (match) {
      currentVerb = match[1];
    }
  }

  // Detect end of verb object and add conjugations
  if (inVerbObject && line.match(/^\s+}[,]?$/)) {
    const conjugation = findConjugation(currentVerb);
    if (conjugation) {
      // Insert conjugations before closing brace
      const conjLines = [
        `${verbIndent}  conjugations: {`,
        `${verbIndent}    ich: '${conjugation.ich}',`,
        `${verbIndent}    du: '${conjugation.du}',`,
        `${verbIndent}    er_sie_es: '${conjugation.er_sie_es}',`,
        `${verbIndent}    wir: '${conjugation.wir}',`,
        `${verbIndent}    ihr: '${conjugation.ihr}',`,
        `${verbIndent}    Sie_sie: '${conjugation.Sie_sie}'`,
        `${verbIndent}  },`
      ];
      newContent += conjLines.join('\n') + '\n';
    }
    inVerbObject = false;
    currentVerb = '';
  }

  newContent += line + '\n';
}

// Write back to file
fs.writeFileSync(filePath, newContent.trimEnd() + '\n', 'utf8');
console.log('✓ Added conjugations to B1 irregular verbs');
