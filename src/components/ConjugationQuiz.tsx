import { useState, useEffect } from 'react';
import { Check, X, RotateCcw, ArrowRight } from 'lucide-react';
import { regularVerbs } from '../data/b1/regularverbs';
import { irregularVerbs } from '../data/b1/irregularverbs';
import { modalVerbs } from '../data/b1/modalverbs';

interface Verb {
  deutsch: string;
  conjugations: {
    ich: string;
    du: string;
    er_sie_es: string;
    wir: string;
    ihr: string;
    Sie_sie: string;
  };
}

type Person = 'ich' | 'du' | 'er_sie_es' | 'wir' | 'ihr' | 'Sie_sie';

interface Question {
  verb: Verb;
  person: Person;
  correctAnswer: string;
  options: string[];
}

const PERSONS: Person[] = ['ich', 'du', 'er_sie_es', 'wir', 'ihr', 'Sie_sie'];
const PERSON_DISPLAY: Record<Person, string> = {
  ich: 'ich',
  du: 'du',
  er_sie_es: 'er/sie/es',
  wir: 'wir',
  ihr: 'ihr',
  Sie_sie: 'Sie/sie'
};

const QUESTIONS_PER_QUIZ = 10;

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function generateWrongAnswers(verb: Verb, person: Person, correctAnswer: string): string[] {
  const wrongAnswers: string[] = [];
  const infinitive = verb.deutsch;
  const personPrefix = PERSON_DISPLAY[person];

  let stem = infinitive.replace(/(sich |^\(sich\) )/g, '');
  let separablePrefix = '';
  const separableMatch = stem.match(/^(ab|an|auf|aus|bei|ein|fest|her|hin|los|mit|nach|vor|weg|zu|zurück|zusammen|weiter|teil)(.+)/);

  if (separableMatch) {
    const [_, prefix, baseStem] = separableMatch;
    separablePrefix = prefix;
    stem = baseStem;
  }

  if (stem.endsWith('en')) {
    stem = stem.slice(0, -2);
  } else if (stem.endsWith('n')) {
    stem = stem.slice(0, -1);
  }

  const suffix = separablePrefix ? ` ${separablePrefix}` : '';

  if (person === 'ich') {
    wrongAnswers.push(`${personPrefix} ${stem}${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}st${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}t${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}en${suffix}`);
  } else if (person === 'du') {
    wrongAnswers.push(`${personPrefix} ${stem}e${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}t${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}en${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}${suffix}`);
  } else if (person === 'er_sie_es') {
    wrongAnswers.push(`${personPrefix} ${stem}e${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}st${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}en${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}${suffix}`);
  } else if (person === 'wir') {
    wrongAnswers.push(`${personPrefix} ${stem}e${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}st${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}t${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}${suffix}`);
  } else if (person === 'ihr') {
    wrongAnswers.push(`${personPrefix} ${stem}e${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}st${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}en${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}${suffix}`);
  } else if (person === 'Sie_sie') {
    wrongAnswers.push(`${personPrefix} ${stem}e${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}st${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}t${suffix}`);
    wrongAnswers.push(`${personPrefix} ${stem}${suffix}`);
  }

  const uniqueWrong = Array.from(new Set(wrongAnswers))
    .filter(ans => ans !== correctAnswer)
    .slice(0, 4);

  return uniqueWrong;
}

function generateQuestions(): Question[] {
  const allVerbs: Verb[] = [
    ...regularVerbs.slice(0, 100),
    ...irregularVerbs.slice(0, 100),
    ...modalVerbs
  ];

  const shuffledVerbs = shuffleArray(allVerbs);
  const selectedVerbs = shuffledVerbs.slice(0, QUESTIONS_PER_QUIZ);

  return selectedVerbs.map(verb => {
    const person = PERSONS[Math.floor(Math.random() * PERSONS.length)];
    const correctAnswer = verb.conjugations[person];
    const wrongAnswers = generateWrongAnswers(verb, person, correctAnswer);

    const options = shuffleArray([correctAnswer, ...wrongAnswers]);

    return {
      verb,
      person,
      correctAnswer,
      options
    };
  });
}

