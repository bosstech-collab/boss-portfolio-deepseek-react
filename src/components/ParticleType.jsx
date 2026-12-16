import { useEffect, useRef } from 'react';
import { createParticleType } from './particle-type-engine.js';
import './particle-type.css';

export const PARTICLE_TYPE = {
  particleSize: 2.2, density: 4, color: '#f5f3f7', highlightColor: '#b04dff',
  highlightMode: 'motion', shape: 'circle', intro: 'gather', scatter: 190,
  gatherDuration: 1600, stagger: 420, clickBurst: true, burstStrength: 1,
  pointerRepel: 42, repelRadius: 120, idleDrift: 0.8, trigger: 'mount',
  fontSize: 'clamp(3rem, 13cqw, 9rem)', fontWeight: 700, fontFamily: 'inherit', glow: true,
};

export function ParticleType({ text = 'BOSS', className = '' }) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!boxRef.current || !canvasRef.current) return;
    const handle = createParticleType(boxRef.current, canvasRef.current, { ...PARTICLE_TYPE, text });
    return () => handle.destroy();
  }, [text]);
  return (
    <div ref={boxRef} className={`particle-type ${className}`}>
      <canvas ref={canvasRef} className="particle-type-canvas" aria-hidden="true" />
      <span className="sr-only">{text}</span>
    </div>
  );
}
