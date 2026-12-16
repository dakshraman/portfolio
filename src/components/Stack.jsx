'use client';

import { useState } from 'react';
import { motion, useSpring, useReducedMotion } from 'framer-motion';
import { Layers3 } from 'lucide-react';

function Module({ level }) {
  const lid = level === 2;
  return (
    <div className="module" style={{ '--level': level - 1 }}>
      <div className="surface">
        <div className="traces" />
        {lid && (
          <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
            <path
              d="M32 34 14 50l18 16m36-32 18 16-18 16M59 23 41 77"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        )}
        {[0, 1, 2, 3].map((i) => (
          <i key={i} />
        ))}
      </div>
      {[0, 1, 2, 3].map((side) => (
        <div key={side} className="wall" style={{ '--side': side }}>
          {side % 2 ? (
            <div className="vents" />
          ) : (
            <>
              <div className="leds">
                <i />
                <i />
                <i />
              </div>
              <div className="slot" />
              <b>RD–0{level + 1}</b>
            </>
          )}
        </div>
      ))}
      <div className="underside" />
    </div>
  );
}

export default function Stack() {
  const [closed, setClosed] = useState(false);
  const reduced = useReducedMotion();
  const spin = useSpring(-27, { stiffness: 135, damping: 22 });
  const pitch = useSpring(70, { stiffness: 135, damping: 22 });

  function aim(event) {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    spin.set(-27 + ((event.clientX - box.left) / box.width - 0.5) * 50);
    pitch.set(70 - ((event.clientY - box.top) / box.height - 0.5) * 14);
  }

  return (
    <button
      className="machine"
      onPointerMove={aim}
      onPointerLeave={() => {
        spin.set(-27);
        pitch.set(70);
      }}
      aria-label={closed ? 'Expand layers' : 'Assemble layers'}
      data-closed={closed}
      onClick={() => setClosed(!closed)}
    >
      <span className="floor" aria-hidden="true" />
      <motion.div
        className="assembly"
        aria-hidden="true"
        style={{ rotateX: pitch, rotateZ: spin }}
      >
        {[0, 1, 2].map((level) => (
          <Module key={level} level={level} />
        ))}
      </motion.div>
      <span className="machine-label">
        <Layers3 size={16} />
        {closed ? 'Expand layers' : 'Assemble layers'}
      </span>
    </button>
  );
}
