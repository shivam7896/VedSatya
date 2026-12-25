import * as THREE from 'three';

/**
 * Creates a gracefully arched, pointed botanical leaf geometry with midrib V-fold
 * and natural longitudinal curvature so it reads authentically from every angle.
 */
export function createBotanicalLeafGeometry(
  length = 1.6,
  width = 0.56,
  arch = 0.34,
  cup = 0.09
): THREE.BufferGeometry {
  const segU = 14;
  const segV = 24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = stem base, 1 = tip
    // Natural ovate-lanceolate leaf silhouette
    const widthProfile = Math.sin(Math.pow(v, 0.78) * Math.PI) * (1 - v * 0.15);
    const halfW = (width * 0.5) * widthProfile;

    // Gentle arch along length
    const y = v * length;
    const zArch = Math.sin(v * Math.PI * 0.95) * arch - v * v * arch * 0.65;

    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU; // 0..1 across width
      const s = u * 2 - 1; // -1..1
      const x = s * halfW;
      // Midrib V-fold + subtle wave along leaf margin
      const ripple = Math.sin(v * Math.PI * 3.5) * Math.abs(s) * 0.022;
      const zCup = Math.abs(s) * cup * (0.4 + widthProfile * 0.75) + ripple;

      positions.push(x, y - length * 0.35, zArch + zCup);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Creates a tapered organic tubular root / rhizome geometry along a CatmullRomCurve3.
 */
export function createTaperedRootGeometry(
  curve: THREE.CatmullRomCurve3,
  radiusStart: number,
  radiusEnd: number,
  tubularSegments = 36,
  radialSegments = 12,
  bumpAmp = 0.08
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const p = curve.getPointAt(t);
    const n = frames.normals[i];
    const b = frames.binormals[i];

    // Smooth taper with subtle organic nodules
    const baseR = THREE.MathUtils.lerp(radiusStart, radiusEnd, Math.pow(t, 0.85));
    const nodule = 1 + Math.sin(t * Math.PI * 7.5) * bumpAmp;

    for (let j = 0; j <= radialSegments; j++) {
      const u = j / radialSegments;
      const theta = u * Math.PI * 2;
      const irregularity = 1 + Math.sin(theta * 3 + t * 9) * 0.06;
      const r = baseR * nodule * irregularity;

      const sin = Math.sin(theta);
      const cos = -Math.cos(theta);

      const vx = p.x + r * (cos * n.x + sin * b.x);
      const vy = p.y + r * (cos * n.y + sin * b.y);
      const vz = p.z + r * (cos * n.z + sin * b.z);

      positions.push(vx, vy, vz);
      uvs.push(u, t * 2);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + (j + 1);
      const d = i * (radialSegments + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}
