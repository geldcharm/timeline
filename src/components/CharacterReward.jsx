import React, { useEffect } from 'react';

// Trivia Crack-style "you won a character" popup.
// Plays on a streak of correct placements.
export default function CharacterReward({ category, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="reward-overlay" onClick={onClose}>
      <div
        className="reward-card"
        style={{ '--cat-color': category.color, '--cat-color-dark': category.colorDark }}
      >
        <div className="reward-burst" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} style={{ transform: `rotate(${i * 30}deg)` }} />
          ))}
        </div>
        <div className="reward-title">CHARACTER UNLOCKED!</div>
        <div className="reward-avatar">
          <div className="reward-icon">{category.icon}</div>
          <div className="reward-emoji">{category.characterEmoji}</div>
        </div>
        <div className="reward-name">{category.characterName}</div>
        <div className="reward-sub">{category.name} champion</div>
        <button className="reward-btn" onClick={onClose}>Awesome!</button>
      </div>
    </div>
  );
}
