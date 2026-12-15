// src/hero3d.js
import * as THREE from 'three';

export function initHero3D(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 7);

  // Torus knot (metallic gold)
  const geo = new THREE.TorusKnotGeometry(1.5, 0.48, 160, 24);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xD4AF37,
    metalness: 1,
    roughness: 0.22,
    emissive: 0x2a1f05,
    emissiveIntensity: 0.6
  });
  const knot = new THREE.Mesh(geo, mat);
  knot.position.x = 2.1;
  scene.add(knot);

  // Lights
  const key = new THREE.DirectionalLight(0xF2D58A, 2.2);
  key.position.set(4, 5, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xD4AF37, 30, 20);
  rim.position.set(-4, -3, 4);
  scene.add(rim);
  scene.add(new THREE.AmbientLight(0x1a1408, 1.2));

  // Particles
  const pGeo = new THREE.BufferGeometry();
  const count = 900;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    pos[i] = (Math.random() - 0.5) * 22;
    pos[i + 1] = (Math.random() - 0.5) * 14;
    pos[i + 2] = (Math.random() - 0.5) * 12 - 2;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0xF2D58A,
    size: 0.035,
    transparent: true,
    opacity: 0.75,
    depthWrite: false
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  let mouseX = 0, mouseY = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = null;

  const onMouseMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX = Math.max(-1, Math.min(1, mouseX));
    mouseY = Math.max(-1, Math.min(1, mouseY));
  };
  const onMouseLeave = () => { mouseX = 0; mouseY = 0; };

  const parent = canvas.parentElement || canvas;
  parent.addEventListener('mousemove', onMouseMove);
  parent.addEventListener('mouseleave', onMouseLeave);

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  const render = () => {
    const targetRotX = mouseY * 0.35;
    const targetRotY = mouseX * 0.55;

    if (!reduce) {
      knot.rotation.x += (targetRotX - knot.rotation.x) * 0.06;
      knot.rotation.y += (targetRotY - knot.rotation.y) * 0.06;
      knot.position.y = Math.sin(performance.now() * 0.0006) * 0.12;
      particles.rotation.y = mouseX * 0.18;
      particles.rotation.x = mouseY * 0.12;
      camera.position.x += (mouseX * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(render);
  };
  rafId = requestAnimationFrame(render);

  // Cleanup
  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    parent.removeEventListener('mousemove', onMouseMove);
    parent.removeEventListener('mouseleave', onMouseLeave);
    geo.dispose();
    mat.dispose();
    pGeo.dispose();
    pMat.dispose();
    renderer.dispose();
  };
}