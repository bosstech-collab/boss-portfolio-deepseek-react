// src/components/NeonReflex.jsx
import { useEffect, useRef, useState } from 'react';

export default function NeonReflex({ addReveal }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [playing, setPlaying] = useState(false);
  const [showOverlay, setShowOverlay] = useState(true);
  const stateRef = useRef({
    orb: { x: 0, y: 0, r: 22 },
    playing: false,
    score: 0,
    endTime: 0,
    rafId: null,
    lastTime: 0
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0;

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const onResize = () => { resize(); if (!stateRef.current.playing) draw(); };
    window.addEventListener('resize', onResize);

    const randomOrb = () => {
      const pad = 34;
      stateRef.current.orb.x = pad + Math.random() * (W - pad * 2);
      stateRef.current.orb.y = pad + Math.random() * (H - pad * 2);
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(212,175,55,0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      const orb = stateRef.current.orb;
      const grad = ctx.createRadialGradient(orb.x, orb.y, 2, orb.x, orb.y, orb.r * 2.2);
      grad.addColorStop(0, 'rgba(242,213,138,1)');
      grad.addColorStop(0.45, 'rgba(212,175,55,0.65)');
      grad.addColorStop(1, 'rgba(212,175,55,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r * 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F2D58A';
      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r * 0.55, 0, Math.PI * 2);
      ctx.fill();
    };

    randomOrb();
    draw();

    const loop = (now) => {
      const s = stateRef.current;
      if (!s.playing) return;
      if (!s.lastTime) s.lastTime = now;
      const remaining = Math.max(0, (s.endTime - now) / 1000);
      setTimeLeft(Math.ceil(remaining));
      draw();
      if (remaining <= 0) {
        s.playing = false;
        setPlaying(false);
        setShowOverlay(true);
        return;
      }
      s.rafId = requestAnimationFrame(loop);
    };

    const hit = (x, y) => {
      const s = stateRef.current;
      if (!s.playing) return;
      const dx = x - s.orb.x;
      const dy = y - s.orb.y;
      if (dx * dx + dy * dy <= (s.orb.r * 1.6) * (s.orb.r * 1.6)) {
        s.score += 1;
        setScore(s.score);
        randomOrb();
        draw();
      }
    };

    const onPointerDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      hit(e.clientX - rect.left, e.clientY - rect.top);
    };
    canvas.addEventListener('pointerdown', onPointerDown);

    // Expose start via custom event
    const startHandler = () => {
      const s = stateRef.current;
      s.score = 0;
      setScore(0);
      setTimeLeft(20);
      setShowOverlay(false);
      s.playing = true;
      setPlaying(true);
      s.lastTime = 0;
      s.endTime = performance.now() + 20000;
      randomOrb();
      draw();
      if (s.rafId) cancelAnimationFrame(s.rafId);
      s.rafId = requestAnimationFrame(loop);
    };
    window.addEventListener('neon-start', startHandler);

    return () => {
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('neon-start', startHandler);
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId);
    };
  }, []);

  const startGame = () => window.dispatchEvent(new Event('neon-start'));

  return (
    <section id="game" className="section" ref={addReveal}>
      <div className="wrap">
        <span className="eyebrow">Mini-game</span>
        <h2 className="section-title">Neon Reflex</h2>
        <p className="lead">
          Click or tap the glowing target before it moves. You have 20 seconds.
          No infinite animation — the game only runs while you play.
        </p>
        <div className="game-shell">
          <div className="game-head">
            <strong>NEON REFLEX</strong>
            <div className="game-hud">
              <span className="badge">Score: {score}</span>
              <span className="badge">Time: {timeLeft}s</span>
              <button className="btn btn-ghost btn-sm magnetic" onClick={startGame}>Start</button>
            </div>
          </div>
          <div className="game-canvas-wrap">
            <canvas ref={canvasRef} className="game-canvas" aria-label="Neon Reflex game canvas" />
            {showOverlay && (
              <div className="game-overlay">
                <h3>{playing ? 'Time!' : 'Ready?'}</h3>
                <p>
                  {playing
                    ? `Score: ${score}. Hit Start to play again.`
                    : 'Hit Start, then tap the gold orb. Each hit adds a point.'}
                </p>
                <button className="btn btn-primary magnetic" onClick={startGame}>Start Game</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}