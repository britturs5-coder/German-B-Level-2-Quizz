import { commonLanguages as languages } from '../data/commonLanguages';
import PrintButton from './PrintButton';
import SpeakButton from './SpeakButton';

interface RegularVerbTableProps {
  selectedLanguage: string;
  onLanguageSelect: (language: string) => void;
  regularVerbs: Array<{
    deutsch: string;
    englisch: string;
    conjugations?: {
      ich: string;
      du: string;
      er_sie_es: string;
      wir: string;
      ihr: string;
      Sie_sie: string;
    };
    [key: string]: any;
  }>;
}

export default function RegularVerbTable({ selectedLanguage, onLanguageSelect, regularVerbs }: RegularVerbTableProps) {
  const selectedLanguageData = languages.find(lang => lang.code === selectedLanguage);
  const pronouns = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'Sie/sie'];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Language Selector Header */}
      <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-white">Zielsprache:</h2>
            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageSelect(e.target.value)}
              className="bg-white text-orange-700 px-4 py-2 rounded-lg border-2 border-white shadow-lg font-medium min-w-[200px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            >
              {languages.map((language) => (
                <option key={language.code} value={language.code}>
                  {language.flag} {language.name}
                </option>
              ))}
            </select>
          </div>
          <PrintButton 
            selectedLanguage={selectedLanguage} 
            data={regularVerbs}
            type="regularverbs"
            title="Multilingual Regular Verb Dictionary"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto max-h-[70vh] overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b w-16">
                Nr
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b w-48">
                Deutsch
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b w-80">
                Konjugationen
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
                Englisch
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">
                {selectedLanguageData ? (
                  <div className="flex items-center space-x-2">
                    <span>{selectedLanguageData.flag}</span>
                    <span>{selectedLanguageData.name}</span>
                  </div>
                ) : (
                  'Zielsprache'
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {regularVerbs.map((verb, index) => (
              <tr 
                key={verb.deutsch}
                className={`${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } hover:bg-orange-50 transition-colors duration-150`}
              >
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100 w-16">
                  {index + 1}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900 border-b border-gray-100 w-48">
                  <div className="flex items-center">
                    <span>{verb.deutsch}</span>
                    <SpeakButton text={verb.deutsch} />
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100 w-80">
                  <div className="grid grid-cols-2 gap-1 text-xs">
                    {(() => {
                     // Use conjugations from data if available
                     if (verb.conjugations) {
                       const conjugations = [
                         verb.conjugations.ich,
                         verb.conjugations.du,
                         verb.conjugations.er_sie_es,
                         verb.conjugations.wir,
                         verb.conjugations.ihr,
                         verb.conjugations.Sie_sie
                       ];

                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }

                     // Hardcoded conjugation for basteln
                     if (verb.deutsch === 'basteln') {
                       const conjugations = [
                         'ich bastle',
                         'du bastelst', 
                         'er/sie/es bastelt',
                         'wir basteln',
                         'ihr bastelt',
                         'Sie/sie basteln'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for wechseln
                     if (verb.deutsch === 'wechseln') {
                       const conjugations = [
                         'ich wechsle',
                         'du wechselst', 
                         'er/sie/es wechselt',
                         'wir wechseln',
                         'ihr wechselt',
                         'Sie/sie wechseln'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for sich vorstellen
                     if (verb.deutsch === 'sich vorstellen' || verb.deutsch === '(sich) vorstellen') {
                       const conjugations = [
                         'ich stelle mich vor',
                         'du stellst dich vor',
                         'er/sie/es stellt sich vor',
                         'wir stellen uns vor',
                         'ihr stellt euch vor',
                         'Sie/sie stellen sich vor'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for vorbereiten
                     if (verb.deutsch === 'vorbereiten' || verb.deutsch === 'sich vorbereiten') {
                       const conjugations = [
                         'ich bereite mich vor',
                         'du bereitest dich vor',
                         'er/sie/es bereitet sich vor',
                         'wir bereiten uns vor',
                         'ihr bereitet euch vor',
                         'Sie/sie bereiten sich vor'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for verreisen
                     if (verb.deutsch === 'verreisen') {
                       const conjugations = [
                         'ich verreise',
                         'du verreist',
                         'er/sie/es verreist',
                         'wir verreisen',
                         'ihr verreist',
                         'Sie/sie verreisen'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for verabredet sein
                     if (verb.deutsch === 'verabredet sein') {
                       const conjugations = [
                         'ich bin verabredet',
                         'du bist verabredet',
                         'er/sie/es ist verabredet',
                         'wir sind verabredet',
                         'ihr seid verabredet',
                         'Sie/sie sind verabredet'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for teilnehmen
                     if (verb.deutsch === 'teilnehmen') {
                       const conjugations = [
                         'ich nehme teil',
                         'du nimmst teil',
                         'er/sie/es nimmt teil',
                         'wir nehmen teil',
                         'ihr nehmt teil',
                         'Sie/sie nehmen teil'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for austauschen
                     if (verb.deutsch === 'austauschen') {
                       const conjugations = [
                         'ich tausche aus',
                         'du tauschst aus',
                         'er/sie/es tauscht aus',
                         'wir tauschen aus',
                         'ihr tauscht aus',
                         'Sie/sie tauschen aus'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for tanzen
                     if (verb.deutsch === 'tanzen') {
                       const conjugations = [
                         'ich tanze',
                         'du tanzt',
                         'er/sie/es tanzt',
                         'wir tanzen',
                         'ihr tanzt',
                         'Sie/sie tanzen'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for speichern
                     if (verb.deutsch === 'speichern') {
                       const conjugations = [
                         'ich speichere',
                         'du speicherst',
                         'er/sie/es speichert',
                         'wir speichern',
                         'ihr speichert',
                         'Sie/sie speichern'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for spazieren gehen
                     if (verb.deutsch === 'spazieren gehen') {
                       const conjugations = [
                         'ich gehe spazieren',
                         'du gehst spazieren',
                         'er/sie/es geht spazieren',
                         'wir gehen spazieren',
                         'ihr geht spazieren',
                         'Sie/sie gehen spazieren'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for sammeln
                     if (verb.deutsch === 'sammeln') {
                       const conjugations = [
                         'ich sammle',
                         'du sammelst',
                         'er/sie/es sammelt',
                         'wir sammeln',
                         'ihr sammelt',
                         'Sie/sie sammeln'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for reisen
                     if (verb.deutsch === 'reisen') {
                       const conjugations = [
                         'ich reise',
                         'du reist',
                         'er/sie/es reist',
                         'wir reisen',
                         'ihr reist',
                         'Sie/sie reisen'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for putzen
                     if (verb.deutsch === 'putzen') {
                       const conjugations = [
                         'ich putze',
                         'du putzt',
                         'er/sie/es putzt',
                         'wir putzen',
                         'ihr putzt',
                         'Sie/sie putzen'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for liefern
                     if (verb.deutsch === 'liefern') {
                       const conjugations = [
                         'ich liefere',
                         'du lieferst',
                         'er/sie/es liefert',
                         'wir liefern',
                         'ihr liefert',
                         'Sie/sie liefern'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for leidtun
                     if (verb.deutsch === 'leidtun') {
                       const conjugations = [
                         'ich tue leid',
                         'du tust leid',
                         'er/sie/es tut leid',
                         'wir tun leid',
                         'ihr tut leid',
                         'Sie/sie tun leid'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for kennenlernen
                     if (verb.deutsch === 'kennenlernen') {
                       const conjugations = [
                         'ich lerne kennen',
                         'du lernst kennen',
                         'er/sie/es lernt kennen',
                         'wir lernen kennen',
                         'ihr lernt kennen',
                         'Sie/sie lernen kennen'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for herunterladen
                     if (verb.deutsch === 'herunterladen') {
                       const conjugations = [
                         'ich lade herunter',
                         'du lädst herunter',
                         'er/sie/es lädt herunter',
                         'wir laden herunter',
                         'ihr ladet herunter',
                         'Sie/sie laden herunter'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for herstellen
                     if (verb.deutsch === 'herstellen') {
                       const conjugations = [
                         'ich stelle her',
                         'du stellst her',
                         'er/sie/es stellt her',
                         'wir stellen her',
                         'ihr stellt her',
                         'Sie/sie stellen her'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for fernsehen
                     if (verb.deutsch === 'fernsehen') {
                       const conjugations = [
                         'ich sehe fern',
                         'du siehst fern',
                         'er/sie/es sieht fern',
                         'wir sehen fern',
                         'ihr seht fern',
                         'Sie/sie sehen fern'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for feiern
                     if (verb.deutsch === 'feiern') {
                       const conjugations = [
                         'ich feiere',
                         'du feierst',
                         'er/sie/es feiert',
                         'wir feiern',
                         'ihr feiert',
                         'Sie/sie feiern'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for einverstanden sein
                     if (verb.deutsch === 'einverstanden sein') {
                       const conjugations = [
                         'ich bin einverstanden',
                         'du bist einverstanden',
                         'er/sie/es ist einverstanden',
                         'wir sind einverstanden',
                         'ihr seid einverstanden',
                         'Sie/sie sind einverstanden'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                     // Hardcoded conjugation for dauern
                     if (verb.deutsch === 'dauern') {
                       const conjugations = [
                         'ich dauere',
                         'du dauerst',
                         'er/sie/es dauert',
                         'wir dauern',
                         'ihr dauert',
                         'Sie/sie dauern'
                       ];
                       
                       return conjugations.map((conjugation, idx) => (
                         <div key={idx} className="flex items-center">
                           <span className="font-medium">{conjugation}</span>
                           <SpeakButton text={conjugation} />
                         </div>
                       ));
                     }
                     
                      const baseVerb = verb.deutsch.replace('(sich) ', '').replace(' (sich)', '').replace('sich ', '');
                      const isReflexive = verb.deutsch.includes('sich');
                      
                      // Expanded whitelist of separable verbs for A2 level
                      const separableVerbs = [
                        'abholen', 'abschließen', 'anmachen', 'anmelden', 
                        'aufhören', 'aufmachen', 'aufpassen', 'aufräumen', 'ausfüllen', 'ausgeben',
                        'ausgehen', 'ausmachen', 'auspacken', 'ausruhen', 'einkaufen', 'einpacken',
                        'einsteigen', 'eintragen', 'einziehen', 'kennenlernen',
                        'mitmachen', 'umziehen', 'zuhören', 'zumachen'
                      ];
                      
                      const isSeparable = separableVerbs.includes(baseVerb);
                      let prefix = '';
                      let mainVerb = baseVerb;
                      
                      // Extract prefix and main verb for separable verbs
                      if (isSeparable) {
                        const separablePrefixes = ['ab', 'an', 'auf', 'aus', 'ein', 'mit', 'um', 'zu'];
                        for (const pref of separablePrefixes) {
                          if (baseVerb.startsWith(pref)) {
                            prefix = pref;
                            mainVerb = baseVerb.slice(pref.length);
                            break;
                          }
                        }
                      }
                      
                      // Get verb stem by removing -en, -eln, -ern endings
                      let stem = mainVerb;
                      let usedEndings = ['e', 'st', 't', 'en', 't', 'en']; // Standard endings
                      
                      if (mainVerb.endsWith('eln')) {
                        stem = mainVerb.slice(0, -2); // basteln -> bastel
                        usedEndings = ['e', 'st', 't', 'n', 't', 'n']; // Special endings for -eln verbs
                      } else if (mainVerb.endsWith('ern')) {
                        stem = mainVerb.slice(0, -2); // wandern -> wander
                        usedEndings = ['e', 'st', 't', 'n', 't', 'n']; // Special endings for -ern verbs
                      } else if (mainVerb.endsWith('en')) {
                        stem = mainVerb.slice(0, -2);
                      }
                      const reflexivePronouns = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
                      
                      return pronouns.map((pronoun, idx) => {
                        let conjugatedForm = stem + usedEndings[idx];
                        
                        // Check if stem ends with -d, -t, -chn, -ffn, -gn, -tm (needs binding-e)
                        const needsBindingE = /[dt]$|chn$|ffn$|gn$|tm$/.test(stem);
                        
                        // Add binding-e for du/er forms when stem ends with difficult consonant clusters
                        if (needsBindingE && (usedEndings[idx] === 'st' || usedEndings[idx] === 't') && !mainVerb.endsWith('eln') && !mainVerb.endsWith('ern')) {
                          conjugatedForm = stem + 'e' + usedEndings[idx];
                        }
                        
                        let fullForm;
                        if (isSeparable && isReflexive) {
                          // Trennbare reflexive Verben: ich melde mich an
                          fullForm = `${pronoun} ${conjugatedForm} ${reflexivePronouns[idx]} ${prefix}`;
                        } else if (isSeparable && !isReflexive) {
                          // Trennbare nicht-reflexive Verben: ich hole ab
                          fullForm = `${pronoun} ${conjugatedForm} ${prefix}`;
                        } else if (!isSeparable && isReflexive) {
                          // Nicht-trennbare reflexive Verben: ich wasche mich
                          fullForm = `${pronoun} ${conjugatedForm} ${reflexivePronouns[idx]}`;
                        } else {
                          // Normale Verben: ich arbeite
                          fullForm = `${pronoun} ${conjugatedForm}`;
                        }
                        
                        return (
                          <div key={idx} className="flex items-center">
                            <span className="font-medium">{fullForm}</span>
                            <SpeakButton text={fullForm} />
                          </div>
                        );
                      });
                    })()}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                  {verb.englisch}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                  {selectedLanguage ? verb[selectedLanguage] : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>{regularVerbs.length} Regelmäßige Verben verfügbar</span>
          {selectedLanguageData && (
            <span>
              Übersetzungen in {selectedLanguageData.name} {selectedLanguageData.flag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}