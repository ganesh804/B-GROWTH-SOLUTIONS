'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Studio-rendered translucent Cobalt-Blue glass 3D growth sculpture
 * for the white-first B Growth Solutions homepage hero.
 */
export default function Hero3DVisual() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let renderer: any = null;
    let observer: ResizeObserver | null = null;
    let cancelled = false;

    async function initScene() {
      try {
        const THREE = await import('three');
        if (cancelled || !container) return;

        const width = container.clientWidth || 480;
        const height = container.clientHeight || 480;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
        camera.position.set(0, 0.15, 6.6);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        // Studio 3-point lighting for realistic glass reflections & depth
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
        keyLight.position.set(4.5, 6, 5.5);
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(0x93c5fd, 2.1);
        rimLight.position.set(-5, -3, 3.5);
        scene.add(rimLight);

        const fillLight = new THREE.PointLight(0x1853cf, 3.2, 14);
        fillLight.position.set(0, -1.5, 3);
        scene.add(fillLight);

        const root = new THREE.Group();
        scene.add(root);

        // Primary translucent Cobalt-Blue glass material
        const cobaltGlassMat = new THREE.MeshPhysicalMaterial({
          color: 0x1853cf,
          emissive: 0x0a2566,
          emissiveIntensity: 0.18,
          roughness: 0.09,
          metalness: 0.06,
          transmission: 0.72,
          transparent: true,
          opacity: 0.94,
          ior: 1.48,
          thickness: 1.5,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
        });

        // Secondary Ice-Blue frosted glass material
        const iceGlassMat = new THREE.MeshPhysicalMaterial({
          color: 0x60a5fa,
          emissive: 0x1e40af,
          emissiveIntensity: 0.12,
          roughness: 0.16,
          metalness: 0.08,
          transmission: 0.65,
          transparent: true,
          opacity: 0.85,
          ior: 1.42,
          thickness: 1.0,
          clearcoat: 0.9,
          clearcoatRoughness: 0.1,
        });

        // 1. Interconnected sculptural growth ribbon (TorusKnot)
        const knotGeo = new THREE.TorusKnotGeometry(1.12, 0.32, 160, 28, 2, 3);
        const knotMesh = new THREE.Mesh(knotGeo, cobaltGlassMat);
        root.add(knotMesh);

        // 2. Smooth ascending growth spheres (3 interconnected orbital nodes)
        const nodeGeo = new THREE.SphereGeometry(0.24, 32, 32);
        const node1 = new THREE.Mesh(nodeGeo, iceGlassMat);
        node1.position.set(1.75, 0.95, 0.45);
        root.add(node1);

        const node2 = new THREE.Mesh(nodeGeo, cobaltGlassMat);
        node2.scale.setScalar(0.75);
        node2.position.set(-1.65, -0.85, 0.6);
        root.add(node2);

        const node3 = new THREE.Mesh(nodeGeo, iceGlassMat);
        node3.scale.setScalar(0.58);
        node3.position.set(0.3, -1.75, -0.4);
        root.add(node3);

        // 3. Sleek orbital rings
        const ringGeo1 = new THREE.TorusGeometry(2.15, 0.018, 16, 110);
        const ringMat1 = new THREE.MeshStandardMaterial({
          color: 0x1853cf,
          roughness: 0.25,
          metalness: 0.55,
          transparent: true,
          opacity: 0.42,
        });
        const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
        ring1.rotation.x = Math.PI * 0.36;
        ring1.rotation.y = Math.PI * 0.15;
        root.add(ring1);

        const ringGeo2 = new THREE.TorusGeometry(2.45, 0.012, 16, 110);
        const ringMat2 = new THREE.MeshStandardMaterial({
          color: 0x60a5fa,
          roughness: 0.3,
          metalness: 0.4,
          transparent: true,
          opacity: 0.3,
        });
        const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
        ring2.rotation.x = -Math.PI * 0.28;
        ring2.rotation.z = Math.PI * 0.2;
        root.add(ring2);

        // 4. Subtle floating micro-particles
        const particleCount = 120;
        const positions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
          const theta = Math.PI * (1 + Math.sqrt(5)) * i;
          const r = 2.0 + (i % 6) * 0.16;
          positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
          positions[i * 3 + 1] = r * Math.cos(phi);
          positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const particleMat = new THREE.PointsMaterial({
          color: 0x1853cf,
          size: 0.045,
          transparent: true,
          opacity: 0.38,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        root.add(particles);

        // Smooth mouse parallax
        let targetX = 0;
        let targetY = 0;
        const onPointerMove = (e: PointerEvent) => {
          targetX = (e.clientX / window.innerWidth - 0.5) * 0.42;
          targetY = (e.clientY / window.innerHeight - 0.5) * 0.32;
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });

        observer = new ResizeObserver((entries) => {
          const entry = entries[0];
          if (!entry || !renderer) return;
          const w = entry.contentRect.width;
          const h = entry.contentRect.height;
          if (w > 0 && h > 0) {
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          }
        });
        observer.observe(container);

        const clock = new THREE.Clock();
        const animate = () => {
          if (cancelled) return;
          const t = clock.getElapsedTime();

          knotMesh.rotation.y = t * 0.18;
          knotMesh.rotation.x = Math.sin(t * 0.28) * 0.18;
          knotMesh.position.y = Math.sin(t * 0.9) * 0.08;

          node1.position.y = 0.95 + Math.sin(t * 1.1) * 0.12;
          node2.position.y = -0.85 + Math.cos(t * 1.0) * 0.1;
          node3.position.y = -1.75 + Math.sin(t * 1.2 + 1) * 0.1;

          ring1.rotation.z = t * 0.16;
          ring2.rotation.z = -t * 0.12;
          particles.rotation.y = t * 0.06;

          root.rotation.y += (targetX - root.rotation.y) * 0.045;
          root.rotation.x += (targetY - root.rotation.x) * 0.045;

          renderer.render(scene, camera);
          animationFrameId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
          window.removeEventListener('pointermove', onPointerMove);
          knotGeo.dispose();
          nodeGeo.dispose();
          ringGeo1.dispose();
          ringGeo2.dispose();
          particleGeo.dispose();
          cobaltGlassMat.dispose();
          iceGlassMat.dispose();
          ringMat1.dispose();
          ringMat2.dispose();
          particleMat.dispose();
        };
      } catch {
        setWebglReady(false);
        return undefined;
      }
    }

    let cleanupScene: (() => void) | undefined;
    initScene().then((fn) => {
      cleanupScene = fn;
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrameId);
      if (observer) observer.disconnect();
      if (cleanupScene) cleanupScene();
      if (renderer) renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[510px] flex items-center justify-center">
      {/* Soft Ice-Blue Studio Aura */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(24,83,207,0.14)_0%,rgba(147,197,253,0.18)_42%,transparent_72%)] blur-2xl pointer-events-none"
      />

      {/* Soft Ground Shadow Reflection */}
      <div
        aria-hidden="true"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-56 sm:w-64 h-7 rounded-full bg-[#1853CF]/12 blur-xl pointer-events-none"
      />

      {/* WebGL Sculpture Mount */}
      {webglReady ? (
        <div ref={mountRef} className="w-full h-full relative z-10" aria-hidden="true" />
      ) : (
        <div className="w-64 h-64 rounded-full border border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-xl flex items-center justify-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#1853CF]">
            B Growth Solutions
          </span>
        </div>
      )}

      {/* Subtle Editorial Glass Studio Pill */}
      <div className="hidden sm:flex items-center gap-3 absolute bottom-7 right-2 lg:right-4 z-20 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-blue-100 text-[#0B1420] shadow-[0_12px_30px_rgba(24,83,207,0.12)]">
        <span className="w-2 h-2 rounded-full bg-[#1853CF] animate-pulse" />
        <div className="text-[11px] leading-tight">
          <div className="font-bold tracking-wider uppercase text-[#0B1420]">Digital Growth Engine</div>
          <div className="text-slate-500 text-[10px]">Web · Brand · AI · n8n Automation</div>
        </div>
      </div>
    </div>
  );
}
