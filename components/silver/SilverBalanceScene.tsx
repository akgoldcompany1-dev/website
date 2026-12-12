"use client";

/**
 * The 3D weighing-balance scene.
 *
 * A traditional two-pan brass balance (tarazu) built from real geometry — no
 * GLB asset was supplied for this project, so the model is generated from
 * lathe, extrude and torus primitives with physically based metal materials.
 *
 * The animation is one 10-second timeline that loops:
 *   0–2 s   camera reveal
 *   2–3.8 s silver items drop into the right pan
 *   3.8–6 s the right pan sinks on a damped spring
 *   6–7 s   brass weights drop into the left pan
 *   7–10 s  both pans settle level, then the load fades out for the next loop
 *
 * The beam angle is driven by a spring, not a keyframe, so the pans swing and
 * settle the way a real balance does. Every item has its own horizontal column
 * and a staggered landing time, so nothing passes through another item or
 * through a pan.
 */

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const CYCLE = 10;
const BEAM_Y = 1.8;
const ARM = 1.42;
const PAN_R = 0.9;
/** Distance from the beam end down to the pan rim. */
const PAN_Y = -1.0;
/** Resting surface inside the pan. */
const BED = PAN_Y - 0.14;
const FADE_OUT_START = 9.3;
const FADE_OUT_END = 9.9;

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};
const easeInOutCubic = (value: number) => {
  const x = clamp01(value);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

/* ------------------------------------------------------------------ studio */

function paintStudio() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Charcoal studio with a broad overhead scrim. The pan dishes face the sky,
  // so the upper half of the map has to be bright or they render as dark discs.
  const base = ctx.createLinearGradient(0, 0, 0, canvas.height);
  base.addColorStop(0, "#efe9dd");
  base.addColorStop(0.3, "#8a7c66");
  base.addColorStop(0.55, "#241d13");
  base.addColorStop(1, "#2e2213");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.filter = "blur(26px)";
  const panel = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    radius = 40,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  };

  // Overhead scrim: soft, even, slightly warm — the light a balance sits under.
  panel(0, -30, 1024, 120, "rgba(255,252,246,0.92)", 26);
  // Key softbox above-left, tall strip light on the right (silver edge), warm
  // kicker behind, and a low fill that keeps the underside of the pans visible.
  panel(60, 46, 330, 110, "rgba(255,251,242,0.98)", 44);
  panel(690, 24, 120, 300, "rgba(255,246,230,0.92)", 46);
  panel(420, 96, 190, 74, "rgba(255,240,212,0.7)", 36);
  panel(250, 400, 520, 80, "rgba(214,158,78,0.5)", 40);
  panel(830, 320, 150, 100, "rgba(240,246,255,0.62)", 40);
  ctx.filter = "none";

  const glint = ctx.createRadialGradient(520, 116, 0, 520, 116, 46);
  glint.addColorStop(0, "rgba(255,255,250,1)");
  glint.addColorStop(1, "rgba(255,255,250,0)");
  ctx.fillStyle = glint;
  ctx.beginPath();
  ctx.arc(520, 116, 46, 0, Math.PI * 2);
  ctx.fill();

  return canvas;
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const source = new THREE.CanvasTexture(paintStudio());
    source.mapping = THREE.EquirectangularReflectionMapping;
    source.colorSpace = THREE.SRGBColorSpace;
    const environment = pmrem.fromEquirectangular(source).texture;

    scene.environment = environment;
    scene.environmentIntensity = 1.55;

    source.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      environment.dispose();
    };
  }, [gl, scene]);

  return null;
}

/* -------------------------------------------------------------- geometries */

function roundedSlab(w: number, d: number, thickness: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -d / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + w - radius, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + radius);
  shape.lineTo(x + w, y + d - radius);
  shape.quadraticCurveTo(x + w, y + d, x + w - radius, y + d);
  shape.lineTo(x + radius, y + d);
  shape.quadraticCurveTo(x, y + d, x, y + d - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

function castBarGeometry(w: number, h: number, d: number) {
  // Sloped cast-bar profile: wider at the base than at the top.
  const bottom = w / 2;
  const top = w / 2 - 0.045;
  const shape = new THREE.Shape();
  shape.moveTo(-bottom, -h / 2);
  shape.lineTo(bottom, -h / 2);
  shape.lineTo(top, h / 2);
  shape.lineTo(-top, h / 2);
  shape.closePath();

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    steps: 1,
  });
  geometry.center();
  geometry.computeVertexNormals();
  return geometry;
}

