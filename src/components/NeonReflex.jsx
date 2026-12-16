import { useEffect, useRef, useState } from 'react';

// NEON REFLEX — 10-second reaction game, ported from boss-portfolio/game.js.
// Mouse, touch and keyboard (Space) support.
const ROUND_MS = 10000;
const TARGET_VISIBLE_MS = 650;

export default function NeonReflex() {
  const arenaRef = useRef(null);
  const timers = useRef([]);
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState('10.0');
  const [pos, setPos] = useState(null);
  const [status, setStatus] = useState('Hit the glowing target as many times as you can in 10 seconds.');

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clearTimers, []);

  function placeTarget() {
    const arena = arenaRef.current;
    if (!arena) return;
    const pad = 65;
    setPos({
      x: pad + Math.random() * Math.max(arena.clientWidth - pad * 2, 1),
      y: pad + Math.random() * Math.max(arena.clientHeight - pad * 2, 1),
    });
    timers.current.push(setTimeout(() => {
      setPos(null);
      timers.current.push(setTimeout(placeTarget, 130 + Math.random() * 280));
    }, TARGET_VISIBLE_MS));
  }

  function start() {
    clearTimers();
    setScore(0); setPlaying(true);
    setStatus('ROUND ACTIVE // HIT THE GLOWING TARGET');
    const endAt = performance.now() + ROUND_MS;
    const tick = () => {
      const left = Math.max(0, endAt - performance.now());
      setTime((left / 1000).toFixed(1));
      if (left <= 0) {
        setPlaying(false); setPos(null); clearTimers();
        setStatus('Round over — press Start to play again.');
        return;
      }
      timers.current.push(setTimeout(tick, 50));
    };
    placeTarget(); tick();
    arenaRef.current?.focus({ preventScroll: true });
  }

  function hit() {
    if (!playing || !pos) return;
    setScore((s) => s + 1);
    setPos(null); clearTimers();
    timers.current.push(setTimeout(placeTarget, 90));
  }

  return (
    <section id="game" className="section">
      <h2><span>07</span> Neon Reflex</h2>
      <div className="game-bar">
        <span>Score: <b>{score}</b></span>
        <span>Time: <b>{time}</b></span>
        <button className="btn btn-gold" onClick={start} disabled={playing}>Start</button>
      </div>
      <div
        ref={arenaRef} className="arena" tabIndex="0" role="application"
        aria-label="Neon Reflex game arena. Press Space to hit the target."
        onKeyDown={(e) => { if (e.code === 'Space') { e.preventDefault(); hit(); } }}
      >
        {pos && (
          <button
            className="target" aria-label="Glowing target"
            style={{ left: pos.x - 29, top: pos.y - 29 }}
            onPointerDown={hit}
          />
        )}
        {!playing && <p className="arena-msg">{status}</p>}
      </div>
      <p className="note">{status}</p>
    </section>
  );
}
