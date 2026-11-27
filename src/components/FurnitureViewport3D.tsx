import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  MATERIAL_OPTIONS,
  resolveFurnitureTitle,
} from '../data/furnimekData';
import { useI18n } from '../i18n/LanguageContext';
import { FurnitureCategory, MaterialOption, StudioConfig } from '../types';

export type CameraPreset = 'iso' | 'front' | 'side' | 'top';

interface FurnitureViewport3DProps {
  config: StudioConfig;
  arRoomMode: boolean;
  showGuides: boolean;
  cameraPreset: CameraPreset;
  turntableActive: boolean;
  zoomTrigger: { delta: number; seq: number } | null;
  onPresetUserOverride?: () => void;
}

// Reusable math scratch objects outside render loop (zero GC)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3(0, 0.85, 0);

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createProceduralWoodTexture(
  matOpt: MaterialOption,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = matOpt.hex;
    ctx.fillRect(0, 0, 512, 512);

    if (matOpt.pattern === 'cane') {
      // Woven rattan cane mesh pattern
      ctx.fillStyle = matOpt.secondaryHex;
      const step = 24;
      for (let y = 0; y < 512; y += step) {
        for (let x = 0; x < 512; x += step) {
          ctx.fillRect(x + 2, y + 8, step - 4, 6);
          ctx.fillRect(x + 8, y + 2, 6, step - 4);
        }
      }
      ctx.strokeStyle = 'rgba(40, 26, 12, 0.25)';
      ctx.lineWidth = 1.5;
      for (let i = -512; i < 1024; i += step) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 512, 512);
        ctx.stroke();
      }
    } else if (matOpt.pattern === 'wood') {
      // Natural vertical architectural timber grain
      const base = new THREE.Color(matOpt.hex);
      const sec = new THREE.Color(matOpt.secondaryHex);
      for (let i = 0; i < 180; i++) {
        const x = (i / 180) * 512;
        const alpha = 0.08 + ((Math.sin(i * 1.7) + 1) * 0.5) * matOpt.grainContrast;
        ctx.strokeStyle = `rgba(${Math.round(sec.r * 255)}, ${Math.round(
          sec.g * 255
        )}, ${Math.round(sec.b * 255)}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1 + (i % 3);
        ctx.beginPath();
        ctx.moveTo(x, 0);
        for (let y = 0; y <= 512; y += 32) {
          const wave = Math.sin(y * 0.015 + i * 0.4) * 3.5;
          ctx.lineTo(x + wave, y);
        }
        ctx.stroke();
      }
      // Subtle micro-pores
      ctx.fillStyle = `rgba(${Math.round(base.r * 120)}, ${Math.round(
        base.g * 120
      )}, ${Math.round(base.b * 120)}, 0.14)`;
      for (let p = 0; p < 340; p++) {
        const px = (p * 73) % 512;
        const py = (p * 139) % 512;
        ctx.fillRect(px, py, 1.5, 10 + (p % 14));
      }
    } else {
      // Matte lacquer subtle micro-speckle
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      for (let i = 0; i < 600; i++) {
        ctx.fillRect((i * 97) % 512, (i * 53) % 512, 2, 2);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, maxAnisotropy || 1);
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    grad.addColorStop(0, 'rgba(30, 27, 22, 0.34)');
    grad.addColorStop(0.55, 'rgba(30, 27, 22, 0.14)');
    grad.addColorStop(1, 'rgba(30, 27, 22, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function buildFurnitureGroup(
  config: StudioConfig,
  woodMat: THREE.MeshStandardMaterial,
  accentWoodMat: THREE.MeshStandardMaterial,
  brassMat: THREE.MeshPhysicalMaterial,
  obsidianMat: THREE.MeshStandardMaterial,
  linenMat: THREE.MeshStandardMaterial,
  mirrorMat: THREE.MeshPhysicalMaterial,
  ledMat: THREE.MeshStandardMaterial,
  doorOpenFactor: number
): { group: THREE.Group; centerHeight: number } {
  const group = new THREE.Group();

  // Convert cm to meters
  const W = config.width / 100;
  const H = config.height / 100;
  const D = config.depth / 100;
  const t = 0.032; // panel thickness 3.2cm

  const addBox = (
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    parent: THREE.Object3D = group,
    castShadow = true
  ) => {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const addCyl = (
    rTop: number,
    rBot: number,
    h: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    rotZ = 0,
    rotX = 0,
    parent: THREE.Object3D = group
  ) => {
    const geo = new THREE.CylinderGeometry(rTop, rBot, h, 20);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.rotation.z = rotZ;
    mesh.rotation.x = rotX;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const cat: FurnitureCategory = config.furnitureType;

  if (cat === 'wardrobe') {
    const plinthH = 0.1;
    const bodyH = H - plinthH;

    // 1. Recessed Nordic plinth legs (4 corners + cross rail)
    const legInsetX = W / 2 - 0.1;
    const legInsetZ = D / 2 - 0.08;
    [
      [-legInsetX, -legInsetZ],
      [legInsetX, -legInsetZ],
      [-legInsetX, legInsetZ],
      [legInsetX, legInsetZ],
    ].forEach(([lx, lz]) => {
      addCyl(0.028, 0.02, plinthH, lx, plinthH / 2, lz, obsidianMat);
    });
    addBox(W - 0.14, 0.035, D - 0.12, 0, plinthH - 0.017, 0, obsidianMat);

    // 2. Outer Carcass Shell
    addBox(W, t, D, 0, plinthH + t / 2, 0, woodMat); // bottom
    addBox(W, t, D, 0, H - t / 2, 0, woodMat); // top
    addBox(t, bodyH - t * 2, D, -W / 2 + t / 2, plinthH + bodyH / 2, 0, woodMat); // left
    addBox(t, bodyH - t * 2, D, W / 2 - t / 2, plinthH + bodyH / 2, 0, woodMat); // right
    addBox(W - t * 2, bodyH - t * 2, 0.018, 0, plinthH + bodyH / 2, -D / 2 + 0.009, accentWoodMat); // back
    // Center vertical divider
    addBox(0.024, bodyH - t * 2, D - 0.05, 0, plinthH + bodyH / 2, -0.01, accentWoodMat);

    // 3. Internal Modules (Visible through open/exploded doors)
    // Top shelf
    const shelfY = plinthH + bodyH * 0.78;
    addBox(W - t * 2 - 0.01, 0.024, D - 0.08, 0, shelfY, -0.01, accentWoodMat);

    if (config.modules.hangingRod) {
      // Left bay steel hanging rod + brackets
      const rodGeo = new THREE.CylinderGeometry(0.014, 0.014, W / 2 - t * 2, 16);
      rodGeo.rotateZ(Math.PI / 2);
      const rod = new THREE.Mesh(rodGeo, brassMat);
      rod.position.set(-W / 4, shelfY - 0.09, 0.02);
      rod.castShadow = true;
      group.add(rod);
    }

    if (config.modules.drawers) {
      // Right bay 4-drawer tier stack
      const tierH = bodyH * 0.42;
      const drawerCount = 4;
      const singleH = tierH / drawerCount - 0.008;
      for (let i = 0; i < drawerCount; i++) {
        const dy = plinthH + t + singleH / 2 + i * (singleH + 0.008);
        addBox(W / 2 - t * 2.2, singleH, D - 0.09, W / 4, dy, -0.01, linenMat);
        // Brass drawer knob
        addCyl(0.011, 0.011, 0.018, W / 4, dy, D / 2 - 0.045, brassMat, 0, Math.PI / 2);
      }
    }

    if (config.modules.led) {
      // Warm 2700K LED top strip
      addBox(W - 0.14, 0.012, 0.018, 0, H - t - 0.01, D / 2 - 0.09, ledMat, group, false);
    }

    // 4. Front Doors (Left fluted door + Right modular wing)
    const doorW = W / 2 - 0.006;
    const doorH = bodyH - 0.012;
    const doorY = plinthH + bodyH / 2;

    // Left door pivot at outer left edge
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-W / 2 + 0.004, doorY, D / 2 + 0.002);
    leftPivot.rotation.y = -doorOpenFactor * 1.15;
    addBox(doorW, doorH, 0.024, doorW / 2, 0, 0, woodMat, leftPivot);
    // Vertical architectural fluting ribs on left door
    const fluteCount = 6;
    for (let f = 0; f < fluteCount; f++) {
      const fx = 0.06 + (f / (fluteCount - 1)) * (doorW - 0.12);
      addBox(0.014, doorH - 0.06, 0.008, fx, 0, 0.015, accentWoodMat, leftPivot);
    }
    // Brushed brass vertical handle
    addBox(0.014, 0.34, 0.02, doorW - 0.045, 0.05, 0.02, brassMat, leftPivot);

    if (config.modules.mirror) {
      // Internal Bronze Mirror mounted on inside face of left door
      addBox(doorW * 0.72, doorH * 0.76, 0.008, doorW / 2, 0, -0.015, mirrorMat, leftPivot, false);
    }
    group.add(leftPivot);

    // Right door pivot at outer right edge
    const rightPivot = new THREE.Group();
    rightPivot.position.set(W / 2 - 0.004, doorY, D / 2 + 0.002);
    rightPivot.rotation.y = doorOpenFactor * 1.15;
    addBox(doorW, doorH * 0.62, 0.024, -doorW / 2, doorH * 0.19, 0, linenMat, rightPivot);
    addBox(doorW, doorH * 0.36, 0.024, -doorW / 2, -doorH * 0.32, 0, woodMat, rightPivot);
    addBox(0.014, 0.34, 0.02, -doorW + 0.045, 0.05, 0.02, brassMat, rightPivot);
    group.add(rightPivot);

    return { group, centerHeight: H * 0.5 };
  }

  if (cat === 'sofa') {
    const legH = 0.18;
    const baseH = 0.1;
    const seatH = 0.17;
    const armW = 0.16;
    const seatY = legH + baseH + seatH / 2;

    // 4 tapered oak legs + brass ferrules
    const lx = W / 2 - 0.12;
    const lz = D / 2 - 0.12;
    [
      [-lx, -lz],
      [lx, -lz],
      [-lx, lz],
      [lx, lz],
    ].forEach(([px, pz]) => {
      addCyl(0.026, 0.017, legH, px, legH / 2, pz, accentWoodMat);
      addCyl(0.019, 0.017, 0.035, px, 0.018, pz, brassMat);
    });

    // Timber base rail
    addBox(W - 0.06, baseH, D - 0.06, 0, legH + baseH / 2, 0, woodMat);

    // 3 plush linen seat cushions (separated slightly when exploded/doorsOpen)
    const innerW = W - armW * 2 - 0.04;
    const cushionW = innerW / 3 - 0.012;
    for (let i = -1; i <= 1; i++) {
      addBox(
        cushionW,
        seatH,
        D - 0.14,
        i * (cushionW + 0.014),
        seatY + doorOpenFactor * 0.08,
        0.04 + doorOpenFactor * 0.06,
        linenMat
      );
      // Backrest cushion
      addBox(
        cushionW,
        H - (legH + baseH + seatH * 0.5),
        0.18,
        i * (cushionW + 0.014),
        seatY + (H - legH - baseH) * 0.42,
        -D / 2 + 0.14,
        linenMat
      );
    }

    // Back timber frame
    addBox(W - 0.04, H - legH - 0.12, 0.06, 0, legH + (H - legH) / 2, -D / 2 + 0.04, woodMat);

    // Sculpted armrests
    addBox(armW, H * 0.52, D - 0.04, -W / 2 + armW / 2 + 0.01, legH + H * 0.26, 0, linenMat);
    addBox(armW, H * 0.52, D - 0.04, W / 2 - armW / 2 - 0.01, legH + H * 0.26, 0, linenMat);

    return { group, centerHeight: H * 0.48 };
  }

  if (cat === 'bed') {
    const legH = 0.14;
    const deckH = 0.08;
    const mattH = 0.22;
    const nightW = 0.34;
    const frameW = W;
    const frameD = D;

    // Platform legs
    const lx = frameW / 2 - 0.2;
    const lz = frameD / 2 - 0.18;
    [
      [-lx, -lz],
      [lx, -lz],
      [-lx, lz],
      [lx, lz],
    ].forEach(([px, pz]) => {
      addCyl(0.032, 0.025, legH, px, legH / 2, pz, obsidianMat);
    });

    // Low timber deck
    addBox(frameW, deckH, frameD, 0, legH + deckH / 2, 0, woodMat);

    // Slatted architectural headboard
    const hbH = H - legH;
    addBox(frameW + 0.68, hbH, 0.055, 0, legH + hbH / 2, -frameD / 2 + 0.03, accentWoodMat);
    // Floating cantilevered nightstands on left & right
    addBox(nightW, 0.14, 0.36, -frameW / 2 - nightW / 2 - 0.02, legH + 0.18, -frameD / 2 + 0.24, woodMat);
    addBox(nightW, 0.14, 0.36, frameW / 2 + nightW / 2 + 0.02, legH + 0.18, -frameD / 2 + 0.24, woodMat);
    addBox(0.08, 0.014, 0.02, -frameW / 2 - nightW / 2 - 0.02, legH + 0.18, -frameD / 2 + 0.43, brassMat);
    addBox(0.08, 0.014, 0.02, frameW / 2 + nightW / 2 + 0.02, legH + 0.18, -frameD / 2 + 0.43, brassMat);

    // Mattress & Pillows
    addBox(
      frameW - 0.14,
      mattH,
      frameD - 0.18,
      0,
      legH + deckH + mattH / 2 + doorOpenFactor * 0.12,
      0.04,
      linenMat
    );
    addBox(frameW * 0.38, 0.1, 0.32, -frameW * 0.22, legH + deckH + mattH + 0.05 + doorOpenFactor * 0.14, -frameD / 2 + 0.3, linenMat);
    addBox(frameW * 0.38, 0.1, 0.32, frameW * 0.22, legH + deckH + mattH + 0.05 + doorOpenFactor * 0.14, -frameD / 2 + 0.3, linenMat);

    return { group, centerHeight: H * 0.45 };
  }

  if (cat === 'table') {
    const topThick = 0.042;
    const legH = H - topThick;

    // Book-matched tabletop (split subtly when exploded)
    const halfW = W / 2 - 0.002;
    addBox(halfW, topThick, D, -halfW / 2 - doorOpenFactor * 0.08, H - topThick / 2, 0, woodMat);
    addBox(halfW, topThick, D, halfW / 2 + doorOpenFactor * 0.08, H - topThick / 2, 0, accentWoodMat);

    // Central brass butterfly extension rail
    addBox(W * 0.65, 0.025, 0.09, 0, H - topThick - 0.012, 0, brassMat);

    // Sculptural A-frame trestle legs
    const trestleX = W * 0.33;
    [-trestleX, trestleX].forEach((tx) => {
      addBox(0.075, legH, 0.075, tx, legH / 2, -D * 0.28, woodMat);
      addBox(0.075, legH, 0.075, tx, legH / 2, D * 0.28, woodMat);
      addBox(0.06, 0.06, D * 0.66, tx, legH * 0.22, 0, accentWoodMat);
    });
    // Longitudinal stretcher beam
    addBox(trestleX * 2, 0.055, 0.065, 0, legH * 0.22, 0, obsidianMat);

    return { group, centerHeight: H * 0.5 };
  }

  if (cat === 'desk') {
    const topThick = 0.036;
    const legH = H - topThick;

    // Chamfered desktop
    addBox(W, topThick, D, 0, H - topThick / 2, 0, woodMat);
    // Rear magnetic cable trunking channel
    addBox(W - 0.16, 0.07, 0.1, 0, H - topThick - 0.035, -D / 2 + 0.09, obsidianMat);
    // Dual brass AC grommets on top surface
    addCyl(0.03, 0.03, 0.006, -W * 0.28, H + 0.002, -D * 0.34, brassMat);
    addCyl(0.03, 0.03, 0.006, W * 0.28, H + 0.002, -D * 0.34, brassMat);

    // Under-desk slim pencil drawer (slides out when doorsOpen)
    addBox(
      W * 0.48,
      0.085,
      D * 0.55,
      -W * 0.16,
      H - topThick - 0.055,
      D * 0.12 + doorOpenFactor * 0.18,
      accentWoodMat
    );
    addBox(0.11, 0.012, 0.018, -W * 0.16, H - topThick - 0.055, D * 0.4 + doorOpenFactor * 0.18, brassMat);

    // 4 splayed architectural legs
    const lx = W / 2 - 0.09;
    const lz = D / 2 - 0.09;
    [
      [-lx, -lz, 0.08],
      [lx, -lz, -0.08],
      [-lx, lz, 0.08],
      [lx, lz, -0.08],
    ].forEach(([px, pz, rz]) => {
      addCyl(0.025, 0.018, legH, px, legH / 2, pz, woodMat, rz);
    });

    return { group, centerHeight: H * 0.52 };
  }

  if (cat === 'bookshelf') {
    const legH = 0.12;
    const bodyH = H - legH;
    const shelfCount = Math.max(3, Math.min(7, config.modules.shelvesCount || 5));

    // Tapered frame legs
    const lx = W / 2 - 0.08;
    const lz = D / 2 - 0.06;
    [
      [-lx, -lz],
      [lx, -lz],
      [-lx, lz],
      [lx, lz],
    ].forEach(([px, pz]) => {
      addCyl(0.022, 0.016, legH, px, legH / 2, pz, obsidianMat);
    });

    // Side stiles + thin architectural back panel
    addBox(t, bodyH, D, -W / 2 + t / 2, legH + bodyH / 2, 0, woodMat);
    addBox(t, bodyH, D, W / 2 - t / 2, legH + bodyH / 2, 0, woodMat);
    addBox(W - t * 2, bodyH, 0.014, 0, legH + bodyH / 2, -D / 2 + 0.007, accentWoodMat);

    // Shelves + alternating architectural vertical cubby dividers
    for (let s = 0; s < shelfCount; s++) {
      const ratio = s / (shelfCount - 1);
      const sy = legH + t / 2 + ratio * (bodyH - t);
      addBox(W - t * 2, 0.028, D, 0, sy, 0, woodMat);

      if (s < shelfCount - 1) {
        const nextSy = legH + t / 2 + ((s + 1) / (shelfCount - 1)) * (bodyH - t);
        const tierH = nextSy - sy - 0.028;
        const divX = (s % 2 === 0 ? -1 : 1) * W * 0.16;
        addBox(0.022, tierH, D - 0.03, divX, sy + tierH / 2 + 0.014, 0, accentWoodMat);
      }
    }

    // Optional warm LED upper cove
    if (config.modules.led) {
      addBox(W - 0.12, 0.01, 0.016, 0, H - t - 0.015, D / 2 - 0.05, ledMat, group, false);
    }

    // Optional lower drawer compartment
    if (config.modules.drawers) {
      const lowerH = (bodyH - t) / (shelfCount - 1) - 0.03;
      addBox(
        W - t * 2 - 0.02,
        lowerH,
        D - 0.04,
        0,
        legH + t + lowerH / 2,
        doorOpenFactor * 0.14,
        linenMat
      );
      addBox(0.14, 0.014, 0.018, 0, legH + t + lowerH / 2, D / 2 + doorOpenFactor * 0.14, brassMat);
    }

    return { group, centerHeight: H * 0.5 };
  }

  if (cat === 'cabinet') {
    const legH = 0.14;
    const bodyH = H - legH;
    const doors = Math.max(2, Math.min(4, config.modules.doorsCount || 2));

    // Recessed solid plinth legs
    const lx = W / 2 - 0.09;
    const lz = D / 2 - 0.07;
    [
      [-lx, -lz],
      [lx, -lz],
      [-lx, lz],
      [lx, lz],
    ].forEach(([px, pz]) => {
      addCyl(0.024, 0.018, legH, px, legH / 2, pz, obsidianMat);
    });

    // Outer carcass
    addBox(W, t, D, 0, legH + t / 2, 0, woodMat);
    addBox(W, t, D, 0, H - t / 2, 0, woodMat);
    addBox(t, bodyH - t * 2, D, -W / 2 + t / 2, legH + bodyH / 2, 0, woodMat);
    addBox(t, bodyH - t * 2, D, W / 2 - t / 2, legH + bodyH / 2, 0, woodMat);
    addBox(W - t * 2, bodyH - t * 2, 0.016, 0, legH + bodyH / 2, -D / 2 + 0.008, accentWoodMat);

    // Internal shelves
    const shelves = Math.max(2, Math.min(5, config.modules.shelvesCount || 3));
    for (let s = 1; s < shelves; s++) {
      const sy = legH + (s / shelves) * bodyH;
      addBox(W - t * 2, 0.022, D - 0.06, 0, sy, -0.01, accentWoodMat);
    }

    // Swinging cabinet doors
    const innerW = W - t * 2;
    const doorW = innerW / doors - 0.006;
    const doorH = bodyH - t * 2 - 0.008;
    for (let d = 0; d < doors; d++) {
      const isLeft = d < doors / 2;
      const startX = -innerW / 2 + d * (innerW / doors);
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? startX : startX + doorW, legH + bodyH / 2, D / 2 + 0.002);
      pivot.rotation.y = isLeft ? -doorOpenFactor * 1.1 : doorOpenFactor * 1.1;
      addBox(doorW, doorH, 0.022, isLeft ? doorW / 2 : -doorW / 2, 0, 0, woodMat, pivot);
      addBox(
        0.014,
        0.18,
        0.018,
        isLeft ? doorW - 0.035 : -doorW + 0.035,
        0.05,
        0.018,
        brassMat,
        pivot
      );
      group.add(pivot);
    }

    if (config.modules.led) {
      addBox(W - 0.14, 0.012, 0.018, 0, H - t - 0.012, D / 2 - 0.08, ledMat, group, false);
    }

    return { group, centerHeight: H * 0.5 };
  }

  // Sideboard / Fluted Console
  const legH = 0.18;
  const bodyH = H - legH;
  // Blackened steel sled base
  [-W * 0.38, W * 0.38].forEach((sx) => {
    addBox(0.028, legH, D - 0.06, sx, legH / 2, 0, obsidianMat);
  });
  addBox(W * 0.78, 0.022, 0.028, 0, 0.02, -D * 0.25, obsidianMat);
  addBox(W * 0.78, 0.022, 0.028, 0, 0.02, D * 0.25, obsidianMat);

  // Carcass
  addBox(W, t, D, 0, legH + t / 2, 0, woodMat);
  addBox(W, t, D, 0, H - t / 2, 0, woodMat);
  addBox(t, bodyH - t * 2, D, -W / 2 + t / 2, legH + bodyH / 2, 0, woodMat);
  addBox(t, bodyH - t * 2, D, W / 2 - t / 2, legH + bodyH / 2, 0, woodMat);
  addBox(W - t * 2, bodyH - t * 2, 0.018, 0, legH + bodyH / 2, -D / 2 + 0.01, accentWoodMat);

  // Fluted tamboured sliding doors
  const doorW = (W - t * 2) / 2;
  const slideOffset = doorOpenFactor * (doorW * 0.45);
  addBox(doorW, bodyH - t * 2, 0.02, -doorW / 2 + slideOffset, legH + bodyH / 2, D / 2 - 0.015, accentWoodMat);
  addBox(doorW, bodyH - t * 2, 0.02, doorW / 2 - slideOffset, legH + bodyH / 2, D / 2 - 0.035, woodMat);
  addBox(0.014, 0.14, 0.016, -0.06 + slideOffset, legH + bodyH / 2, D / 2, brassMat);

  return { group, centerHeight: H * 0.5 };
}

export const FurnitureViewport3D: React.FC<FurnitureViewport3DProps> = ({
  config,
  arRoomMode,
  showGuides,
  cameraPreset,
  turntableActive,
  zoomTrigger,
  onPresetUserOverride,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);
  const { lang, t, formatNumber } = useI18n();

  const viewportLabels = {
    aria: t('studio.viewportAria'),
    title: resolveFurnitureTitle(config.title, lang, config.titleLocalized),
    w: t('studio.dimW'),
    h: t('studio.dimH'),
    d: t('studio.dimD'),
    cm: t('common.cm'),
    clearanceOk: t('studio.clearanceOk'),
    widthStr: formatNumber(config.width),
    heightStr: formatNumber(config.height),
    depthStr: formatNumber(config.depth),
  };

  // Mutable refs so scene persists without re-mounting WebGLRenderer
  const configRef = useRef(config);
  configRef.current = config;
  const turntableRef = useRef(turntableActive);
  turntableRef.current = turntableActive;
  const arRoomRef = useRef(arRoomMode);
  arRoomRef.current = arRoomMode;

  const sceneApiRef = useRef<{
    rebuildModel: () => void;
    setPreset: (preset: CameraPreset) => void;
    zoomBy: (delta: number) => void;
    updateRoomBackdrop: (ar: boolean) => void;
    requestRender: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgDefault = new THREE.Color('#faf3e9');
    const bgAr = new THREE.Color('#eae1d5');
    scene.background = bgDefault;
    scene.fog = new THREE.Fog(0xfaf3e9, 7, 16);

    // Procedural RoomEnvironment IBL
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(2.4, 1.85, 2.75);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0.85, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 1.3;
    controls.maxDistance = 6.2;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.update();

    // Three-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xf6f8fc, 0xd9cbb8, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1de, 1.85);
    keyLight.position.set(3.4, 4.8, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.4;
    keyLight.shadow.camera.right = 2.4;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -2.4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd9e8f5, 0.65);
    rimLight.position.set(-3.2, 2.8, -3.5);
    scene.add(rimLight);

    // Ground floor & grid + soft contact shadow
    const floorGeo = new THREE.PlaneGeometry(18, 18);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xf4ede3,
      roughness: 0.92,
      metalness: 0.0,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = 0;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const gridHelper = new THREE.GridHelper(10, 20, 0xd8cfc4, 0xe8e1d8);
    gridHelper.position.y = 0.004;
    scene.add(gridHelper);

    const shadowTex = createContactShadowTexture();
    const contactMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.55,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const contactPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.8), contactMat);
    contactPlane.rotation.x = -Math.PI / 2;
    contactPlane.position.y = 0.008;
    scene.add(contactPlane);

    // Optional AR Room Backdrop Walls
    const arGroup = new THREE.Group();
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0xf7efe4,
      roughness: 0.95,
      metalness: 0,
    });
    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(8, 3.6), wallMat);
    backWall.position.set(0, 1.8, -1.6);
    backWall.receiveShadow = true;
    arGroup.add(backWall);
    const baseboard = new THREE.Mesh(
      new THREE.BoxGeometry(8, 0.14, 0.03),
      new THREE.MeshStandardMaterial({ color: 0xdfd3c3, roughness: 0.7 })
    );
    baseboard.position.set(0, 0.07, -1.585);
    arGroup.add(baseboard);
    arGroup.visible = arRoomRef.current;
    scene.add(arGroup);

    // Shared Materials cache
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textureCache = new Map<string, THREE.CanvasTexture>();

    const getWoodTex = (matOpt: MaterialOption) => {
      if (!textureCache.has(matOpt.id)) {
        textureCache.set(matOpt.id, createProceduralWoodTexture(matOpt, maxAniso));
      }
      return textureCache.get(matOpt.id)!;
    };

    const woodMat = new THREE.MeshStandardMaterial({ roughness: 0.56, metalness: 0.04 });
    const accentWoodMat = new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0.03 });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9a76a,
      metalness: 0.92,
      roughness: 0.22,
      anisotropy: 0.75,
    });
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x1e1d1c,
      roughness: 0.68,
      metalness: 0.15,
    });
    const linenMat = new THREE.MeshStandardMaterial({
      color: 0xf2ece2,
      roughness: 0.88,
      metalness: 0.0,
    });
    const mirrorMat = new THREE.MeshPhysicalMaterial({
      color: 0x8f745c,
      metalness: 0.92,
      roughness: 0.06,
      clearcoat: 1.0,
    });
    const ledMat = new THREE.MeshStandardMaterial({
      color: 0xfff3d1,
      emissive: 0xffcf86,
      emissiveIntensity: 1.6,
      roughness: 0.3,
    });

    const furnitureRoot = new THREE.Group();
    scene.add(furnitureRoot);

    let currentCenterY = 0.85;
    let cameraAnimating = false;
    let doorAnimCurrent = configRef.current.doorsOpen ? 1 : 0;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTickTime = performance.now();

    const disposeGroupMeshes = (grp: THREE.Group) => {
      grp.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).geometry.dispose();
        }
      });
      grp.clear();
    };

    const rebuildModel = () => {
      const cfg = configRef.current;
      const matOpt =
        MATERIAL_OPTIONS.find((m) => m.id === cfg.materialId) || MATERIAL_OPTIONS[0];
      const tex = getWoodTex(matOpt);

      woodMat.map = tex;
      woodMat.color.set('#ffffff');
      woodMat.roughness = matOpt.roughness;
      woodMat.metalness = matOpt.metalness;
      woodMat.needsUpdate = true;

      accentWoodMat.map = tex;
      accentWoodMat.color.set(matOpt.secondaryHex).lerp(new THREE.Color('#ffffff'), 0.45);
      accentWoodMat.roughness = Math.min(0.95, matOpt.roughness + 0.08);
      accentWoodMat.needsUpdate = true;

      disposeGroupMeshes(furnitureRoot);
      const { group, centerHeight } = buildFurnitureGroup(
        cfg,
        woodMat,
        accentWoodMat,
        brassMat,
        obsidianMat,
        linenMat,
        mirrorMat,
        ledMat,
        doorAnimCurrent
      );
      furnitureRoot.add(group);
      currentCenterY = centerHeight;
      _targetLook.set(0, currentCenterY, 0);
      contactPlane.scale.set(
        Math.max(0.75, cfg.width / 180),
        Math.max(0.75, cfg.depth / 75),
        1
      );
    };

    // Initial build
    rebuildModel();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const requestRender = () => {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        renderDirty = false;
        const dt = Math.min(0.1, Math.max(0.001, (now - lastTickTime) / 1000));
        lastTickTime = now;

        // Smooth door / explode transition
        const doorTarget = configRef.current.doorsOpen ? 1 : 0;
        if (Math.abs(doorAnimCurrent - doorTarget) > 0.005) {
          doorAnimCurrent = THREE.MathUtils.damp(doorAnimCurrent, doorTarget, 7, dt);
          rebuildModel();
          renderDirty = true;
        } else if (doorAnimCurrent !== doorTarget) {
          doorAnimCurrent = doorTarget;
          rebuildModel();
        }

        // Smooth camera preset transition
        if (cameraAnimating) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 7, dt);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 7, dt);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 7, dt);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 7, dt);
          if (camera.position.distanceTo(_targetPos) < 0.02) {
            camera.position.copy(_targetPos);
            cameraAnimating = false;
          } else {
            renderDirty = true;
          }
        }

        // Turntable orbit
        if (turntableRef.current) {
          furnitureRoot.rotation.y += dt * 0.75;
          renderDirty = true;
        } else if (Math.abs(furnitureRoot.rotation.y) > 0.001) {
          // Keep current angle until user resets via preset
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    const onControlChange = () => requestRender();
    const onControlStart = () => {
      cameraAnimating = false;
      onPresetUserOverride?.();
    };
    controls.addEventListener('change', onControlChange);
    controls.addEventListener('start', onControlStart);

    const setPreset = (preset: CameraPreset) => {
      const cfg = configRef.current;
      const dist = Math.max(2.6, (Math.max(cfg.width, cfg.height, cfg.depth) / 100) * 1.65);
      furnitureRoot.rotation.y = 0;
      if (preset === 'iso') {
        _targetPos.set(dist * 0.78, currentCenterY + dist * 0.45, dist * 0.88);
      } else if (preset === 'front') {
        _targetPos.set(0, currentCenterY + 0.05, dist * 1.05);
      } else if (preset === 'side') {
        _targetPos.set(dist * 1.05, currentCenterY + 0.08, 0.05);
      } else if (preset === 'top') {
        _targetPos.set(0.01, currentCenterY + dist * 1.25, 0.25);
      }
      cameraAnimating = true;
      requestRender();
    };

    const zoomBy = (delta: number) => {
      const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
      const currentLen = dir.length();
      const nextLen = THREE.MathUtils.clamp(currentLen + delta, 1.4, 5.8);
      dir.setLength(nextLen);
      _targetPos.copy(controls.target).add(dir);
      cameraAnimating = true;
      requestRender();
    };

    const updateRoomBackdrop = (ar: boolean) => {
      arGroup.visible = ar;
      scene.background = ar ? bgAr : bgDefault;
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.copy(ar ? bgAr : bgDefault);
      }
      requestRender();
    };

    sceneApiRef.current = {
      rebuildModel,
      setPreset,
      zoomBy,
      updateRoomBackdrop,
      requestRender,
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const onContextRestored = () => {
      setWebglError(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Trigger initial render
    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlChange);
      controls.removeEventListener('start', onControlStart);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      disposeGroupMeshes(furnitureRoot);
      floorGeo.dispose();
      floorMat.dispose();
      contactPlane.geometry.dispose();
      contactMat.dispose();
      shadowTex.dispose();
      wallMat.dispose();
      woodMat.dispose();
      accentWoodMat.dispose();
      brassMat.dispose();
      obsidianMat.dispose();
      linenMat.dispose();
      mirrorMat.dispose();
      ledMat.dispose();
      textureCache.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      sceneApiRef.current = null;
    };
  }, []);

  // React to config changes
  useEffect(() => {
    sceneApiRef.current?.rebuildModel();
    sceneApiRef.current?.requestRender();
  }, [
    config.furnitureType,
    config.width,
    config.height,
    config.depth,
    config.materialId,
    config.modules.drawers,
    config.modules.hangingRod,
    config.modules.led,
    config.modules.mirror,
    config.modules.doorsCount,
    config.modules.shelvesCount,
    config.modules.drawersCount,
    config.doorsOpen,
  ]);

  // React to AR Room View toggle
  useEffect(() => {
    sceneApiRef.current?.updateRoomBackdrop(arRoomMode);
  }, [arRoomMode]);

  // React to Camera Preset changes
  useEffect(() => {
    sceneApiRef.current?.setPreset(cameraPreset);
  }, [cameraPreset]);

  // React to Turntable toggle
  useEffect(() => {
    sceneApiRef.current?.requestRender();
  }, [turntableActive]);

  // React to Zoom buttons
  useEffect(() => {
    if (zoomTrigger) {
      sceneApiRef.current?.zoomBy(zoomTrigger.delta);
    }
  }, [zoomTrigger]);

  return (
    <div className="relative w-full h-full">
      {/* Dedicated empty Three.js WebGL mount container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={viewportLabels.aria}
      />

      {/* Fallback if WebGL unavailable */}
      {webglError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#faf3e9] p-6 text-center">
          <span className="material-symbols-outlined text-[40px] text-[#855230] mb-2">
            view_in_ar
          </span>
          <p className="text-sm font-semibold text-[#1e1b16]">
            {viewportLabels.title}
          </p>
          <p className="text-xs font-mono text-[#444748] mt-1">
            {viewportLabels.w} {viewportLabels.widthStr} × {viewportLabels.h}{' '}
            {viewportLabels.heightStr} × {viewportLabels.d}{' '}
            {viewportLabels.depthStr} {viewportLabels.cm}
          </p>
        </div>
      )}

      {/* Architectural Dimension Guides Overlay (no backdrop-blur over WebGL) */}
      {showGuides && (
        <div className="absolute inset-3 pointer-events-none flex flex-col justify-between">
          <div className="flex items-center justify-between w-3/4 mx-auto">
            <span className="h-2 w-px bg-[#747878]" />
            <div className="h-px bg-[#c4c7c7] flex-1 mx-1 relative flex items-center justify-center">
              <span className="bg-[#eee7de] px-2 py-0.5 rounded font-mono text-[11px] font-semibold text-[#1e1b16] shadow-xs tabular-nums">
                {viewportLabels.w}: {viewportLabels.widthStr} {viewportLabels.cm}
              </span>
            </div>
            <span className="h-2 w-px bg-[#747878]" />
          </div>

          <div className="absolute right-1 top-8 bottom-10 flex flex-col items-center justify-between">
            <span className="w-2 h-px bg-[#747878]" />
            <div className="w-px bg-[#c4c7c7] flex-1 my-1 relative flex items-center justify-center">
              <span className="bg-[#eee7de] px-1.5 py-0.5 rounded font-mono text-[11px] font-semibold text-[#1e1b16] shadow-xs rotate-90 origin-center whitespace-nowrap tabular-nums">
                {viewportLabels.h}: {viewportLabels.heightStr} {viewportLabels.cm}
              </span>
            </div>
            <span className="w-2 h-px bg-[#747878]" />
          </div>

          <div className="mb-10 ml-1">
            <span className="inline-flex items-center gap-1.5 bg-[#eee7de]/95 px-2 py-0.5 rounded font-mono text-[11px] font-semibold text-[#444748] shadow-xs tabular-nums">
              {viewportLabels.d}: {viewportLabels.depthStr} {viewportLabels.cm} ·{' '}
              {viewportLabels.clearanceOk}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
