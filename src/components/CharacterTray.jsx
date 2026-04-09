import React from 'react';
import { CATEGORY_LIST } from '../data/categories.js';

// Small rack shown on the spin screen: which characters the player has
// collected this session.
export default function CharacterTray({ charactersWon }) {
  return (
    <div className="tray">
      <div className="tray-title">Your Characters</div>
      <div className="tray-row">
        {CATEGORY_LIST.map((cat) => {
          const owned = charactersWon.has(cat.id);
          return (
            <div
              key={cat.id}
              className={`tray-slot ${owned ? 'owned' : 'locked'}`}
              style={{ '--cat-color': cat.color, '--cat-color-dark': cat.colorDark }}
              title={owned ? cat.characterName : `Locked — win a ${cat.name} streak`}
            >
              <div className="tray-icon">{owned ? cat.characterEmoji : '🔒'}</div>
              <div className="tray-name">{owned ? cat.characterName : cat.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
