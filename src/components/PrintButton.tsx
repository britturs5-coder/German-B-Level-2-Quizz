import { Printer } from 'lucide-react';
import { commonLanguages } from '../data/commonLanguages';

interface PrintButtonProps {
  selectedLanguage: string;
  data: Array<{
    deutsch: string;
    englisch: string;
    [key: string]: string;
  }>;
  type?: 'nouns' | 'adjectives' | 'modalverbs' | 'regularverbs' | 'irregularverbs' | 'adverbs';
  title?: string;
}

export default function PrintButton({ 
  selectedLanguage, 
  data, 
  type = 'nouns',
  title = 'Multilingual Noun Dictionary'
}: PrintButtonProps) {
  const languages = commonLanguages;
  const selectedLanguageData = languages.find(lang => lang.code === selectedLanguage);

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const printContent = `
      <!DOCTYPE html>
      <html lang="de">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} - ${selectedLanguageData?.name}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
            color: #333;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
            border-bottom: 2px solid #333;
            padding-bottom: 20px;
          }
          .header h1 {
            margin: 0;
            font-size: 24px;
            color: #333;
          }
          .header p {
            margin: 5px 0 0 0;
            color: #666;
            font-size: 14px;
          }
          .language-info {
            text-align: center;
            margin-bottom: 20px;
            font-size: 16px;
            font-weight: bold;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
            font-size: 12px;
          }
          th {
            background-color: #f5f5f5;
            font-weight: bold;
            font-size: 13px;
          }
          tr:nth-child(even) {
            background-color: #f9f9f9;
          }
          .footer {
            margin-top: 20px;
            text-align: center;
            font-size: 12px;
            color: #666;
            border-top: 1px solid #ddd;
            padding-top: 10px;
          }
          @media print {
            body { margin: 10px; }
            .header { margin-bottom: 20px; }
            th, td { padding: 6px; font-size: 11px; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${title}</h1>
          <p>Deutsche ${
            type === 'nouns' ? 'Nomen' : 
            type === 'adjectives' ? 'Adjektive' : 
            type === 'modalverbs' ? 'Modalverben' :
            type === 'irregularverbs' ? 'Unregelmäßige Verben' :
            type === 'adverbs' ? 'Adverbien' :
            'Regelmäßige Verben'
          } mit Übersetzungen</p>
        </div>
        
        <div class="language-info">
          Zielsprache: ${selectedLanguageData?.flag} ${selectedLanguageData?.name}
        </div>

        <table>
          <thead>
            <tr>
              <th>Nr</th>
              <th>Deutsch</th>
              ${type === 'nouns' ? '<th>Plural</th>' : ''}
              ${(type === 'modalverbs' || type === 'regularverbs' || type === 'irregularverbs') ? '<th>Konjugationen</th>' : ''}
              <th>Englisch</th>
              <th>${selectedLanguageData?.flag} ${selectedLanguageData?.name}</th>
            </tr>
          </thead>
          <tbody>
            ${data.map((item, index) => `
              <tr>
                <td>${index + 1}</td>
                <td>${item.deutsch}</td>
                ${type === 'nouns' ? `<td>${(item as any).plural}</td>` : ''}
                ${(type === 'modalverbs' || type === 'regularverbs' || type === 'irregularverbs') ? `<td style="font-size: 10px;">
                  ${type === 'modalverbs' || type === 'irregularverbs' ? 
                  (item as any).conjugations ? Object.values((item as any).conjugations).join('<br>') : ''
                  : 
                  (() => {
                    const baseVerb = item.deutsch.replace('(sich) ', '').replace(' (sich)', '');
                    const isReflexive = item.deutsch.includes('(sich)');
                    
                    // Whitelist of actually separable verbs from our data
                    const separableVerbs = [
                      'abholen', 'anklicken', 'ankreuzen', 'anmachen', 'anmelden', 
                      'aufhören', 'ausfüllen', 'ausmachen', 'einkaufen', 'kennenlernen',
                      'mitmachen', 'zuhören', 'zumachen'
                    ];
                    
                    const isSeparable = separableVerbs.includes(baseVerb);
                    let prefix = '';
                    let mainVerb = baseVerb;
                    
                    // Extract prefix and main verb for separable verbs
                    if (isSeparable) {
                      const separablePrefixes = ['ab', 'an', 'auf', 'aus', 'ein', 'mit', 'zu'];
                      for (const pref of separablePrefixes) {
                        if (baseVerb.startsWith(pref)) {
                          prefix = pref;
                          mainVerb = baseVerb.slice(pref.length);
                          break;
                        }
                      }
                    }
                    
                    let stem = mainVerb;
                    if (mainVerb.endsWith('eln')) {
                      stem = mainVerb.slice(0, -3);
                    } else if (mainVerb.endsWith('ern')) {
                      stem = mainVerb.slice(0, -3);
                    } else if (mainVerb.endsWith('en')) {
                      stem = mainVerb.slice(0, -2);
                    }
                    
                    const conjugations = [
                      { pronoun: 'ich', ending: 'e', reflexive: 'mich' },
                      { pronoun: 'du', ending: 'st', reflexive: 'dich' },
                      { pronoun: 'er/sie/es', ending: 't', reflexive: 'sich' },
                      { pronoun: 'wir', ending: 'en', reflexive: 'uns' },
                      { pronoun: 'ihr', ending: 't', reflexive: 'euch' },
                      { pronoun: 'Sie/sie', ending: 'en', reflexive: 'sich' }
                    ];
                    
                    return conjugations.map(conj => {
                      let conjugatedForm = stem + conj.ending;
                     
                     // Check if stem ends with -d, -t, -chn, -ffn, -gn, -tm (needs binding-e)
                     const needsBindingE = /[dt]$|chn$|ffn$|gn$|tm$/.test(stem);
                     
                     // Add binding-e for du/er forms when stem ends with difficult consonant clusters
                     if (needsBindingE && (conj.ending === 'st' || conj.ending === 't')) {
                       conjugatedForm = stem + 'e' + conj.ending;
                     }
                     // Special case for -eln verbs: ich sammle (not sammele)
                     else if (mainVerb.endsWith('eln') && conj.ending === 'e') {
                       conjugatedForm = stem + 'e';
                     }
                     
                      
                      if (isSeparable) {
                        return isReflexive 
                          ? `${conj.pronoun} ${conjugatedForm} ${conj.reflexive} ${prefix}`
                          : `${conj.pronoun} ${conjugatedForm} ${prefix}`;
                      } else {
                        return isReflexive 
                          ? `${conj.pronoun} ${conjugatedForm} ${conj.reflexive}`
                          : `${conj.pronoun} ${conjugatedForm}`;
                      }
                    }).join('<br>');
                  })()
                  }
                </td>` : ''}
                <td>${item.englisch}</td>
                <td>${item[selectedLanguage] || '-'}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="footer">
          <p>Gesamt: ${data.length} ${
            type === 'nouns' ? 'Nomen' : 
            type === 'adjectives' ? 'Adjektive' : 
            type === 'modalverbs' ? 'Modalverben' :
            type === 'irregularverbs' ? 'Unregelmäßige Verben' :
            type === 'adverbs' ? 'Adverbien' :
            'Regelmäßige Verben'
          } | Generiert am: ${new Date().toLocaleDateString('de-DE')}</p>
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `;

    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
  };

  return (
    <button
      onClick={handlePrint}
      className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
    >
      <Printer className="w-4 h-4" />
      <span className="font-medium">Drucken / PDF</span>
    </button>
  );
}