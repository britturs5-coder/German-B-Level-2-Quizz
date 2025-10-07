import { commonLanguages as languages } from '../data/commonLanguages';
import PrintButton from './PrintButton';
import SpeakButton from './SpeakButton';

interface IrregularVerbTableProps {
  selectedLanguage: string;
  onLanguageSelect: (language: string) => void;
  irregularVerbs: Array<{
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
    stammformen?: string;
    [key: string]: string | object | undefined;
  }>;
}

export default function IrregularVerbTable({ selectedLanguage, onLanguageSelect, irregularVerbs }: IrregularVerbTableProps) {
  const selectedLanguageData = languages.find(lang => lang.code === selectedLanguage);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Language Selector Header */}
      <div className="bg-gradient-to-r from-red-600 to-pink-600 p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-white">Zielsprache:</h2>
            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageSelect(e.target.value)}
              className="bg-white text-red-700 px-4 py-2 rounded-lg border-2 border-white shadow-lg font-medium min-w-[200px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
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
            data={irregularVerbs}
            type="irregularverbs"
            title="Multilingual Irregular Verb Dictionary"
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
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b w-32">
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
            {irregularVerbs.map((verb, index) => {
              const translation = selectedLanguage && verb[selectedLanguage]
                ? verb[selectedLanguage] as string
                : '-';

              return (
                <tr
                  key={verb.deutsch}
                  className={`${
                    index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                  } hover:bg-red-50 transition-colors duration-150`}
                >
                  <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100 w-16">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900 border-b border-gray-100 w-32">
                    <div className="flex items-center">
                      <span>{verb.deutsch}</span>
                      <SpeakButton text={verb.deutsch} />
                    </div>
                    {verb.stammformen && (
                      <div className="text-xs text-gray-500 mt-1">
                        {verb.stammformen}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100 w-80">
                    {verb.conjugations ? (
                      <div className="grid grid-cols-2 gap-1 text-xs">
                        <div className="flex items-center">
                          <span className="font-medium">{verb.conjugations.ich}</span>
                          <SpeakButton text={verb.conjugations.ich} />
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium">{verb.conjugations.du}</span>
                          <SpeakButton text={verb.conjugations.du} />
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium">{verb.conjugations.er_sie_es}</span>
                          <SpeakButton text={verb.conjugations.er_sie_es} />
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium">{verb.conjugations.wir}</span>
                          <SpeakButton text={verb.conjugations.wir} />
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium">{verb.conjugations.ihr}</span>
                          <SpeakButton text={verb.conjugations.ihr} />
                        </div>
                        <div className="flex items-center">
                          <span className="font-medium">{verb.conjugations.Sie_sie}</span>
                          <SpeakButton text={verb.conjugations.Sie_sie} />
                        </div>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-xs italic">Konjugationen in Vorbereitung</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                    <div className="flex items-center">
                      <span>{verb.englisch}</span>
                      <SpeakButton text={verb.englisch} />
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                    {translation !== '-' ? (
                      <div className="flex items-center">
                        <span>{translation}</span>
                        <SpeakButton text={translation} />
                      </div>
                    ) : '-'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>{irregularVerbs.length} Unregelmäßige Verben verfügbar</span>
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