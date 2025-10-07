import { useState, useEffect } from 'react';
import { X, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { QuizQuestion, QuizResult } from '../types/quiz';
import { supabase } from '../lib/supabase';

interface QuizProps {
  questions: QuizQuestion[];
  level: 'a1' | 'a2';
  onClose: () => void;
}

export default function Quiz({ questions, level, onClose }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !showResult) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose, showResult]);

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    if (answer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      saveQuizResult();
      setShowResult(true);
    }
  };

  const saveQuizResult = async () => {
    setIsSaving(true);
    try {
      const result: QuizResult = {
        level,
        score,
        total_questions: questions.length,
      };

      const { error } = await supabase
        .from('quiz_results')
        .insert([result]);

      if (error) {
        console.error('Error saving quiz result:', error);
      }
    } catch (error) {
      console.error('Error saving quiz result:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setShowResult(false);
  };

  const getOptionClassName = (option: string) => {
    if (!isAnswered) {
      return 'bg-white hover:bg-green-50 hover:border-green-300 cursor-pointer';
    }

    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-100 border-green-500 border-2';
    }

    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return 'bg-red-100 border-red-500 border-2';
    }

    return 'bg-gray-100 cursor-not-allowed opacity-60';
  };

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <Trophy className="w-20 h-20 text-yellow-500" />
            </div>

            <h2 className="text-3xl font-bold text-gray-800 mb-2">Quiz Beendet!</h2>
            <p className="text-gray-600 mb-6">Level: {level.toUpperCase()}</p>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-6">
              <div className="text-6xl font-bold text-green-600 mb-2">
                {score}/{questions.length}
              </div>
              <div className="text-2xl font-semibold text-gray-700">
                {percentage}%
              </div>
              <p className="text-gray-600 mt-2">
                {percentage >= 90 ? 'Ausgezeichnet!' :
                 percentage >= 70 ? 'Sehr gut!' :
                 percentage >= 50 ? 'Gut gemacht!' :
                 'Weiter üben!'}
              </p>
            </div>

            {isSaving && (
              <p className="text-sm text-gray-500 mb-4">Ergebnis wird gespeichert...</p>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleRestart}
                className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Nochmal spielen
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Schließen
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 rounded-t-2xl">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-gray-800">
              Quiz - Level {level.toUpperCase()}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
            <span>Frage {currentQuestionIndex + 1} von {questions.length}</span>
            <span className="font-semibold">Punkte: {score}</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="p-8">
          <div className="mb-8">
            <div className="text-sm text-gray-500 mb-2 uppercase tracking-wide">
              Übersetze ins {currentQuestion.category === 'noun' ? 'Nomen' :
                           currentQuestion.category === 'adjective' ? 'Adjektiv' :
                           currentQuestion.category === 'adverb' ? 'Adverb' :
                           'Verb'}
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              {currentQuestion.germanWord}
            </h3>
            <p className="text-gray-600">Was ist die richtige Übersetzung?</p>
          </div>

          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={isAnswered}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left font-medium ${getOptionClassName(option)}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg">{option}</span>
                  {isAnswered && option === currentQuestion.correctAnswer && (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  )}
                  {isAnswered && option === selectedAnswer && option !== currentQuestion.correctAnswer && (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {isAnswered && (
            <div className="mt-6">
              <div className={`p-4 rounded-lg mb-4 ${
                selectedAnswer === currentQuestion.correctAnswer
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}>
                <p className={`font-semibold ${
                  selectedAnswer === currentQuestion.correctAnswer
                    ? 'text-green-800'
                    : 'text-red-800'
                }`}>
                  {selectedAnswer === currentQuestion.correctAnswer
                    ? 'Richtig!'
                    : `Falsch! Die richtige Antwort ist: ${currentQuestion.correctAnswer}`
                  }
                </p>
              </div>

              <button
                onClick={handleNext}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Nächste Frage' : 'Quiz beenden'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
