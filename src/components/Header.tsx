import { Languages } from 'lucide-react';

interface HeaderProps {
  level?: 'b1' | 'b2';
}

export default function Header({ level }: HeaderProps) {
  const getLevelColor = () => {
    switch (level) {
      case 'b1': return 'from-green-600 to-emerald-600';
      case 'b2': return 'from-blue-600 to-cyan-600';
      default: return 'from-green-600 to-emerald-600';
    }
  };

  const getLevelTitle = () => {
    switch (level) {
      case 'b1': return 'B1 - Mittelstufe';
      case 'b2': return 'B2 - Obere Mittelstufe';
      default: return '';
    }
  };

  return (
    <header className={`bg-gradient-to-r ${getLevelColor()} text-white shadow-lg`}>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center">
          <div className="flex items-center">
            <img 
              src="/Artboard 1@2x.png" 
              alt="Hello Gill Logo" 
              className="h-12 w-auto"
            />
          </div>
        </div>
        <p className="text-center text-white/90 mt-2 text-lg">
          Deutsch Wortschatz übersetzen
        </p>
        {level && (
          <div className="text-center mt-2">
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium">{getLevelTitle()}</span>
          </div>
        )}
      </div>
    </header>
  );
}