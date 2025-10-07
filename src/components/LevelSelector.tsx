import { BookOpen, Star, ArrowRight } from 'lucide-react';

interface LevelSelectorProps {
  onLevelSelect: (level: 'b1' | 'b2') => void;
}

export default function LevelSelector({ onLevelSelect }: LevelSelectorProps) {
  const levels = [
    {
      id: 'b1' as const,
      title: 'B1 - Mittelstufe',
      description: 'Fortgeschrittener Wortschatz',
      icon: BookOpen,
      color: 'from-green-500 to-emerald-600',
      hoverColor: 'hover:from-green-600 hover:to-emerald-700',
      features: ['Erweiterte Nomen', 'Komplexe Adjektive', 'Modalverben', 'Fortgeschrittene Verben']
    },
    {
      id: 'b2' as const,
      title: 'B2 - Obere Mittelstufe',
      description: 'Umfassender Wortschatz',
      icon: Star,
      color: 'from-blue-500 to-cyan-600',
      hoverColor: 'hover:from-blue-600 hover:to-cyan-700',
      features: ['Spezialisierte Nomen', 'Differenzierte Adjektive', 'Komplexe Verben', 'Fachspezifische Adverbien']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <img 
                src="/Artboard 1@2x.png" 
                alt="Hello Gill Logo" 
                className="h-12 w-auto"
              />
            </div>
          </div>
          <h1 className="text-center text-2xl font-bold text-gray-800 mt-4">
            Multilingual Wortschatz Trainer
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Wählen Sie Ihr Sprachniveau
          </p>
        </div>
      </header>

      {/* Level Selection */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {levels.map((level) => {
            const IconComponent = level.icon;
            return (
              <div
                key={level.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer overflow-hidden"
                onClick={() => onLevelSelect(level.id)}
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${level.color} ${level.hoverColor} p-6 text-white transition-all duration-300`}>
                  <div className="flex items-center justify-between mb-4">
                    <IconComponent className="w-8 h-8" />
                    <ArrowRight className="w-6 h-6 opacity-70" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">{level.title}</h2>
                  <p className="text-white/90 text-sm">{level.description}</p>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="font-semibold text-gray-800 mb-3">Inhalte:</h3>
                  <ul className="space-y-2">
                    {level.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer */}
                <div className="px-6 pb-6">
                  <button className={`w-full bg-gradient-to-r ${level.color} ${level.hoverColor} text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2`}>
                    <span>Level auswählen</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-white rounded-xl shadow-lg p-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Über die Sprachniveaus
            </h2>
            <div className="grid md:grid-cols-2 gap-8 mt-8 max-w-3xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">B1 - Mittelstufe</h3>
                <p className="text-sm text-gray-600">
                  Fortgeschrittener Wortschatz für selbstständige Sprachverwendung und komplexere Kommunikation.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">B2 - Obere Mittelstufe</h3>
                <p className="text-sm text-gray-600">
                  Umfassender Wortschatz für fließende Kommunikation und differenzierte Ausdrucksweise.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}