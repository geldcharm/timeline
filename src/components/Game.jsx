import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable
} from '@dnd-kit/core';
import { getDeckForCategory } from '../data/cards.js';
import CharacterReward from './CharacterReward.jsx';
import GameOver from './GameOver.jsx';

const STREAK_FOR_CHARACTER = 5;

export default function Game({ category, alreadyWon, onExit }) {
  const [deck, setDeck] = useState(() => getDeckForCategory(category.id));
  const [placed, setPlaced] = useState([]); // sorted ascending by year
  const [current, setCurrent] = useState(null);
  const [streak, setStreak] = useState(0);
  const [flash, setFlash] = useState(null); // { index, status: 'correct' | 'wrong' }
  const [gameOver, setGameOver] = useState(null); // { won, reason }
  const [characterWonNow, setCharacterWonNow] = useState(false);
  const [showCharacterPopup, setShowCharacterPopup] = useState(false);

  // Initialize the round: first card is the anchor, second becomes the "in hand" card.
  useEffect(() => {
    const freshDeck = getDeckForCategory(category.id);
    const anchor = freshDeck[0];
    const next = freshDeck[1] || null;
    setDeck(freshDeck.slice(2));
    setPlaced([{ ...anchor, revealed: true }]);
    setCurrent(next);
    setStreak(0);
    setFlash(null);
    setGameOver(null);
    setCharacterWonNow(false);
    setShowCharacterPopup(false);
  }, [category.id]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 120, tolerance: 6 } })
  );

  const handleDragEnd = (event) => {
    const { over, active } = event;
    if (!over || !current) return;
    if (active.id !== 'current-card') return;

    const slotIndex = Number(over.id.replace('slot-', ''));
    const before = placed[slotIndex - 1];
    const after = placed[slotIndex];
    const okLower = !before || before.year <= current.year;
    const okUpper = !after || current.year <= after.year;
    const isCorrect = okLower && okUpper;

    if (!isCorrect) {
      setFlash({ index: slotIndex, status: 'wrong' });
      // Show where it SHOULD have gone by inserting at the correct position briefly
      setTimeout(() => {
        setGameOver({ won: false, reason: 'wrong-placement' });
      }, 700);
      return;
    }

    // Correct: insert the card at slotIndex, reveal year, pull next from deck.
    const inserted = { ...current, revealed: true };
    const newPlaced = [
      ...placed.slice(0, slotIndex),
      inserted,
      ...placed.slice(slotIndex)
    ];
    setPlaced(newPlaced);
    setFlash({ index: slotIndex, status: 'correct' });
    setTimeout(() => setFlash(null), 500);

    const newStreak = streak + 1;
    setStreak(newStreak);

    // Character reward: awarded once per game session for this category,
    // and only if the player didn't already own it coming into the round.
    if (
      !alreadyWon &&
      !characterWonNow &&
      newStreak >= STREAK_FOR_CHARACTER
    ) {
      setCharacterWonNow(true);
      setShowCharacterPopup(true);
    }

    // Draw the next card
    const [nextCard, ...rest] = deck;
    if (!nextCard) {
      // Ran out of cards — perfect run.
      setCurrent(null);
      setTimeout(() => {
        setGameOver({ won: true, reason: 'deck-empty' });
      }, 400);
      return;
    }
    setCurrent(nextCard);
    setDeck(rest);
  };

  const handleExit = () => {
    onExit({
      streak,
      character: characterWonNow ? category.id : null
    });
  };

  const slotCount = placed.length + 1;

  return (
    <div
      className="game-screen"
      style={{ '--cat-color': category.color, '--cat-color-dark': category.colorDark }}
    >
      <button className="hud-back" onClick={handleExit} aria-label="Back">
        ◀
      </button>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="hand">
          {current ? (
            <CurrentCard card={current} />
          ) : (
            <div className="hand-empty">No card in hand</div>
          )}
        </div>

        <div className="timeline-scroll">
          <div className="timeline-rail">
            <div className="rail-cap rail-cap-top">EARLIER</div>
            {Array.from({ length: slotCount }).map((_, i) => (
              <React.Fragment key={`frag-${i}`}>
                <DropSlot
                  index={i}
                  disabled={!current}
                  flash={flash && flash.index === i ? flash.status : null}
                />
                {i < placed.length && <PlacedCardView card={placed[i]} />}
              </React.Fragment>
            ))}
            <div className="rail-cap rail-cap-bottom">LATER</div>
          </div>
        </div>
      </DndContext>

      {showCharacterPopup && (
        <CharacterReward
          category={category}
          onClose={() => setShowCharacterPopup(false)}
        />
      )}

      {gameOver && (
        <GameOver
          won={gameOver.won}
          streak={streak}
          category={category}
          characterWon={characterWonNow}
          onExit={handleExit}
        />
      )}
    </div>
  );
}

function PlacedCardView({ card }) {
  return (
    <div className="placed-card">
      <div className="placed-card-year">{card.year}</div>
      <div className="placed-card-event">{card.event}</div>
    </div>
  );
}

function DropSlot({ index, disabled, flash }) {
  const { isOver, setNodeRef } = useDroppable({
    id: `slot-${index}`,
    disabled
  });
  return (
    <div
      ref={setNodeRef}
      className={`drop-slot ${isOver ? 'is-over' : ''} ${flash ? `flash-${flash}` : ''}`}
    >
      <div className="drop-slot-line" />
      <div className="drop-slot-label">Drop here</div>
    </div>
  );
}

function CurrentCard({ card }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id: 'current-card' });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;
  return (
    <div
      ref={setNodeRef}
      className={`current-card ${isDragging ? 'is-dragging' : ''}`}
      style={style}
      {...listeners}
      {...attributes}
    >
      <div className="current-card-label">?</div>
      <div className="current-card-event">{card.event}</div>
      <div className="current-card-hint">When did this happen?</div>
    </div>
  );
}
