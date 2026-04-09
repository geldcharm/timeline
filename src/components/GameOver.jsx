import React from 'react';

export default function GameOver({ won, streak, category, characterWon, onExit }) {
  return (
    <div className="reward-overlay">
      <div
        className="gameover-card"
        style={{ '--cat-color': category.color, '--cat-color-dark': category.colorDark }}
      >
        <div className="gameover-title">
          {won ? 'PERFECT RUN!' : 'WRONG PLACEMENT'}
        </div>
        <div className="gameover-streak">
          <div className="gameover-streak-value">{streak}</div>
          <div className="gameover-streak-label">cards in a row</div>
        </div>
        {characterWon && (
          <div className="gameover-character">
            🏆 You kept <strong>{category.characterName}</strong>!
          </div>
        )}
        <button className="reward-btn" onClick={onExit}>
          Back to the wheel
        </button>
      </div>
    </div>
  );
}
