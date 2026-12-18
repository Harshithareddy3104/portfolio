"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const CONSTELLATION_LABELS = [
  "Python",
  "Django",
  "React.js",
  "TypeScript",
  "Deep Learning",
  "LSTM / GRU",
  "NLP",
  "RestAPI",
  "MySQL",
  "SQLite",
  "JavaScript",
  "Java",
  "Power BI",
  "Git / GitHub",
];

export function SkillConstellation3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeSkill, setActiveSkill] = useState<string>("Python & AI/ML Core");

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0, 11.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Outer geodesic wireframe sphere
    const cageGeo = new THREE.IcosahedronGeometry(3.25, 2);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    group.add(cage);

    // Inner glowing core
    const coreGeo = new THREE.OctahedronGeometry(1.1, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Skill nodes distributed on Fibonacci sphere
    const nodeGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const palette = [0x22d3ee, 0xa78bfa, 0x34d399];
    const nodePositions: THREE.Vector3[] = [];
    const nodes: THREE.Mesh[] = [];

    const total = CONSTELLATION_LABELS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      const pos = new THREE.Vector3(
        Math.cos(theta) * r * 3.35,
        y * 3.35,
        Math.sin(theta) * r * 3.35
      );
      nodePositions.push(pos);

      const mat = new THREE.MeshBasicMaterial({
        color: palette[i % palette.length],
      });
      const node = new THREE.Mesh(nodeGeo, mat);
      node.position.copy(pos);
      node.userData = { label: CONSTELLATION_LABELS[i], baseColor: palette[i % palette.length] };
      group.add(node);
      nodes.push(node);
    }

    // Synaptic lines connecting nearby nodes
    const linePoints: THREE.Vector3[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 3.6) {
          linePoints.push(nodePositions[i], nodePositions[j]);
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.22,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // Drag & raycast interaction
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    const vel = { x: 0.004, y: 0.007 };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        vel.y = dx * 0.008;
        vel.x = dy * 0.008;
        prevPointer = { x: e.clientX, y: e.clientY };
      } else {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(nodes, false);
        nodes.forEach((n) => n.scale.setScalar(1));
        if (hits.length > 0) {
          const hit = hits[0].object as THREE.Mesh;
          hit.scale.setScalar(1.65);
          setActiveSkill(String(hit.userData.label));
        }
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const tick = () => {
      const t = clock.getElapsedTime();
      group.rotation.y += vel.y;
      group.rotation.x += vel.x;

      if (!isDragging) {
        vel.x += (0.0018 - vel.x) * 0.04;
        vel.y += (0.0055 - vel.y) * 0.04;
      }

      core.rotation.y = -t * 0.65;
      core.rotation.x = t * 0.4;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);

      cageGeo.dispose();
      cageMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      nodeGeo.dispose();
      nodes.forEach((n) => (n.material as THREE.Material).dispose());
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div
      data-cursor="DRAG 3D"
      className="glass-panel relative flex h-[380px] w-full flex-col items-center justify-between overflow-hidden rounded-3xl p-5"
    >
      <div className="z-10 flex w-full items-center justify-between">
        <span className="font-mono text-[11px] tracking-[0.2em] text-cyan-300/90 uppercase">
          Interactive 3D Stack Orb
        </span>
        <span className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-200">
          Drag / Hover Nodes
        </span>
      </div>

      <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />

      <div className="z-10 mt-auto flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/75 px-4 py-1.5 backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        <span className="font-mono text-xs text-slate-200">{activeSkill}</span>
      </div>
    </div>
  );
}
