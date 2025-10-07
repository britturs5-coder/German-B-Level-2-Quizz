const fs = require('fs');
const path = require('path');

// Separable prefixes for German verbs
const separablePrefixes = [
  'ab', 'an', 'auf', 'aus', 'bei', 'ein', 'fest', 'her', 'hin', 'los',
  'mit', 'nach', 'vor', 'weg', 'zu', 'zurück', 'zusammen', 'weiter',
  'teil', 'durch', 'über', 'um', 'unter', 'wieder'
];

// Helper function to conjugate regular German verbs
function conjugateRegular(infinitive) {
  let stem = infinitive;
  let prefix = null;
  let isSeparable = false;

  // Check for separable prefix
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

  // Remove -en or -n ending to get stem
  if (stem.endsWith('en')) {
    stem = stem.slice(0, -2);
  } else if (stem.endsWith('n')) {
    stem = stem.slice(0, -1);
  }

  // Handle special cases for stem endings
  const needsE = stem.endsWith('t') || stem.endsWith('d') ||
                 stem.endsWith('tm') || stem.endsWith('chn') ||
                 stem.endsWith('ffn') || stem.endsWith('gn');

  // Generate conjugations
  let ich, du, er, wir, ihr, sie;

  if (isSeparable) {
    // Separable verb - prefix goes at the end
    ich = `ich ${stem}e ${prefix}`;
    du = needsE ? `du ${stem}est ${prefix}` : `du ${stem}st ${prefix}`;
    er = needsE ? `er/sie/es ${stem}et ${prefix}` : `er/sie/es ${stem}t ${prefix}`;
    wir = `wir ${stem}en ${prefix}`;
    ihr = needsE ? `ihr ${stem}et ${prefix}` : `ihr ${stem}t ${prefix}`;
    sie = `Sie/sie ${stem}en ${prefix}`;
  } else {
    // Regular verb - no separation
    ich = `ich ${stem}e`;
    du = needsE ? `du ${stem}est` : `du ${stem}st`;
    er = needsE ? `er/sie/es ${stem}et` : `er/sie/es ${stem}t`;
    wir = `wir ${stem}en`;
    ihr = needsE ? `ihr ${stem}et` : `ihr ${stem}t`;
    sie = `Sie/sie ${stem}en`;
  }

  return { ich, du, er_sie_es: er, wir, ihr, Sie_sie: sie };
}

// Read the file
const filePath = path.join(__dirname, 'src', 'data', 'b1', 'regularverbs.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Find all verbs
const verbMatches = [...content.matchAll(/deutsch: '([^']+)',[\s\S]*?tamil: '[^']*'/g)];

let updated = 0;

verbMatches.forEach(match => {
  const fullMatch = match[0];
  const verbName = match[1];

  // Generate conjugations
  const conjugations = conjugateRegular(verbName);

  // Add conjugations after tamil field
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
console.log(`✓ Successfully added conjugations to ${updated} regular verbs`);