export default function ConjugationQuiz() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    startNewQuiz();
  }, []);

  function startNewQuiz() {
    setQuestions(generateQuestions());
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setQuizFinished(false);
  }

  function handleAnswerSelect(answer: string) {
    if (showResult) return;

    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  }

  function handleNextQuestion() {
    if (currentQuestionIndex < QUESTIONS_PER_QUIZ - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Lade Quiz...</div>
      </div>
    );
  }

  if (quizFinished) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 p-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Quiz beendet!
            </h2>
            <div className="mb-8">
              <div className="text-6xl font-bold text-blue-600 mb-2">
                {score} / {QUESTIONS_PER_QUIZ}
              </div>
              <p className="text-xl text-gray-600">
                {score === QUESTIONS_PER_QUIZ && 'Perfekt! Alle Antworten richtig!'}
                {score >= QUESTIONS_PER_QUIZ * 0.8 && score < QUESTIONS_PER_QUIZ && 'Sehr gut gemacht!'}
                {score >= QUESTIONS_PER_QUIZ * 0.6 && score < QUESTIONS_PER_QUIZ * 0.8 && 'Gut gemacht!'}
                {score >= QUESTIONS_PER_QUIZ * 0.4 && score < QUESTIONS_PER_QUIZ * 0.6 && 'Weiter üben!'}
                {score < QUESTIONS_PER_QUIZ * 0.4 && 'Nicht aufgeben! Übe weiter!'}
              </p>
            </div>
            <button
              onClick={startNewQuiz}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-lg font-medium"
            >
              <RotateCcw size={24} />
              Neues Quiz starten
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Konjugations-Quiz
            </h1>
            <div className="text-lg font-medium text-gray-600">
              Frage {currentQuestionIndex + 1} / {QUESTIONS_PER_QUIZ}
            </div>
          </div>
          <div className="flex gap-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  index < currentQuestionIndex
                    ? 'bg-green-500'
                    : index === currentQuestionIndex
                    ? 'bg-blue-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <p className="text-lg text-gray-600 mb-2">Konjugiere das Verb:</p>
            <div className="text-4xl font-bold text-gray-900 mb-4">
              {currentQuestion.verb.deutsch}
            </div>
            <p className="text-2xl text-blue-600 font-medium">
              {PERSON_DISPLAY[currentQuestion.person]}
            </p>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isCorrect = option === currentQuestion.correctAnswer;
              const isSelected = option === selectedAnswer;

              let buttonClass = 'w-full p-4 text-left text-lg rounded-xl border-2 transition-all ';

              if (!showResult) {
                buttonClass += 'border-gray-200 hover:border-blue-400 hover:bg-blue-50';
              } else {
                if (isCorrect) {
                  buttonClass += 'border-green-500 bg-green-50 font-medium';
                } else if (isSelected) {
                  buttonClass += 'border-red-500 bg-red-50';
                } else {
                  buttonClass += 'border-gray-200 bg-gray-50 opacity-50';
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showResult}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && isCorrect && (
                      <Check className="text-green-600" size={28} />
                    )}
                    {showResult && isSelected && !isCorrect && (
                      <X className="text-red-600" size={28} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {showResult && (
            <div>
              <div className={`mt-6 p-4 rounded-xl ${
                selectedAnswer === currentQuestion.correctAnswer
                  ? 'bg-green-50 border-2 border-green-500'
                  : 'bg-red-50 border-2 border-red-500'
              }`}>
                <p className={`text-xl font-bold ${
                  selectedAnswer === currentQuestion.correctAnswer
                    ? 'text-green-700'
                    : 'text-red-700'
                }`}>
                  {selectedAnswer === currentQuestion.correctAnswer ? 'Richtig!' : 'Falsch!'}
                </p>
                {selectedAnswer !== currentQuestion.correctAnswer && (
                  <p className="text-gray-700 mt-2">
                    Die richtige Antwort ist: <strong>{currentQuestion.correctAnswer}</strong>
                  </p>
                )}
              </div>
              <button
                onClick={handleNextQuestion}
                className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors text-lg font-medium"
              >
                <span>Weiter</span>
                <ArrowRight size={20} />
              </button>
            </div>
          )}
        </div>

        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-4 bg-white px-6 py-3 rounded-lg shadow">
            <span className="text-gray-600">Punktzahl:</span>
            <span className="text-2xl font-bold text-blue-600">
              {score} / {currentQuestionIndex + (showResult ? 1 : 0)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
