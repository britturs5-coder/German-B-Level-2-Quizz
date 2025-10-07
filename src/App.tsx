import { useState } from 'react';
import LevelSelector from './components/LevelSelector';
import LevelApp from './components/LevelApp';

function App() {
  const [selectedLevel, setSelectedLevel] = useState<'b1' | 'b2' | null>(null);

  if (!selectedLevel) {
    return <LevelSelector onLevelSelect={setSelectedLevel} />;
  }

  return (
    <LevelApp 
      level={selectedLevel} 
      onBackToLevelSelect={() => setSelectedLevel(null)} 
    />
  );
}

export default App;