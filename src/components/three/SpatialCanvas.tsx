"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface SpatialCanvasProps {
  intensity?: "high" | "subtle";
}

export function SpatialCanvas({ intensity = "high" }: SpatialCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768;
    const particleCount =
      intensity === "subtle" ? 900 : isMobile ? 1200 : 2400;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x04060d, 0.032);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ------------------------------------------------------------------
    // 1. Custom GLSL Neural Particle Nebula
    // ------------------------------------------------------------------
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    const cyan = new THREE.Color("#22d3ee");
    const violet = new THREE.Color("#8b5cf6");
    const emerald = new THREE.Color("#34d399");

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 5 + Math.random() * 24;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = (Math.random() - 0.5) * 28;
      positions[i3 + 2] = radius * Math.cos(phi) - 6;

      const mixChoice = Math.random();
      const chosen =
        mixChoice < 0.45 ? cyan : mixChoice < 0.82 ? violet : emerald;
      colors[i3] = chosen.r;
      colors[i3 + 1] = chosen.g;
      colors[i3 + 2] = chosen.b;

      scales[i] = 0.6 + Math.random() * 2.1;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    particleGeo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const particleUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    };

    const particleMat = new THREE.ShaderMaterial({
      uniforms: particleUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uTime;
        uniform float uPixelRatio;
        uniform vec2 uMouse;
        uniform float uScroll;
        attribute vec3 aColor;
        attribute float aScale;
        attribute float aPhase;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vColor = aColor;
          vec3 pos = position;

          float wave = sin(uTime * 0.45 + aPhase + pos.x * 0.18) * 0.55;
          pos.y += wave + uScroll * 6.5;
          pos.x += cos(uTime * 0.32 + aPhase + pos.z * 0.15) * 0.4;

          // Interactive cursor deflection in view plane
          vec2 cursorWorld = uMouse * 10.0;
          float dist = distance(pos.xy, cursorWorld);
          float influence = smoothstep(5.5, 0.0, dist);
          vec2 pushDir = normalize(pos.xy - cursorWorld + vec2(0.001));
          pos.xy += pushDir * influence * 1.35;

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          gl_PointSize = aScale * (38.0 / max(-mvPosition.z, 2.0)) * uPixelRatio;
          vAlpha = smoothstep(42.0, 6.0, -mvPosition.z) * (0.45 + 0.35 * sin(uTime * 1.4 + aPhase));
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 2.2);
          gl_FragColor = vec4(vColor, glow * vAlpha);
        }
      `,
    });

    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // ------------------------------------------------------------------
    // 2. Central 3D Neural Polyhedron & Orbital Torus Rings
    // ------------------------------------------------------------------
    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobile ? 0 : 4.2, 0.4, -1.5);
    scene.add(coreGroup);

    const icoGeo = new THREE.IcosahedronGeometry(2.6, 1);
    const icoWireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const icoWire = new THREE.Mesh(icoGeo, icoWireMat);
    coreGroup.add(icoWire);

    const innerGeo = new THREE.OctahedronGeometry(1.45, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const torusGeo1 = new THREE.TorusGeometry(3.7, 0.02, 12, 110);
    const torusMat1 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.35,
    });
    const ring1 = new THREE.Mesh(torusGeo1, torusMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.14;
    coreGroup.add(ring1);

    const torusGeo2 = new THREE.TorusGeometry(4.45, 0.018, 12, 120);
    const torusMat2 = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.26,
    });
    const ring2 = new THREE.Mesh(torusGeo2, torusMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.32;
    coreGroup.add(ring2);

    const torusGeo3 = new THREE.TorusGeometry(5.15, 0.014, 10, 120);
    const torusMat3 = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.2,
    });
    const ring3 = new THREE.Mesh(torusGeo3, torusMat3);
    ring3.rotation.y = Math.PI * 0.45;
    coreGroup.add(ring3);

    // Orbiting satellite nodes
    const nodeGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const satColors = [0x22d3ee, 0xa78bfa, 0x34d399, 0x38bdf8];
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; tilt: number }[] = [];

    for (let i = 0; i < 6; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: satColors[i % satColors.length],
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      coreGroup.add(mesh);
      satellites.push({
        mesh,
        radius: 3.6 + (i % 3) * 0.72,
        speed: 0.45 + i * 0.12,
        offset: (i * Math.PI) / 3,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.3 + i * 0.12),
      });
    }

    // ------------------------------------------------------------------
    // 3. Secondary Floating Geometric Accents Along Scroll Depth
    // ------------------------------------------------------------------
    const floatersGroup = new THREE.Group();
    scene.add(floatersGroup);

    const floaterGeos = [
      new THREE.TetrahedronGeometry(0.65, 0),
      new THREE.OctahedronGeometry(0.55, 0),
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
    ];
    const floaterMeshes: THREE.Mesh[] = [];

    for (let i = 0; i < 10; i++) {
      const g = floaterGeos[i % floaterGeos.length];
      const m = new THREE.MeshBasicMaterial({
        color: satColors[i % satColors.length],
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(
        (i % 2 === 0 ? -1 : 1) * (6 + Math.random() * 6),
        -4 - i * 3.4,
        -4 - Math.random() * 6
      );
      floatersGroup.add(mesh);
      floaterMeshes.push(mesh);
    }

    // ------------------------------------------------------------------
    // Interaction & Animation Loop
    // ------------------------------------------------------------------
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let targetScroll = 0;
    let currentScroll = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = window.scrollY / maxScroll;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(dpr);
      particleUniforms.uPixelRatio.value = dpr;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;
      currentScroll += (targetScroll - currentScroll) * 0.06;

      particleUniforms.uTime.value = reducedMotion ? 0 : elapsed;
      particleUniforms.uMouse.value.set(currentMouse.x, currentMouse.y);
      particleUniforms.uScroll.value = currentScroll;

      // Scroll-choreographed camera movement
      camera.position.x = currentMouse.x * 1.45;
      camera.position.y = currentMouse.y * 0.9 - currentScroll * 4.5;
      camera.position.z = 18 - Math.sin(currentScroll * Math.PI) * 3.2;
      camera.lookAt(0, -currentScroll * 3.0, -2);

      // Rotate particle nebula subtly
      particleSystem.rotation.y = elapsed * 0.025 + currentMouse.x * 0.12;
      particleSystem.rotation.x = currentMouse.y * 0.08;

      // Core 3D geometry animation & cursor tilt
      if (!reducedMotion) {
        icoWire.rotation.y = elapsed * 0.22 + currentMouse.x * 0.45;
        icoWire.rotation.x = elapsed * 0.14 + currentMouse.y * 0.35;
        innerMesh.rotation.y = -elapsed * 0.35;
        innerMesh.rotation.z = elapsed * 0.25;

        ring1.rotation.z = elapsed * 0.25;
        ring2.rotation.y = -elapsed * 0.2;
        ring3.rotation.x = elapsed * 0.18;

        satellites.forEach((sat) => {
          const angle = elapsed * sat.speed + sat.offset;
          sat.mesh.position.set(
            Math.cos(angle) * sat.radius,
            Math.sin(angle) * sat.radius * Math.sin(sat.tilt),
            Math.sin(angle) * sat.radius * Math.cos(sat.tilt)
          );
        });

        floaterMeshes.forEach((mesh, idx) => {
          mesh.rotation.x = elapsed * (0.18 + idx * 0.02);
          mesh.rotation.y = elapsed * (0.22 + idx * 0.015);
        });
      }

      // Shift core smoothly down & left/right across scroll sections
      coreGroup.position.y = 0.4 - currentScroll * 10.5;
      coreGroup.position.x =
        (window.innerWidth < 768 ? 0 : 4.2) -
        Math.sin(currentScroll * Math.PI * 1.5) * 4.5 +
        currentMouse.x * 0.7;

      floatersGroup.position.y = currentScroll * 16;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);

      particleGeo.dispose();
      particleMat.dispose();
      icoGeo.dispose();
      icoWireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      torusGeo1.dispose();
      torusMat1.dispose();
      torusGeo2.dispose();
      torusMat2.dispose();
      torusGeo3.dispose();
      torusMat3.dispose();
      nodeGeo.dispose();
      satellites.forEach((s) => (s.mesh.material as THREE.Material).dispose());
      floaterGeos.forEach((g) => g.dispose());
      floaterMeshes.forEach((m) => (m.material as THREE.Material).dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