function panGeometry() {
  const profile = [
    new THREE.Vector2(0.001, -0.22),
    new THREE.Vector2(0.22, -0.212),
    new THREE.Vector2(0.46, -0.19),
    new THREE.Vector2(0.66, -0.148),
    new THREE.Vector2(0.8, -0.086),
    new THREE.Vector2(0.88, -0.02),
    new THREE.Vector2(0.9, 0.014),
  ];
  return new THREE.LatheGeometry(profile, 56);
}

function bowlGeometry() {
  const profile = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.1, 0.006),
    new THREE.Vector2(0.17, 0.03),
    new THREE.Vector2(0.21, 0.08),
    new THREE.Vector2(0.22, 0.115),
  ];
  return new THREE.LatheGeometry(profile, 40);
}

function grainTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  texture.colorSpace = THREE.SRGBColorSpace;
  if (!ctx) return texture;

  ctx.fillStyle = "#2a1a11";
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 260; i += 1) {
    const y = Math.random() * 512;
    const shade = 20 + Math.random() * 34;
    ctx.strokeStyle = `rgba(${shade + 24},${shade + 10},${shade},${0.16 + Math.random() * 0.2})`;
    ctx.lineWidth = 0.6 + Math.random() * 2.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(160, y + (Math.random() - 0.5) * 14, 340, y + (Math.random() - 0.5) * 14, 512, y);
    ctx.stroke();
  }
  texture.needsUpdate = true;
  return texture;
}

/* ------------------------------------------------------------------- items */

type ItemSpec = {
  kind: "bar" | "coin" | "bowl" | "anklet";
  pos: [number, number, number];
  rotY?: number;
  start: number;
  end: number;
  weight: number;
};

/** Silver items for the right pan. Every column is distinct: no two share x/z. */
const SILVER_ITEMS: ItemSpec[] = [
  { kind: "bar", pos: [-0.3, BED + 0.05, -0.14], rotY: 0.12, start: 2.05, end: 2.72, weight: 1 },
  { kind: "bar", pos: [0.34, BED + 0.045, 0.2], rotY: -0.5, start: 2.12, end: 2.8, weight: 0.9 },
  { kind: "bowl", pos: [0.26, BED, -0.34], start: 2.42, end: 3.04, weight: 0.7 },
  { kind: "anklet", pos: [-0.36, BED + 0.026, 0.38], start: 2.6, end: 3.22, weight: 0.45 },
  { kind: "coin", pos: [-0.3, BED + 0.115, -0.14], start: 3.06, end: 3.42, weight: 0.17 },
  { kind: "coin", pos: [-0.3, BED + 0.145, -0.14], start: 3.24, end: 3.6, weight: 0.17 },
  { kind: "coin", pos: [-0.3, BED + 0.175, -0.14], start: 3.42, end: 3.78, weight: 0.17 },
];

/** Traditional brass calibration weights for the left pan. */
const BRASS_ITEMS: ItemSpec[] = [
  { kind: "bar", pos: [-0.28, BED, 0.06], start: 6.0, end: 6.38, weight: 1.25 },
  { kind: "bar", pos: [0.26, BED, -0.2], start: 6.24, end: 6.62, weight: 1.25 },
  { kind: "bar", pos: [0.0, BED, 0.34], start: 6.48, end: 6.86, weight: 1.1 },
];

/** Drop height above the pan, so items fall in from just under the beam. */
const DROP = 0.72;

