import { useState } from 'react';
import { ArrowLeft, BookOpen, Palette, Zap, Play, Wind, Trophy, Brain } from 'lucide-react';
import Header from './Header';
import NounTable from './NounTable';
import AdjectiveTable from './AdjectiveTable';
import AdverbTable from './AdverbTable';
import ModalVerbTable from './ModalVerbTable';
import RegularVerbTable from './RegularVerbTable';
import IrregularVerbTable from './IrregularVerbTable';
import Quiz from './Quiz';
import ConjugationQuiz from './ConjugationQuiz';
import { generateQuizQuestions } from '../utils/quizGenerator';

// Import data based on level
import { nouns as b1Nouns } from '../data/b1/nouns';
import { adjectives as b1Adjectives } from '../data/b1/adjectives';
import { adverbs as b1Adverbs } from '../data/b1/adverbs';
import { modalVerbs as b1ModalVerbs } from '../data/b1/modalverbs';
import { regularVerbs as b1RegularVerbs } from '../data/b1/regularverbs';
import { irregularVerbs as b1IrregularVerbs } from '../data/b1/irregularverbs';

import { nouns as b2Nouns } from '../data/b2/nouns';
import { adjectives as b2Adjectives } from '../data/b2/adjectives';
import { adverbs as b2Adverbs } from '../data/b2/adverbs';
import { modalVerbs as b2ModalVerbs } from '../data/b2/modalverbs';
import { regularVerbs as b2RegularVerbs } from '../data/b2/regularverbs';
import { irregularVerbs as b2IrregularVerbs } from '../data/b2/irregularverbs';


interface LevelAppProps {
  level: 'b1' | 'b2';
  onBackToLevelSelect: () => void;
}

export default function LevelApp({ level, onBackToLevelSelect }: LevelAppProps) {
  const [activeTab, setActiveTab] = useState<'nouns' | 'adjectives' | 'adverbs' | 'modalverbs' | 'regularverbs' | 'irregularverbs'>('nouns');
  const [selectedLanguage, setSelectedLanguage] = useState('portugiesisch');
  const [showQuiz, setShowQuiz] = useState(false);
  const [showConjugationQuiz, setShowConjugationQuiz] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);

  // Get data based on level
  const getData = () => {
    switch (level) {
      case 'b1':
        return {
          nouns: b1Nouns,
          adjectives: b1Adjectives,
          adverbs: b1Adverbs,
          modalVerbs: b1ModalVerbs,
          regularVerbs: b1RegularVerbs,
          irregularVerbs: b1IrregularVerbs
        };
      case 'b2':
        return {
          nouns: b2Nouns,
          adjectives: b2Adjectives,
          adverbs: b2Adverbs,
          modalVerbs: b2ModalVerbs,
          regularVerbs: b2RegularVerbs,
          irregularVerbs: b2IrregularVerbs
        };
    }
  };

  const data = getData();
  const levelTitle = level.toUpperCase();

  const handleStartQuiz = () => {
    const questions = generateQuizQuestions(data, selectedLanguage, 10);
    setQuizQuestions(questions);
    setShowQuiz(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <Header level={level} />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button and Level Info */}
        <div className="mb-6 flex items-center justify-between">
          <button
            onClick={onBackToLevelSelect}
            className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Zurück zur Level-Auswahl</span>
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={handleStartQuiz}
              className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg hover:from-yellow-600 hover:to-orange-600 transition-all duration-200"
            >
              <Trophy className="w-5 h-5" />
              <span>Vokabel-Quiz</span>
            </button>
            <button
              onClick={() => setShowConjugationQuiz(true)}
              className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-teal-500 text-white px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-200"
            >
              <Brain className="w-5 h-5" />
              <span>Konjugations-Quiz</span>
            </button>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm">
              <span className="text-sm text-gray-600">Aktuelles Level: </span>
              <span className="font-bold text-green-600">{levelTitle}</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg overflow-x-auto min-w-0">
            <button
              onClick={() => setActiveTab('nouns')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'nouns'
                  ? 'bg-white text-green-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Nomen</span>
            </button>
            <button
              onClick={() => setActiveTab('adjectives')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'adjectives'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Palette className="w-4 h-4" />
              <span>Adjektive</span>
            </button>
            <button
              onClick={() => setActiveTab('adverbs')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'adverbs'
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Wind className="w-4 h-4" />
              <span>Adverbien</span>
            </button>
            <button
              onClick={() => setActiveTab('modalverbs')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'modalverbs'
                  ? 'bg-white text-purple-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Modalverben</span>
            </button>
            <button
              onClick={() => setActiveTab('regularverbs')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'regularverbs'
                  ? 'bg-white text-orange-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>Regelmäßige Verben</span>
            </button>
            <button
              onClick={() => setActiveTab('irregularverbs')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === 'irregularverbs'
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <Zap className="w-4 h-4" />
              <span>Unregelmäßige Verben</span>
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'nouns' && (
          <NounTable 
            selectedLanguage={selectedLanguage}
            onLanguageSelect={setSelectedLanguage}
            nouns={data.nouns}
          />
        )}
        {activeTab === 'adjectives' && (
          <AdjectiveTable 
            selectedLanguage={selectedLanguage}
            onLanguageSelect={setSelectedLanguage}
            adjectives={data.adjectives}
          />
        )}
        {activeTab === 'adverbs' && (
          <AdverbTable 
            selectedLanguage={selectedLanguage}
            onLanguageSelect={setSelectedLanguage}
            adverbs={data.adverbs}
          />
        )}
        {activeTab === 'modalverbs' && (
          <ModalVerbTable 
            selectedLanguage={selectedLanguage}
            onLanguageSelect={setSelectedLanguage}
            modalVerbs={data.modalVerbs}
          />
        )}
        {activeTab === 'regularverbs' && (
          <RegularVerbTable 
            selectedLanguage={selectedLanguage}
            onLanguageSelect={setSelectedLanguage}
            regularVerbs={data.regularVerbs}
          />
        )}
        {activeTab === 'irregularverbs' && (
          <IrregularVerbTable
            selectedLanguage={selectedLanguage}
            onLanguageSelect={setSelectedLanguage}
            irregularVerbs={data.irregularVerbs}
          />
        )}
      </main>

      {showQuiz && (
        <Quiz
          questions={quizQuestions}
          level={level}
          onClose={() => setShowQuiz(false)}
        />
      )}

      {showConjugationQuiz && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[95vh] overflow-y-auto relative">
            <button
              onClick={() => setShowConjugationQuiz(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 z-10"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <ConjugationQuiz />
          </div>
        </div>
      )}
    </div>
  );
}