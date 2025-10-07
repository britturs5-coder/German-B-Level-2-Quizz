const fs = require('fs');
const path = require('path');

// Read the file
const filePath = path.join(__dirname, 'src', 'data', 'b1', 'irregularverbs.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Fix missing commas before conjugations
content = content.replace(/(\n\s+tamil: '[^']*')\s*\n(\s+conjugations:)/g, '$1,\n$2');

// Write back
fs.writeFileSync(filePath, content, 'utf8');
console.log('✓ Fixed syntax errors in irregular verbs file');
