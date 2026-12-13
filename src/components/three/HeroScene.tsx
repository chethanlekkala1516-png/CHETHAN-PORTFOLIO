import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface HeroSceneProps {
  /** Pauses all motion (user control + reduced-motion). Renders one static frame. */
  paused: boolean;
}

/**
 * Floating chrome orb with orbiting metallic rings, satellite spheres and a
 * particle field — lit violet / ice-blue, reacting to mouse movement.
 * Lazy-loaded by the Hero so three.js never blocks first paint.
 * Falls back to the CSS orb behind the canvas if WebGL is unavailable.
 */
export function HeroScene({ paused }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(paused);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setFailed(true);
      return;
    }

    const isSmallScreen = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    /* ─── Lights: electric violet + ice blue over the environment reflections ─── */
    const violetLight = new THREE.DirectionalLight(0x9b72ff, 3.2);
    violetLight.position.set(-4, 3, 4);
    const iceLight = new THREE.DirectionalLight(0x45d9c4, 2.6);
    iceLight.position.set(4, -2, 3);
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.1);
    rimLight.position.set(0, 4, -3);
    scene.add(violetLight, iceLight, rimLight, new THREE.AmbientLight(0x8890bb, 0.35));

    const group = new THREE.Group();
    scene.add(group);

    /* Chrome core */
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(1.32, 64, 64),
      new THREE.MeshStandardMaterial({
        color: 0xd7defc,
        metalness: 1,
        roughness: 0.13,
        envMapIntensity: 1.55,
      }),
    );
    group.add(core);

    /* Faint geometric shell */
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.86, 1),
      new THREE.MeshBasicMaterial({ color: 0x9b72ff, wireframe: true, transparent: true, opacity: 0.13 }),
    );
    group.add(shell);

    /* Orbital rings */
    const ringMatViolet = new THREE.MeshStandardMaterial({
      color: 0x9b72ff,
      metalness: 0.9,
      roughness: 0.28,
      emissive: 0x4a2fa3,
      emissiveIntensity: 0.55,
    });
    const ringMatIce = new THREE.MeshStandardMaterial({
      color: 0x45d9c4,
      metalness: 0.9,
      roughness: 0.28,
      emissive: 0x155e75,
      emissiveIntensity: 0.55,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.022, 16, 180), ringMatViolet);
    ringA.rotation.set(Math.PI / 2.35, 0.25, 0.4);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.016, 16, 200), ringMatIce);
    ringB.rotation.set(Math.PI / 1.8, -0.35, -0.6);
    group.add(ringA, ringB);

    /* Satellites */
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    const satColors = [0x9b72ff, 0x45d9c4, 0xe8e8f4, 0x9b72ff, 0x45d9c4];
    for (let i = 0; i < 5; i++) {
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.09 + (i % 2) * 0.04, 24, 24),
        new THREE.MeshStandardMaterial({ color: satColors[i], metalness: 1, roughness: 0.2, envMapIntensity: 1.4 }),
      );
      group.add(mesh);
      satellites.push({
        mesh,
        radius: 2.1 + i * 0.14,
        speed: 0.45 + i * 0.13,
        phase: (i / 5) * Math.PI * 2,
        tilt: 0.35 + i * 0.22,
      });
    }

    /* Particle field */
    const particleCount = isSmallScreen ? 350 : 700;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3 + Math.random() * 3.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: 0xa9c2ff,
        size: 0.035,
        transparent: true,
        opacity: 0.75,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    scene.add(particles);

    /* ─── Interaction: gentle mouse parallax ─── */
    let targetX = 0;
    let targetY = 0;
    const onMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    /* ─── Resize ─── */
    const resize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    /* ─── Render loop (paused by visibility, user control, reduced motion) ─── */
    const clock = new THREE.Clock();
    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      const active = !pausedRef.current && !document.hidden;

      if (active) {
        core.rotation.y = t * 0.16;
        shell.rotation.y = -t * 0.07;
        shell.rotation.x = t * 0.045;
        ringA.rotation.z = t * 0.12;
        ringB.rotation.z = -t * 0.09;
        for (const s of satellites) {
          const a = t * s.speed + s.phase;
          s.mesh.position.set(Math.cos(a) * s.radius, Math.sin(a) * s.radius * Math.sin(s.tilt), Math.sin(a) * s.radius * Math.cos(s.tilt));
        }
        particles.rotation.y = t * 0.02;
        group.position.y = Math.sin(t * 0.8) * 0.12;
        group.rotation.x += (targetY * 0.22 - group.rotation.x) * 0.045;
        group.rotation.y += (targetX * 0.35 - group.rotation.y) * 0.045;
      }
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const mat = obj.material as THREE.Material | THREE.Material[];
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
      pmrem.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, []);

  if (failed) return null;

  return <div ref={containerRef} className="absolute inset-0" aria-hidden="true" />;
}
