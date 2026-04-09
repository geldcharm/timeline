import React, { useState, useCallback } from 'react';
import Spinner from './components/Spinner.jsx';
import Game from './components/Game.jsx';
import CharacterTray from './components/CharacterTray.jsx';
import { CATEGORIES } from './data/categories.js';

const SCREENS = {
  SPIN: 'spin',
  PLAY: 'play'
};

export default function App() {
  const [screen, setScreen] = useState(SCREENS.SPIN);
  const [activeCategory, setActiveCategory] = useState(null);
  // characters earned in this session: Set of category ids
  const [charactersWon, setCharactersWon] = useState(() => new Set());

  const handleSpinResult = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    setScreen(SCREENS.PLAY);
  }, []);

  const handleExitGame = useCallback((result) => {
    if (result && result.character) {
      setCharactersWon((prev) => {
        const next = new Set(prev);
        next.add(result.character);
        return next;
      });
    }
    setActiveCategory(null);
    setScreen(SCREENS.SPIN);
  }, []);

  const isPlaying = screen === SCREENS.PLAY && activeCategory;

  return (
    <div className={`app ${isPlaying ? 'app-playing' : ''}`}>
      {!isPlaying && (
        <header className="app-header">
          <div className="app-logo">
            <span className="app-logo-ring" />
            <span className="app-logo-text">CHRONOS</span>
          </div>
        </header>
      )}

      <main className="app-main">
        {screen === SCREENS.SPIN && (
          <>
            <Spinner onResult={handleSpinResult} />
            <CharacterTray charactersWon={charactersWon} />
          </>
        )}

        {isPlaying && (
          <Game
            category={CATEGORIES[activeCategory]}
            alreadyWon={charactersWon.has(activeCategory)}
            onExit={handleExitGame}
          />
        )}
      </main>
    </div>
  );
}
