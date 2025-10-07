const fs = require('fs');

// Read the new adjectives from the user's data
const newAdjectivesRaw = require('./adjectives_block3_data.json');

// Read existing file
const filePath = '/tmp/cc-agent/57835837/project/src/data/b1/adjectives.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Extract existing adjectives
const existingMatch = content.match(/export const adjectives = \[([\s\S]*?)\];/);
if (!existingMatch) {
  console.error('Could not parse existing adjectives');
  process.exit(1);
}

// Parse existing adjectives
const existingAdjectives = [];
const adjectiveRegex = /\{\s*deutsch:\s*'([^'\\]*(?:\\.[^'\\]*)*)'/g;
let match;
while ((match = adjectiveRegex.exec(existingMatch[1])) !== null) {
  existingAdjectives.push(match[1].replace(/\\'/g, "'"));
}

console.log(`Found ${existingAdjectives.length} existing adjectives`);

// Filter out duplicates
const uniqueNewAdjectives = newAdjectivesRaw.filter(adj =>
  !existingAdjectives.includes(adj.Deutsch)
);

console.log(`Adding ${uniqueNewAdjectives.length} new adjectives`);

// Convert to the correct format
const formattedAdjectives = uniqueNewAdjectives.map(adj => ({
  deutsch: adj.Deutsch,
  englisch: adj.Englisch,
  portugiesisch: adj.Portugiesisch,
  spanisch: adj.Spanisch,
  franzoesisch: adj.Französisch || adj.Français, // Handle both spellings
  italienisch: adj.Italienisch,
  tuerkisch: adj.Türkisch,
  hindi: adj.Hindi,
  urdu: adj.Urdu,
  tamil: adj.Tamil
}));

// Combine with existing
const allAdjectives = [...existingAdjectives.map(de => {
  // Find in original content
  const escDe = de.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/'/g, "\\\\'");
  const regex = new RegExp(`\\{[^}]*deutsch:\\s*'${escDe}'[^}]*\\}`, 'g');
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
}).filter(Boolean), ...formattedAdjectives];

// Sort by German word
allAdjectives.sort((a, b) => a.deutsch.localeCompare(b.deutsch, 'de'));

// Escape single quotes in strings
const escapeQuotes = (str) => str.replace(/'/g, "\\'").replace(/\\/g, '\\\\').replace(/\\\\/g, '\\');

// Generate file content with proper escaping
const adjectivesStr = allAdjectives.map(adj => {
  const fields = {
    deutsch: adj.deutsch,
    englisch: adj.englisch,
    portugiesisch: adj.portugiesisch,
    spanisch: adj.spanisch,
    franzoesisch: adj.franzoesisch,
    italienisch: adj.italienisch,
    tuerkisch: adj.tuerkisch,
    hindi: adj.hindi,
    urdu: adj.urdu,
    tamil: adj.tamil
  };

  // Properly escape each field
  const escaped = {};
  for (const [key, value] of Object.entries(fields)) {
    escaped[key] = value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  }

  return `  { deutsch: '${escaped.deutsch}', englisch: '${escaped.englisch}', portugiesisch: '${escaped.portugiesisch}', spanisch: '${escaped.spanisch}', franzoesisch: '${escaped.franzoesisch}', italienisch: '${escaped.italienisch}', tuerkisch: '${escaped.tuerkisch}', hindi: '${fields.hindi}', urdu: '${fields.urdu}', tamil: '${fields.tamil}' }`;
}).join(',\n');

const fileContent = `import { commonLanguages as languages } from '../commonLanguages';

export const adjectives = [
${adjectivesStr}
];
`;

// Write file
fs.writeFileSync(filePath, fileContent, 'utf8');

console.log(`Successfully wrote ${allAdjectives.length} total adjectives (${uniqueNewAdjectives.length} new)`);