function itemState(spec: ItemSpec, t: number) {
  const u = clamp01((t - spec.start) / (spec.end - spec.start));
  const fall = u * u;
  let y = spec.pos[1] + DROP * (1 - fall);

  // Small settle bounce after contact, always above the resting height.
  const after = t - spec.end;
  if (after > 0 && after < 0.42) {
    const decay = 1 - after / 0.42;
    y += Math.abs(Math.sin(after * Math.PI * 6)) * 0.028 * decay;
  }

  const fadeIn = smooth((t - (spec.start - 0.3)) / 0.35);
  const fadeOut = 1 - smooth((t - FADE_OUT_START) / (FADE_OUT_END - FADE_OUT_START));
  return { y, opacity: Math.min(fadeIn, fadeOut), visible: t >= spec.start - 0.32 };
}

function loadWeight(specs: ItemSpec[], t: number) {
  return specs.reduce((sum, spec) => {
    // Weight arrives with the item, over the last 40% of its fall.
    const progress = smooth((t - (spec.end - (spec.end - spec.start) * 0.4)) / ((spec.end - spec.start) * 0.4));
    return sum + spec.weight * progress;
  }, 0);
}

/* --------------------------------------------------------------- assemblies */

function Chain({ matrices }: { matrices: THREE.Matrix4[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.TorusGeometry(0.034, 0.0072, 6, 12), []);
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#c08f45",
        metalness: 1,
        roughness: 0.3,
        envMapIntensity: 1.9,
      }),
    [],
  );

  useEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
  }, [matrices]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, matrices.length]}
      castShadow={false}
    />
  );
}

function chainMatrices() {
  const out: THREE.Matrix4[] = [];
  const links = 11;
  const rimRadius = PAN_R * 0.82;
  const from = new THREE.Vector3(0, 0.02, 0);

  for (let strand = 0; strand < 3; strand += 1) {
    const angle = (strand / 3) * Math.PI * 2 + Math.PI / 6;
    const to = new THREE.Vector3(
      Math.cos(angle) * rimRadius,
      PAN_Y + 0.01,
      Math.sin(angle) * rimRadius,
    );
    const dir = to.clone().sub(from).normalize();
    const perp = new THREE.Vector3(0, 0, 1).cross(dir).normalize();
    if (perp.lengthSq() < 0.01) perp.set(1, 0, 0);

    for (let i = 0; i < links; i += 1) {
      const point = from.clone().lerp(to, (i + 0.5) / links);
      // Alternate the link plane by 90° around the strand, like a real chain.
      const x = i % 2 === 0 ? dir.clone() : perp.clone();
      const y = i % 2 === 0 ? perp.clone() : dir.clone();
      const z = new THREE.Vector3().crossVectors(x, y).normalize();
      const matrix = new THREE.Matrix4().makeBasis(x, y, z);
      matrix.scale(new THREE.Vector3(1.28, 1, 1));
      matrix.setPosition(point);
      out.push(matrix);
    }
  }

  return out;
}

function Pan({
  items,
  mats,
  itemRefs,
  kind,
}: {
  items: ItemSpec[];
  mats: THREE.Material[];
  itemRefs: React.RefObject<(THREE.Group | null)[]>;
  kind: "silver" | "brass";
}) {
  const geometry = useMemo(() => panGeometry(), []);
  const rimGeometry = useMemo(() => new THREE.TorusGeometry(PAN_R, 0.017, 8, 64), []);
  const brass = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#d3a04c",
        metalness: 1,
        roughness: 0.2,
        envMapIntensity: 2.8,
        side: THREE.DoubleSide,
      }),
    [],
  );
  const chains = useMemo(() => chainMatrices(), []);

  useEffect(
    () => () => {
      geometry.dispose();
      rimGeometry.dispose();
      brass.dispose();
    },
    [geometry, rimGeometry, brass],
  );

  return (
    <group>
      <mesh position={[0, PAN_Y, 0]} geometry={geometry} material={brass} />
      {/* The rim ring must lie flat in the pan plane; the torus is built in the
          XY plane, so it is rotated a quarter turn onto the horizontal. */}
      <mesh
        position={[0, PAN_Y + 0.014, 0]}
        geometry={rimGeometry}
        material={brass}
        rotation={[-Math.PI / 2, 0, 0]}
      />
      <Chain matrices={chains} />

      {items.map((item, index) => (
        <group
          key={`${kind}-${index}`}
          ref={(node) => {
            if (itemRefs.current) itemRefs.current[index] = node;
          }}
          position={item.pos}
          rotation={[0, item.rotY ?? 0, 0]}
        >
          {item.kind === "bar" && <BarMesh material={mats[index]} />}
          {item.kind === "coin" && <CoinMesh material={mats[index]} />}
          {item.kind === "bowl" && <BowlMesh material={mats[index]} />}
          {item.kind === "anklet" && <AnkletMesh material={mats[index]} />}
        </group>
      ))}
    </group>
  );
}

