import React, { useState, useMemo, useRef } from 'react';
import { CATEGORY_LIST } from '../data/categories.js';

// A Trivia‑Crack‑style wheel that spins and lands on a category.
// SVG is used so segments render crisp at any size and on mobile.
const SIZE = 300;
const RADIUS = SIZE / 2;
const INNER_HUB = 34;

function polarToCartesian(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`,
    'Z'
  ].join(' ');
}

export default function Spinner({ onResult }) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [landedIndex, setLandedIndex] = useState(null);
  const timeoutRef = useRef(null);

  const segments = useMemo(() => {
    const count = CATEGORY_LIST.length;
    const segAngle = 360 / count;
    return CATEGORY_LIST.map((cat, i) => {
      const startAngle = i * segAngle;
      const endAngle = startAngle + segAngle;
      const midAngle = startAngle + segAngle / 2;
      const labelPos = polarToCartesian(RADIUS, RADIUS, RADIUS * 0.62, midAngle);
      return {
        ...cat,
        startAngle,
        endAngle,
        midAngle,
        labelPos,
        path: arcPath(RADIUS, RADIUS, RADIUS - 6, startAngle, endAngle)
      };
    });
  }, []);

  const spin = () => {
    if (spinning) return;
    clearTimeout(timeoutRef.current);

    const count = segments.length;
    const segAngle = 360 / count;
    const pickedIndex = Math.floor(Math.random() * count);
    // Pointer sits at the top (angle 0). We want the center of the picked
    // segment to rotate under it. Segment i mid-angle is (i + 0.5) * segAngle.
    // So we need the wheel to rotate by -midAngle (mod 360), plus some full turns.
    const target = -(pickedIndex + 0.5) * segAngle;
    const turns = 5 + Math.floor(Math.random() * 3); // 5-7 full rotations
    // Keep monotonic: add to current rotation so the CSS transition always
    // spins forward even after repeated clicks.
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = ((target - currentMod) % 360 + 360) % 360;
    const nextRotation = rotation + turns * 360 + delta;

    setSpinning(true);
    setLandedIndex(null);
    setRotation(nextRotation);

    timeoutRef.current = setTimeout(() => {
      setSpinning(false);
      setLandedIndex(pickedIndex);
    }, 4200);
  };

  const confirm = () => {
    if (landedIndex == null) return;
    onResult(segments[landedIndex].id);
  };

  const landed = landedIndex != null ? segments[landedIndex] : null;

  return (
    <div className="spinner-screen">
      <h2 className="screen-title">Spin the wheel</h2>
      <p className="screen-subtitle">Pick a category to play</p>

      <div className="wheel-wrap">
        <div className="wheel-pointer" aria-hidden="true" />
        <svg
          className={`wheel ${spinning ? 'is-spinning' : ''}`}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          width={SIZE}
          height={SIZE}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <circle cx={RADIUS} cy={RADIUS} r={RADIUS - 2} fill="#1a0938" />
          {segments.map((s) => (
            <g key={s.id}>
              <path d={s.path} fill={s.color} stroke="#fff7" strokeWidth="2" />
              <g
                transform={`translate(${s.labelPos.x} ${s.labelPos.y}) rotate(${s.midAngle})`}
              >
                <text
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="26"
                  style={{ userSelect: 'none' }}
                >
                  {s.icon}
                </text>
                <text
                  y="24"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill="#fff"
                  style={{ userSelect: 'none', letterSpacing: '0.5px' }}
                >
                  {s.name.toUpperCase()}
                </text>
              </g>
            </g>
          ))}
          <circle cx={RADIUS} cy={RADIUS} r={INNER_HUB} fill="#fff" />
          <circle cx={RADIUS} cy={RADIUS} r={INNER_HUB - 6} fill="#2b1055" />
        </svg>
      </div>

      {landed && !spinning ? (
        <button
          className="big-btn"
          style={{ background: landed.color }}
          onClick={confirm}
        >
          Play {landed.name} {landed.icon}
        </button>
      ) : (
        <button
          className="big-btn spin-btn"
          onClick={spin}
          disabled={spinning}
        >
          {spinning ? 'Spinning…' : 'SPIN'}
        </button>
      )}
    </div>
  );
}
