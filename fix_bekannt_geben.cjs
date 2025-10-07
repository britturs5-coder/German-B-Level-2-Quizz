const fs = require('fs');
const path = require('path');

// Read the file
const filePath = path.join(__dirname, 'src', 'data', 'b1', 'irregularverbs.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Fix "bekannt geben" - it should conjugate like "geben" but with "bekannt" at the end
const bekanntGebenFix = `    deutsch: 'bekannt geben',
    englisch: 'announce / declare',
    portugiesisch: 'anunciar / declarar',
    spanisch: 'anunciar / declarar',
    franzoesisch: 'annoncer / déclarer',
    italienisch: 'annunciare / dichiarare',
    tuerkisch: 'açıklamak / duyurmak',
    hindi: 'घोषणा करना / व्यक्त करना',
    urdu: 'اعلان کرنا / بیان کرنا',
    tamil: 'அறிவித்தல் / சொல்வது',
    conjugations: {
      ich: 'ich gebe bekannt',
      du: 'du gibst bekannt',
      er_sie_es: 'er/sie/es gibt bekannt',
      wir: 'wir geben bekannt',
      ihr: 'ihr gebt bekannt',
      Sie_sie: 'Sie/sie geben bekannt'
    }`;

// Replace the incorrect conjugation
content = content.replace(
  /deutsch: 'bekannt geben',[\s\S]*?conjugations: \{[\s\S]*?\n\s+\}/,
  bekanntGebenFix
);

// Check for other verbs without conjugations and add them
const verbsToAdd = {
  'abfahren': {
    ich: 'ich fahre ab',
    du: 'du fährst ab',
    er_sie_es: 'er/sie/es fährt ab',
    wir: 'wir fahren ab',
    ihr: 'ihr fahrt ab',
    Sie_sie: 'Sie/sie fahren ab'
  }
};

// Apply fixes for specific verbs
Object.keys(verbsToAdd).forEach(verb => {
  const pattern = new RegExp(
    `(deutsch: '${verb}',\\s*[\\s\\S]*?tamil: '[^']*')\\n(\\s+conjugations:)`,
    'g'
  );

  // Check if it already has wrong conjugations
  const checkPattern = new RegExp(`deutsch: '${verb}',[\\s\\S]*?conjugations: \\{[\\s\\S]*?\\}`, 'g');
  const existingMatch = content.match(checkPattern);

  if (existingMatch) {
    // Replace existing wrong conjugations
    const conj = verbsToAdd[verb];
    const replacement = existingMatch[0].replace(
      /conjugations: \{[\s\S]*?\}/,
      `conjugations: {\n      ich: '${conj.ich}',\n      du: '${conj.du}',\n      er_sie_es: '${conj.er_sie_es}',\n      wir: '${conj.wir}',\n      ihr: '${conj.ihr}',\n      Sie_sie: '${conj.Sie_sie}'\n    }`
    );
    content = content.replace(checkPattern, replacement);
  }
});

fs.writeFileSync(filePath, content, 'utf8');
console.log('✓ Fixed "bekannt geben" and other verbs');