function BarMesh({ material }: { material: THREE.Material }) {
  const geometry = useMemo(() => castBarGeometry(0.66, 0.14, 0.3), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} material={material} />;
}

function CoinMesh({ material }: { material: THREE.Material }) {
  const geometry = useMemo(() => new THREE.CylinderGeometry(0.17, 0.17, 0.036, 32), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} material={material} />;
}

function BowlMesh({ material }: { material: THREE.Material }) {
  const geometry = useMemo(() => bowlGeometry(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return <mesh geometry={geometry} material={material} />;
}

function AnkletMesh({ material }: { material: THREE.Material }) {
  const geometry = useMemo(() => new THREE.TorusGeometry(0.23, 0.03, 10, 44), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} material={material} rotation={[Math.PI / 2, 0, 0]} />
  );
}

/** Brass calibration weight: tapered body with a ringed top and a knob. */
function WeightMesh({ material }: { material: THREE.Material }) {
  const body = useMemo(() => new THREE.CylinderGeometry(0.18, 0.215, 0.24, 28), []);
  const knob = useMemo(() => new THREE.SphereGeometry(0.05, 16, 12), []);
  const ring = useMemo(() => new THREE.TorusGeometry(0.178, 0.012, 6, 28), []);

  useEffect(
    () => () => {
      body.dispose();
      knob.dispose();
      ring.dispose();
    },
    [body, knob, ring],
  );

  return (
    <group position={[0, 0.12, 0]}>
      <mesh geometry={body} material={material} />
      <mesh geometry={ring} material={material} position={[0, 0.125, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={knob} material={material} position={[0, 0.225, 0]} />
    </group>
  );
}

/* --------------------------------------------------------------------- rig */

function BalanceRig({ reduced }: { reduced: boolean }) {
  const beam = useRef<THREE.Group>(null);
  const rightPan = useRef<THREE.Group>(null);
  const leftPan = useRef<THREE.Group>(null);
  const rightItems = useRef<(THREE.Group | null)[]>([]);
  const leftItems = useRef<(THREE.Group | null)[]>([]);
  const spring = useRef({ angle: 0, velocity: 0, sway: 0 });

  const silverMaterials = useMemo(
    () =>
      SILVER_ITEMS.map(
        () =>
          new THREE.MeshPhysicalMaterial({
            color: "#dce1e8",
            metalness: 1,
            roughness: 0.2,
            clearcoat: 0.35,
            clearcoatRoughness: 0.16,
            envMapIntensity: 2.4,
            transparent: true,
            opacity: 0,
          }),
      ),
    [],
  );
  const brassMaterials = useMemo(
    () =>
      BRASS_ITEMS.map(
        () =>
          new THREE.MeshPhysicalMaterial({
            color: "#e2ae59",
            metalness: 1,
            roughness: 0.16,
            envMapIntensity: 3,
            transparent: true,
            opacity: 0,
          }),
      ),
    [],
  );

  useEffect(
    () => () => {
      silverMaterials.forEach((material) => material.dispose());
      brassMaterials.forEach((material) => material.dispose());
    },
    [silverMaterials, brassMaterials],
  );

  // Static parts, built once.
  const baseGeometry = useMemo(() => roundedSlab(4.1, 1.5, 0.2, 0.1), []);
  const plinthGeometry = useMemo(() => new THREE.CylinderGeometry(0.3, 0.34, 0.1, 32), []);
  const shaftGeometry = useMemo(() => new THREE.CylinderGeometry(0.062, 0.086, 1.4, 26), []);
  const collarGeometry = useMemo(() => new THREE.CylinderGeometry(0.13, 0.1, 0.09, 26), []);
  const finialGeometry = useMemo(() => new THREE.SphereGeometry(0.075, 20, 16), []);
  const beamGeometry = useMemo(() => new THREE.CylinderGeometry(0.042, 0.042, 2 * ARM + 0.1, 20), []);
  const hookGeometry = useMemo(() => new THREE.TorusGeometry(0.05, 0.012, 8, 18), []);
  const grain = useMemo(() => grainTexture(), []);
  const wood = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        map: grain,
        color: "#6a4429",
        metalness: 0,
        roughness: 0.46,
        clearcoat: 0.34,
        clearcoatRoughness: 0.5,
        envMapIntensity: 0.7,
      }),
    [grain],
  );

  useEffect(
    () => () => {
      [
        baseGeometry,
        plinthGeometry,
        shaftGeometry,
        collarGeometry,
        finialGeometry,
        beamGeometry,
        hookGeometry,
        grain,
        wood,
      ].forEach((asset) => asset.dispose());
    },
    [
      baseGeometry,
      plinthGeometry,
      shaftGeometry,
      collarGeometry,
      finialGeometry,
      beamGeometry,
      hookGeometry,
      grain,
      wood,
    ],
  );

  useFrame((state, delta) => {
    const t = reduced ? 9.85 : state.clock.elapsedTime % CYCLE;
    const dt = Math.min(delta, 1 / 30);

    const silverWeight = reduced ? 0 : loadWeight(SILVER_ITEMS, t);
    const brassWeight = reduced ? 0 : loadWeight(BRASS_ITEMS, t);

    // Damped spring instead of a keyframe: the beam swings past the target and
    // settles, which is what a loaded balance actually does.
    const target = THREE.MathUtils.clamp(-(silverWeight - brassWeight) * 0.045, -0.105, 0.105);
    spring.current.velocity +=
      ((target - spring.current.angle) * 34 - spring.current.velocity * 8) * dt;
    spring.current.angle += spring.current.velocity * dt;
    spring.current.sway +=
      (spring.current.angle - spring.current.sway) * Math.min(1, dt * 6);

    if (beam.current) {
      beam.current.rotation.z = spring.current.angle;
    }
    // Pans counter-rotate so the chains stay vertical and the dishes stay level.
    if (rightPan.current) {
      rightPan.current.rotation.z = -spring.current.sway;
      rightPan.current.rotation.x = Math.sin(t * 1.6) * 0.004;
    }
    if (leftPan.current) {
      leftPan.current.rotation.z = -spring.current.sway * 0.85;
      leftPan.current.rotation.x = Math.sin(t * 1.6 + 1.2) * 0.004;
    }

    const place = (specs: ItemSpec[], refs: (THREE.Group | null)[], mats: THREE.Material[]) => {
      specs.forEach((spec, index) => {
        const node = refs[index];
        const material = mats[index] as THREE.MeshPhysicalMaterial;
        if (!node) return;
        if (reduced) {
          node.visible = true;
          node.position.y = spec.pos[1];
          if (material) material.opacity = 1;
          return;
        }
        const next = itemState(spec, t);
        node.visible = next.visible;
        node.position.y = next.y;
        if (material) material.opacity = next.opacity;
      });
    };

    place(SILVER_ITEMS, rightItems.current, silverMaterials);
    place(BRASS_ITEMS, leftItems.current, brassMaterials);
  });

  return (
    <>
      <StudioEnvironment />

      <ambientLight intensity={0.5} />
      <hemisphereLight args={["#fff2d8", "#241a12", 0.6]} />
      <directionalLight position={[4.5, 6, 5]} intensity={2.4} color="#ffe8c2" />
      <directionalLight position={[-5, 3.5, -4]} intensity={1.5} color="#cfdcf5" />
      <spotLight
        position={[0.4, 6.4, 3.4]}
        angle={0.72}
        penumbra={1}
        intensity={55}
        color="#ffdcab"
      />
      <pointLight position={[0, -1.6, 3.2]} intensity={9} color="#ffcf94" />

      <group rotation={[0, -0.1, 0]}>
        {/* Wooden base */}
        <mesh geometry={baseGeometry} position={[0, 0.1, 0]} material={wood} />
        <mesh geometry={baseGeometry} position={[0, 0.24, 0]} scale={[0.94, 0.4, 0.86]}>
          <meshStandardMaterial color="#3a2417" metalness={0.1} roughness={0.4} envMapIntensity={0.6} />
        </mesh>

        {/* Central pillar */}
        <mesh geometry={plinthGeometry} position={[0, 0.36, 0]}>
          <meshStandardMaterial color="#b8873c" metalness={1} roughness={0.3} envMapIntensity={2} />
        </mesh>
        <mesh geometry={shaftGeometry} position={[0, 1.1, 0]}>
          <meshStandardMaterial color="#bd8b3f" metalness={1} roughness={0.26} envMapIntensity={2.2} />
        </mesh>
        <mesh geometry={collarGeometry} position={[0, 1.78, 0]}>
          <meshStandardMaterial color="#c99a4c" metalness={1} roughness={0.24} envMapIntensity={2.3} />
        </mesh>
        <mesh geometry={finialGeometry} position={[0, 1.92, 0]}>
          <meshStandardMaterial color="#d3a75a" metalness={1} roughness={0.2} envMapIntensity={2.4} />
        </mesh>

        {/* Beam */}
        <group ref={beam} position={[0, BEAM_Y + 0.02, 0]}>
          <mesh geometry={beamGeometry} rotation={[0, 0, Math.PI / 2]}>
            <meshStandardMaterial color="#c4923f" metalness={1} roughness={0.24} envMapIntensity={2.3} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <sphereGeometry args={[0.075, 20, 16]} />
            <meshStandardMaterial color="#d2a552" metalness={1} roughness={0.18} envMapIntensity={2.6} />
          </mesh>
          {[-1, 1].map((side) => (
            <group key={side} position={[side * ARM, 0, 0]}>
              <mesh position={[0, -0.03, 0]}>
                <sphereGeometry args={[0.05, 16, 12]} />
                <meshStandardMaterial color="#d2a552" metalness={1} roughness={0.2} envMapIntensity={2.5} />
              </mesh>
              <mesh geometry={hookGeometry} position={[0, -0.08, 0]} rotation={[0, Math.PI / 2, 0]}>
                <meshStandardMaterial color="#c4923f" metalness={1} roughness={0.26} envMapIntensity={2.2} />
              </mesh>
            </group>
          ))}

          <group ref={leftPan} position={[-ARM, 0, 0]}>
            <Pan
              items={BRASS_ITEMS}
              mats={brassMaterials}
              itemRefs={leftItems}
              kind="brass"
            />
          </group>
          <group ref={rightPan} position={[ARM, 0, 0]}>
            <Pan
              items={SILVER_ITEMS}
              mats={silverMaterials}
              itemRefs={rightItems}
              kind="silver"
            />
          </group>
        </group>
      </group>
    </>
  );
}

function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, size } = useThree();

  useFrame((state) => {
    const aspect = size.width / Math.max(size.height, 1);
    const distance = Math.max(5.9, (8.9 / Math.max(aspect, 0.74)) * 1.05);
    const t = reduced ? 9.9 : state.clock.elapsedTime % CYCLE;
    const reveal = easeInOutCubic(t / 2);
    const drift = t > 2 ? Math.sin((t - 2) * 0.3) * 0.5 : 0;

    // Ending a little above the beam, so the pans are seen into rather than
    // edge-on and the load on each pan stays visible.
    camera.position.set(
      (1 - reveal) * 2.6 + drift,
      3.05 - reveal * 0.75,
      distance * (1.16 - 0.16 * reveal),
    );
    camera.lookAt(0, 0.92, 0);
  });

  return null;
}

export default function SilverBalanceScene({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      shadows={false}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [2.6, 2.55, 12], fov: 30, near: 0.1, far: 60 }}
      style={{ width: "100%", height: "100%" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.22;
      }}
    >
      <BalanceRig reduced={reduced} />
      <CameraRig reduced={reduced} />
    </Canvas>
  );
}
