// Three.js hero background: soft aurora nebula glows + starfield particles.
// No torus knot / hard edges / lines. Mouse parallax, reduced-motion safe.
import * as THREE from 'three';

function glowTexture(inner, outer) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, inner); g.addColorStop(0.45, outer); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}
function dotTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.4, 'rgba(255,255,255,.7)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export function initHero3D(canvas) {
  if (!canvas) return () => {};
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    canvas.style.background = 'radial-gradient(circle at 70% 40%,rgba(255,90,54,.18),transparent 55%),radial-gradient(circle at 25% 65%,rgba(212,175,55,.16),transparent 55%)';
    return () => {};
  }
  const dpr = () => Math.min(window.devicePixelRatio, 1.7);
  renderer.setPixelRatio(dpr());
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 8);

  // Soft nebula glow sprites (ember, gold, violet) — feathered, no edges.
  const glows = [
    { tex: glowTexture('rgba(255,110,60,.55)', 'rgba(255,90,54,.16)'), pos: [2.6, 1.0, -2], scale: 6.2, speed: 0.11 },
    { tex: glowTexture('rgba(242,213,138,.50)', 'rgba(212,175,55,.14)'), pos: [-2.8, -0.6, -2.5], scale: 7, speed: 0.08 },
    { tex: glowTexture('rgba(150,100,255,.34)', 'rgba(120,70,220,.10)'), pos: [0.3, -1.9, -3], scale: 5.8, speed: 0.06 },
  ].map(({ tex, pos, scale, speed }) => {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.42,
    }));
    sp.position.set(...pos); sp.scale.set(scale, scale, 1);
    sp.userData = { baseY: pos[1], baseX: pos[0], speed };
    scene.add(sp);
    return sp;
  });

  const dot = dotTexture();
  function particles(count, size, spread, color, opacity) {
    const geo = new THREE.BufferGeometry();
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < arr.length; i++) arr[i] = (Math.random() - 0.5) * spread;
    geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return new THREE.Points(geo, new THREE.PointsMaterial({
      color, size, map: dot, transparent: true, opacity, depthWrite: false,
      blending: THREE.AdditiveBlending, sizeAttenuation: true,
    }));
  }
  const stars = particles(650, 0.055, 15, 0xf2d58a, 0.75);
  const dust = particles(420, 0.032, 11, 0xffb27a, 0.55);
  scene.add(stars, dust);

  const mouse = { x: 0, y: 0 };
  const onMove = (e) => {
    mouse.x = e.clientX / window.innerWidth - 0.5;
    mouse.y = e.clientY / window.innerHeight - 0.5;
  };
  const onResize = () => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(dpr());
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', onResize);

  let raf = 0;
  const clock = new THREE.Clock();
  const tick = () => {
    const t = clock.getElapsedTime();
    glows.forEach((sp, i) => {
      sp.position.y = sp.userData.baseY + Math.sin(t * sp.userData.speed + i * 2.1) * 0.35;
      sp.position.x = sp.userData.baseX + Math.cos(t * sp.userData.speed * 0.8 + i) * 0.3;
    });
    stars.rotation.y = t * 0.018;
    dust.rotation.y = -t * 0.012;
    camera.position.x += (mouse.x * 0.7 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.y * 0.45 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };
  if (reduced) renderer.render(scene, camera);
  else tick();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', onResize);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    renderer.dispose();
  };
}
