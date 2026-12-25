import * as THREE from 'three';

/**
 * Builds sculpted anatomical Curve paths for the lumbar nerve roots
 * and bilateral sciatic nerve trunks descending through the greater sciatic notch
 * and posterior thighs.
 */
export function createSciaticPathCurve(side: -1 | 1): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.24, 0.72, 0.02),   // L4-L5 root origin
    new THREE.Vector3(side * 0.42, 0.28, -0.02),  // Sacral plexus convergence
    new THREE.Vector3(side * 0.56, -0.22, -0.14), // Greater sciatic notch exit
    new THREE.Vector3(side * 0.76, -0.68, -0.26), // Gluteal fold sweep
    new THREE.Vector3(side * 0.74, -1.28, -0.22), // Proximal posterior thigh
    new THREE.Vector3(side * 0.68, -2.05, -0.18), // Mid thigh course
    new THREE.Vector3(side * 0.64, -2.75, -0.14), // Toward popliteal region
  ]);
}

export function createNerveRootCurves(side: -1 | 1): {
  level: string;
  curve: THREE.CatmullRomCurve3;
  isPrimaryHighlight: boolean;
}[] {
  return [
    {
      level: 'L3',
      isPrimaryHighlight: false,
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.08, 1.54, -0.06),
        new THREE.Vector3(side * 0.28, 1.38, -0.02),
        new THREE.Vector3(side * 0.46, 1.05, 0.04),
      ]),
    },
    {
      level: 'L4',
      isPrimaryHighlight: true,
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.08, 1.12, -0.05),
        new THREE.Vector3(side * 0.29, 0.92, -0.02),
        new THREE.Vector3(side * 0.44, 0.56, -0.01),
        new THREE.Vector3(side * 0.42, 0.28, -0.02),
      ]),
    },
    {
      level: 'L5',
      isPrimaryHighlight: true,
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.09, 0.68, -0.06),
        new THREE.Vector3(side * 0.31, 0.50, -0.06),
        new THREE.Vector3(side * 0.42, 0.28, -0.02),
      ]),
    },
    {
      level: 'S1',
      isPrimaryHighlight: true,
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.08, 0.28, -0.10),
        new THREE.Vector3(side * 0.28, 0.16, -0.09),
        new THREE.Vector3(side * 0.45, 0.12, -0.05),
      ]),
    },
    {
      level: 'S2',
      isPrimaryHighlight: false,
      curve: new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.08, -0.06, -0.12),
        new THREE.Vector3(side * 0.26, -0.14, -0.11),
        new THREE.Vector3(side * 0.48, -0.18, -0.11),
      ]),
    },
  ];
}

/**
 * Generates an extruded, organically contoured iliac pelvis wing shape.
 */
export function createIliacWingGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0.18, 0.38);
  shape.bezierCurveTo(0.45, 0.88, 1.15, 0.92, 1.24, 0.42);
  shape.bezierCurveTo(1.28, 0.05, 1.05, -0.32, 0.84, -0.58);
  shape.bezierCurveTo(0.76, -0.78, 0.82, -1.06, 0.66, -1.16); // Ischial tuberosity
  shape.bezierCurveTo(0.42, -1.24, 0.16, -1.05, 0.08, -0.82); // Pubic arch
  shape.bezierCurveTo(0.18, -0.68, 0.42, -0.56, 0.48, -0.38); // Obturator notch
  shape.bezierCurveTo(0.56, -0.16, 0.38, -0.02, 0.24, 0.12);  // Greater sciatic notch
  shape.lineTo(0.18, 0.38);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.065,
    bevelThickness: 0.065,
    curveSegments: 24,
  });
  geom.center();
  return geom;
}

/**
 * Generates a tapered anatomical sacrum geometry (inverted triangular shield).
 */
export function createSacrumGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-0.42, 0.46);
  shape.bezierCurveTo(-0.22, 0.56, 0.22, 0.56, 0.42, 0.46);
  shape.bezierCurveTo(0.36, 0.12, 0.24, -0.26, 0.09, -0.54);
  shape.quadraticCurveTo(0, -0.64, -0.09, -0.54);
  shape.bezierCurveTo(-0.24, -0.26, -0.36, 0.12, -0.42, 0.46);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelSegments: 5,
    bevelSize: 0.055,
    bevelThickness: 0.065,
    curveSegments: 20,
  });
  geom.center();
  return geom;
}

/**
 * Generates a stylized, anatomically recognizable kidney-bean vertebral body.
 */
export function createVertebralBodyGeometry(
  scale = 1,
  height = 0.26
): THREE.ExtrudeGeometry {
  const s = scale;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.22 * s);
  shape.bezierCurveTo(0.28 * s, 0.24 * s, 0.36 * s, 0.04 * s, 0.31 * s, -0.14 * s);
  shape.bezierCurveTo(0.25 * s, -0.26 * s, 0.10 * s, -0.20 * s, 0, -0.18 * s);
  shape.bezierCurveTo(-0.10 * s, -0.20 * s, -0.25 * s, -0.26 * s, -0.31 * s, -0.14 * s);
  shape.bezierCurveTo(-0.36 * s, 0.04 * s, -0.28 * s, 0.24 * s, 0, 0.22 * s);

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelSegments: 8,
    bevelSize: 0.036 * s,
    bevelThickness: 0.044,
    curveSegments: 36,
  });
  geom.center();
  geom.rotateX(Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates a tapered organic femur shaft curve for proximal leg context.
 */
export function createFemurCurve(side: -1 | 1): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(side * 0.72, -0.62, 0.04),  // Head seated in acetabulum
    new THREE.Vector3(side * 1.02, -0.82, 0.02),  // Greater trochanter
    new THREE.Vector3(side * 0.94, -1.62, 0.02),  // Upper shaft
    new THREE.Vector3(side * 0.84, -2.75, 0.05),  // Lower proximal leg
  ]);
}
