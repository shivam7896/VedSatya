import * as THREE from 'three';

/**
 * Generates a high-resolution procedural label matching the real VedSatya S.P.R Capsule
 * bottle artwork: pure white ground, green/navy VedSatya logo, bold navy "S.P.R",
 * blue sciatic silhouette graphic, and sweeping cyan-to-royal-blue bottom wave reading
 * "30 Veg Capsules". Easily overridden by setting ASSET_PATHS.textures.productLabel.
 */
export function createProductLabelTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 680;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  // Crisp studio white label base
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Subtle ice-blue top hairline accent
  const topGrad = ctx.createLinearGradient(0, 0, width, 0);
  topGrad.addColorStop(0, '#0A2F6E');
  topGrad.addColorStop(0.5, '#1F8AE0');
  topGrad.addColorStop(1, '#1E7D34');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, width, 16);

  // Side clean panel details (left / right wrap)
  ctx.save();
  ctx.fillStyle = '#0A2F6E';
  ctx.font = '600 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('AYURVEDIC PROPRIETARY', 102, 230);
  ctx.fillText('MEDICINE', 102, 252);
  ctx.fillStyle = '#1E7D34';
  ctx.font = '500 12px sans-serif';
  ctx.fillText('100% NATURAL', 102, 296);
  ctx.fillText('NO PRESERVATIVES', 102, 316);
  ctx.fillText('NON-HABIT FORMING', 102, 336);

  ctx.fillStyle = '#0A2F6E';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('RECOMMENDED USE', width - 102, 230);
  ctx.fillStyle = '#425B78';
  ctx.font = '400 12px sans-serif';
  ctx.fillText('1 Capsule Twice a Day', width - 102, 260);
  ctx.fillText('After Meal with', width - 102, 280);
  ctx.fillText('Lukewarm Water', width - 102, 300);
  ctx.fillText('or as directed', width - 102, 320);
  ctx.restore();

  const cx = width / 2;

  // Soft pale ice-blue radial glow behind silhouette
  const glowGrad = ctx.createRadialGradient(cx, 455, 16, cx, 455, 165);
  glowGrad.addColorStop(0, 'rgba(36, 140, 224, 0.25)');
  glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(cx - 220, 300, 440, 260);

  // Subtle green/blue mortar & leaf emblem above VedSatya wordmark
  ctx.save();
  ctx.translate(cx, 78);
  // Twin leaves
  ctx.fillStyle = '#228B3B';
  ctx.beginPath();
  ctx.moveTo(-16, 4);
  ctx.quadraticCurveTo(-40, -18, -28, -32);
  ctx.quadraticCurveTo(-10, -24, -10, 4);
  ctx.fill();
  ctx.fillStyle = '#3DA352';
  ctx.beginPath();
  ctx.moveTo(-8, 6);
  ctx.quadraticCurveTo(-22, -14, -8, -26);
  ctx.quadraticCurveTo(4, -14, -4, 6);
  ctx.fill();
  // Mortar bowl
  ctx.fillStyle = '#0A2F6E';
  ctx.beginPath();
  ctx.arc(10, 0, 18, 0, Math.PI, false);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#0A2F6E';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(14, -2);
  ctx.lineTo(28, -22);
  ctx.stroke();
  ctx.restore();

  // Dual-tone VedSatya wordmark
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#1E7D34';
  ctx.font = '700 42px Georgia, serif';
  ctx.fillText('Ved', cx - 2, 144);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0A2F6E';
  ctx.fillText('Satya', cx - 1, 144);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0A2F6E';
  ctx.font = '600 13px sans-serif';
  ctx.fillText('PHARMACEUTICALS PVT. LTD.', cx, 168);

  // Subtle green accent bar
  ctx.fillStyle = '#228B3B';
  ctx.fillRect(cx - 110, 182, 220, 2);

  // Bold S.P.R primary title
  ctx.fillStyle = '#082458';
  ctx.font = '700 108px sans-serif';
  ctx.fillText('S.P.R', cx, 286);

  // CAPSULE tracked subtitle
  ctx.fillStyle = '#0B3A82';
  ctx.font = '600 28px sans-serif';
  ctx.letterSpacing = '8px';
  ctx.fillText('CAPSULE', cx + 4, 326);
  ctx.letterSpacing = '0px';

  // Sciatica Pain Relief subtitle
  ctx.fillStyle = '#1F7D34';
  ctx.font = '600 21px sans-serif';
  ctx.fillText('Sciatica Pain Relief', cx, 360);

  // Stylized clean blue anatomical spine/sciatic silhouette graphic
  ctx.save();
  ctx.translate(cx, 456);
  // Soft silhouette torso + legs
  ctx.fillStyle = '#0E4C9A';
  ctx.globalAlpha = 0.22;
  ctx.beginPath();
  ctx.arc(0, -56, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(-28, -32, 56, 72, 18);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(-24, 34, 20, 74, 10);
  ctx.roundRect(4, 34, 20, 74, 10);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Glowing cyan spine line
  ctx.strokeStyle = '#1F8AE0';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(0, 32);
  ctx.stroke();

  // Warm coral-amber sciatic nerve pulse branching down legs
  ctx.strokeStyle = '#E86A33';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(0, 20);
  ctx.quadraticCurveTo(-16, 36, -14, 96);
  ctx.moveTo(0, 20);
  ctx.quadraticCurveTo(16, 36, 14, 96);
  ctx.stroke();

  ctx.fillStyle = 'rgba(232, 106, 51, 0.35)';
  ctx.beginPath();
  ctx.arc(0, 22, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Sweeping VedSatya Cyan -> Royal Blue Wave Banner at bottom
  const waveGrad = ctx.createLinearGradient(0, 520, width, height);
  waveGrad.addColorStop(0, '#092B68');
  waveGrad.addColorStop(0.5, '#136AC2');
  waveGrad.addColorStop(1, '#0A2F6E');
  ctx.fillStyle = waveGrad;
  ctx.beginPath();
  ctx.moveTo(0, 568);
  ctx.bezierCurveTo(width * 0.25, 525, width * 0.45, 610, width * 0.72, 558);
  ctx.bezierCurveTo(width * 0.85, 535, width * 0.94, 548, width, 562);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Subtle green accent ribbon crest
  ctx.strokeStyle = '#38A351';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 564);
  ctx.bezierCurveTo(width * 0.25, 521, width * 0.45, 606, width * 0.72, 554);
  ctx.bezierCurveTo(width * 0.85, 531, width * 0.94, 544, width, 558);
  ctx.stroke();

  // Pill badge reading "30 Veg Capsules"
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - 118, 594, 236, 44, 22);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 21px sans-serif';
  ctx.fillText('30 Veg Capsules', cx, 623);

  // Subtle white matte paper speckling (lightweight for instant startup)
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * width;
    const y = Math.random() * 510;
    ctx.fillStyle = `rgba(10, 47, 110, ${Math.random() * 0.018})`;
    ctx.fillRect(x, y, 2, 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates vertical ribbing bump map for the matte-white HDPE cap.
 */
export function createBrushedMetalTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 128;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, width, height);

  // Crisp vertical bottle-cap grip ridges
  const ridges = 64;
  const step = width / ridges;
  for (let i = 0; i < ridges; i++) {
    ctx.fillStyle = '#c8c8c8';
    ctx.fillRect(i * step, 0, step * 0.45, height);
    ctx.fillStyle = '#4a4a4a';
    ctx.fillRect(i * step + step * 0.45, 0, step * 0.55, height);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a realistic botanical leaf bump/vein map.
 */
export function createLeafVeinTexture(): THREE.CanvasTexture {
  const width = 256;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#606060';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(width / 2, height);
  ctx.lineTo(width / 2, 16);
  ctx.stroke();

  ctx.lineWidth = 2.5;
  for (let i = 1; i <= 11; i++) {
    const y = height - i * 40;
    const span = Math.sin((i / 12) * Math.PI) * (width * 0.44);
    ctx.strokeStyle = `rgba(225,225,225,${0.55 + (1 - i / 14) * 0.35})`;
    ctx.beginPath();
    ctx.moveTo(width / 2, y);
    ctx.quadraticCurveTo(width / 2 + span * 0.55, y - 16, width / 2 + span, y - 42);
    ctx.moveTo(width / 2, y);
    ctx.quadraticCurveTo(width / 2 - span * 0.55, y - 16, width / 2 - span, y - 42);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an organic earthy bark/root roughness + bump map.
 */
export function createOrganicBarkTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#6e6e6e';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 360; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const h = 14 + Math.random() * 55;
    const w = 1 + Math.random() * 3.5;
    const v = 50 + Math.floor(Math.random() * 140);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates a subtle radial studio glow sprite in cool ice-cyan & soft botanical tone.
 */
export function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(232, 244, 255, 1)');
  grad.addColorStop(0.38, 'rgba(72, 168, 224, 0.45)');
  grad.addColorStop(1, 'rgba(34, 139, 59, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
