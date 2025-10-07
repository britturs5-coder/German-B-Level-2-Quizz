const fs = require('fs');
const path = require('path');

// NON-separable prefixes (these stay attached!)
const nonSeparablePrefixes = [
  'be', 'emp', 'ent', 'er', 'ge', 'miss', 'ver', 'zer',
  'hinter'
];

// Separable prefixes
const separablePrefixes = [
  'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'her', 'hin', 'los',
  'mit', 'nach', 'vor', 'weg', 'zu', 'zurück', 'zusammen', 'weiter',
  'teil', 'durch', 'über', 'um', 'unter', 'wieder'
];

// Verbs that look separable but are NOT (they stay together)
const notSeparableVerbs = [
  'ablehnen', 'vereinbaren', 'überlegen', 'unterscheiden',
  'unterhalten', 'wiederholen', 'durchsuchen', 'umgeben'
];

function conjugateRegular(infinitive) {
  let stem = infinitive;
  let prefix = null;
  let isSeparable = false;

  // First check if it's in the exception list
  if (notSeparableVerbs.includes(infinitive)) {
    isSeparable = false;
  } else {
    // Check for non-separable prefix first
    for (const pre of nonSeparablePrefixes) {
      if (infinitive.startsWith(pre)) {
        isSeparable = false;
        break;
      }
    }

    // If not non-separable, check for separable prefix
    if (isSeparable === false && !nonSeparablePrefixes.some(p => infinitive.startsWith(p))) {
      for (const pre of separablePrefixes) {
        if (infinitive.startsWith(pre)) {
          const rest = infinitive.slice(pre.length);
          if (rest.length > 0) {
            prefix = pre;
            stem = rest;
            isSeparable = true;
            break;
          }
        }
      }
    }
  }

  // Get the stem for conjugation
  let conjugationStem = infinitive;
  if (isSeparable && stem) {
    conjugationStem = stem;
  }

  // Remove -en or -n ending
  let verbStem = conjugationStem;
  if (verbStem.endsWith('en')) {
    verbStem = verbStem.slice(0, -2);
  } else if (verbStem.endsWith('n')) {
    verbStem = verbStem.slice(0, -1);
  }

  // Check if we need extra 'e'
  const needsE = verbStem.endsWith('t') || verbStem.endsWith('d') ||
                 verbStem.endsWith('tm') || verbStem.endsWith('chn') ||
                 verbStem.endsWith('ffn') || verbStem.endsWith('gn');

  let ich, du, er, wir, ihr, sie;

  if (isSeparable && prefix) {
    // Separable verb
    ich = `ich ${verbStem}e ${prefix}`;
    du = needsE ? `du ${verbStem}est ${prefix}` : `du ${verbStem}st ${prefix}`;
    er = needsE ? `er/sie/es ${verbStem}et ${prefix}` : `er/sie/es ${verbStem}t ${prefix}`;
    wir = `wir ${verbStem}en ${prefix}`;
    ihr = needsE ? `ihr ${verbStem}et ${prefix}` : `ihr ${verbStem}t ${prefix}`;
    sie = `Sie/sie ${verbStem}en ${prefix}`;
  } else {
    // Non-separable verb - use full infinitive stem
    let fullStem = infinitive;
    if (fullStem.endsWith('en')) {
      fullStem = fullStem.slice(0, -2);
    } else if (fullStem.endsWith('n')) {
      fullStem = fullStem.slice(0, -1);
    }

    ich = `ich ${fullStem}e`;
    du = needsE ? `du ${fullStem}est` : `du ${fullStem}st`;
    er = needsE ? `er/sie/es ${fullStem}et` : `er/sie/es ${fullStem}t`;
    wir = `wir ${fullStem}en`;
    ihr = needsE ? `ihr ${fullStem}et` : `ihr ${fullStem}t`;
    sie = `Sie/sie ${fullStem}en`;
  }

  return { ich, du, er_sie_es: er, wir, ihr, Sie_sie: sie };
}

const filePath = path.join(__dirname, 'src', 'data', 'b1', 'regularverbs.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Remove existing conjugations first
content = content.replace(/,\n    conjugations: \{[^}]+\}/g, '');

// Find all verbs
const verbMatches = [...content.matchAll(/deutsch: '([^']+)',[\s\S]*?tamil: '[^']*'/g)];

let updated = 0;

verbMatches.forEach(match => {
  const fullMatch = match[0];
  const verbName = match[1];

  const conjugations = conjugateRegular(verbName);

  const newContent = fullMatch + `,\n    conjugations: {\n` +
    `      ich: '${conjugations.ich}',\n` +
    `      du: '${conjugations.du}',\n` +
    `      er_sie_es: '${conjugations.er_sie_es}',\n` +
    `      wir: '${conjugations.wir}',\n` +
    `      ihr: '${conjugations.ihr}',\n` +
    `      Sie_sie: '${conjugations.Sie_sie}'\n` +
    `    }`;

  content = content.replace(fullMatch, newContent);
  updated++;
});

fs.writeFileSync(filePath, content, 'utf8');
console.log(`✓ Successfully fixed conjugations for ${updated} regular verbs`);
