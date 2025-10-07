import { commonLanguages as languages } from '../data/commonLanguages';
import PrintButton from './PrintButton';
import SpeakButton from './SpeakButton';

interface NounTableProps {
  selectedLanguage: string;
  onLanguageSelect: (language: string) => void;
  nouns: Array<{
    deutsch: string;
    plural: string;
    englisch: string;
    [key: string]: string;
  }>;
}

export default function NounTable({ selectedLanguage, onLanguageSelect, nouns }: NounTableProps) {
  const selectedLanguageData = languages.find(lang => lang.code === selectedLanguage);

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Language Selector Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-white">Zielsprache:</h2>
            <select
              value={selectedLanguage}
              onChange={(e) => onLanguageSelect(e.target.value)}
              className="bg-white text-green-700 px-4 py-2 rounded-lg border-2 border-white shadow-lg font-medium min-w-[200px] focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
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
            data={nouns}
            type="nouns"
            title="Multilingual Noun Dictionary"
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
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b w-48">
                Plural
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
            {nouns.map((noun, index) => (
              <tr 
                key={noun.deutsch}
                className={`${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                } hover:bg-green-50 transition-colors duration-150`}
              >
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100 w-16">
                  {index + 1}
                </td>
                <td className="px-4 py-3 text-sm font-medium text-gray-900 border-b border-gray-100 w-48">
                  <div className="flex items-center">
                    <span>{noun.deutsch}</span>
                    <SpeakButton text={noun.deutsch} />
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100 w-48">
                  <div className="flex items-center">
                    <span>{noun.plural}</span>
                    <SpeakButton text={noun.plural} />
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                  {noun.englisch}
                </td>
                <td className="px-4 py-3 text-sm text-gray-700 border-b border-gray-100">
                  {selectedLanguage ? noun[selectedLanguage] : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t">
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>{nouns.length} Nomen verfügbar</span>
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