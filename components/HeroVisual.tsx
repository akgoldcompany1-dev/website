"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useTheme } from "@/lib/theme";

function paintEnvironment() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Dark studio: near-black surroundings with a few bright softboxes.
  // Metal reflects this as bright streaks on a dark body — the look of polished gold.
  ctx.fillStyle = "#050403";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const horizon = ctx.createLinearGradient(0, 250, 0, 430);
  horizon.addColorStop(0, "rgba(70,50,26,0)");
  horizon.addColorStop(0.5, "rgba(96,70,38,0.5)");
  horizon.addColorStop(1, "rgba(20,15,10,0)");
  ctx.fillStyle = horizon;
  ctx.fillRect(0, 240, canvas.width, 200);

  ctx.filter = "blur(30px)";
  const softbox = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.min(w, h) / 2);
    ctx.fill();
  };

  softbox(80, 54, 330, 96, "rgba(255,250,238,0.98)");
  softbox(700, 92, 220, 74, "rgba(255,238,206,0.82)");
  softbox(930, 170, 62, 230, "rgba(255,224,172,0.5)");
  softbox(300, 430, 430, 70, "rgba(168,118,54,0.42)");
  ctx.filter = "none";

  const glint = ctx.createRadialGradient(560, 120, 0, 560, 120, 34);
  glint.addColorStop(0, "rgba(255,255,248,1)");
  glint.addColorStop(1, "rgba(255,255,248,0)");
  ctx.fillStyle = glint;
  ctx.beginPath();
  ctx.arc(560, 120, 34, 0, Math.PI * 2);
  ctx.fill();

  return canvas;
}

function paintChampagneEnvironment() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Warm ivory studio: champagne reflections in soft, even studio light.
  const base = ctx.createLinearGradient(0, 0, 0, canvas.height);
  base.addColorStop(0, "#f4ecdc");
  base.addColorStop(0.55, "#ecdfc6");
  base.addColorStop(1, "#ddcbab");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.filter = "blur(34px)";
  const softbox = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
  ) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.min(w, h) / 2);
    ctx.fill();
  };

  softbox(60, 30, 380, 120, "rgba(250,244,230,0.85)");
  softbox(690, 60, 250, 88, "rgba(250,232,198,0.9)");
  softbox(920, 140, 80, 250, "rgba(226,196,146,0.55)");
  softbox(280, 420, 520, 88, "rgba(188,150,92,0.4)");
  ctx.filter = "none";

  const glint = ctx.createRadialGradient(520, 110, 0, 520, 110, 40);
  glint.addColorStop(0, "rgba(255,255,250,1)");
  glint.addColorStop(1, "rgba(255,255,250,0)");
  ctx.fillStyle = glint;
  ctx.beginPath();
  ctx.arc(520, 110, 40, 0, Math.PI * 2);
  ctx.fill();

  return canvas;
}

function StudioEnvironment({ dark }: { dark: boolean }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const source = new THREE.CanvasTexture(
      dark ? paintEnvironment() : paintChampagneEnvironment(),
    );
    source.mapping = THREE.EquirectangularReflectionMapping;
    source.colorSpace = THREE.SRGBColorSpace;
    const environment = pmrem.fromEquirectangular(source).texture;

    scene.environment = environment;
    source.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      environment.dispose();
    };
  }, [gl, scene, dark]);

  return null;
}

function Exposure({ value }: { value: number }) {
  const { gl } = useThree();

  useEffect(() => {
    gl.toneMappingExposure = value;
  }, [gl, value]);

  return null;
}

function GoldMaterial({
  roughness = 0.22,
  dark = true,
}: {
  roughness?: number;
  dark?: boolean;
}) {
  return (
    <meshPhysicalMaterial
      color={dark ? "#ecc27c" : "#d7a851"}
      metalness={1}
      roughness={dark ? roughness : roughness + 0.08}
      clearcoat={dark ? 0.7 : 0.55}
      clearcoatRoughness={0.25}
      envMapIntensity={dark ? 3.1 : 1.35}
    />
  );
}

function makeEngraving() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 440;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  if (!ctx) return texture;

  const spaced = (
    text: string,
    y: number,
    size: number,
    gap: number,
    color: string,
  ) => {
    ctx.font = `500 ${size}px ui-sans-serif, Arial, sans-serif`;
    ctx.fillStyle = color;
    const chars = [...text];
    const widths = chars.map((char) => ctx.measureText(char).width);
    const total =
      widths.reduce((sum, value) => sum + value, 0) + gap * (chars.length - 1);
    let x = 512 - total / 2;
    ctx.textAlign = "left";
    chars.forEach((char, index) => {
      ctx.fillText(char, x, y);
      x += widths[index] + gap;
    });
    ctx.textAlign = "center";
  };

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Two-tone stamp: a dark incision with a light lip, so it reads as an
  // engraving on both the lit and shaded faces of the bar.
  const stamp = (
    text: string,
    y: number,
    size: number,
    gap: number,
    weight: number,
    serif: boolean,
  ) => {
    if (serif) {
      ctx.font = `400 ${size}px Georgia, 'Times New Roman', serif`;
    }
    if (serif) {
      ctx.fillStyle = "rgba(30,20,4,0.5)";
      ctx.fillText(text, 512, y + 3);
      ctx.fillStyle = "rgba(255,246,220,0.2)";
      ctx.fillText(text, 511, y);
    } else {
      spaced(text, y + 3, size, gap, "rgba(30,20,4,0.42)");
      spaced(text, y, size, gap, "rgba(255,246,220,0.18)");
    }
    void weight;
  };

  stamp("AK", 168, 190, 0, 400, true);
  stamp("GOLD COMPANY", 286, 36, 14, 500, false);
  stamp("999.9 · FINE GOLD", 334, 23, 5, 400, false);

  texture.needsUpdate = true;
  return texture;
}

function useIngotGeometry() {
  return useMemo(() => {
    // Cast bar profile: sloped side walls, wider at the base than the top.
    const bottomHalf = 1.8;
    const topHalf = 1.5;
    const halfHeight = 0.86;
    const corner = 0.1;
    const shape = new THREE.Shape();

    shape.moveTo(-bottomHalf + corner, -halfHeight);
    shape.lineTo(bottomHalf - corner, -halfHeight);
    shape.quadraticCurveTo(bottomHalf, -halfHeight, bottomHalf - 0.02, -halfHeight + corner);
    shape.lineTo(topHalf, halfHeight - corner);
    shape.quadraticCurveTo(topHalf, halfHeight, topHalf - corner, halfHeight);
    shape.lineTo(-topHalf + corner, halfHeight);
    shape.quadraticCurveTo(-topHalf, halfHeight, -topHalf + 0.02, halfHeight - corner);
    shape.lineTo(-bottomHalf, -halfHeight + corner);
    shape.quadraticCurveTo(-bottomHalf, -halfHeight, -bottomHalf + corner, -halfHeight);

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 1.05,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.11,
      bevelSegments: 6,
      curveSegments: 24,
      steps: 1,
    });

    geometry.center();
    geometry.computeVertexNormals();
    return geometry;
  }, []);
}

function GoldDust({
  count = 220,
  dark = true,
}: {
  count?: number;
  dark?: boolean;
}) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 10.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.02;
    ref.current.position.y = Math.sin(t * 0.25) * 0.2;
  });

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.034}
        color={dark ? "#f7e2ae" : "#c39a52"}
        transparent
        opacity={dark ? 0.7 : 0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

type PointerState = { x: number; y: number };

function Sculpture({
  reduced,
  pointer,
  dark,
}: {
  reduced: boolean;
  pointer: React.RefObject<PointerState>;
  dark: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const ingot = useIngotGeometry();
  const engraving = useMemo(() => makeEngraving(), []);

  useEffect(() => () => ingot.dispose(), [ingot]);
  useEffect(() => () => engraving.dispose(), [engraving]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const aim = pointer.current ?? { x: 0, y: 0 };

    if (group.current) {
      // Three-quarter view that gently oscillates, keeping the stamp readable.
      group.current.rotation.y = reduced
        ? -0.46
        : -0.46 + Math.sin(t * 0.22) * 0.15 + aim.x * 0.14;
      group.current.rotation.x = reduced
        ? -0.42
        : -0.42 + aim.y * 0.07 + Math.sin(t * 0.35) * 0.02;
      group.current.position.y = reduced ? 0 : Math.sin(t * 0.5) * 0.07;
    }

    if (halo.current) {
      halo.current.rotation.z = reduced ? 0.3 : t * 0.06;
    }
  });

  return (
    <>
      <StudioEnvironment dark={dark} />
      <Exposure value={dark ? 1.15 : 0.92} />
      <ambientLight intensity={dark ? 0.9 : 1.5} />
      <hemisphereLight
        args={[
          dark ? "#f7e6c4" : "#fffaf0",
          dark ? "#2a2116" : "#e3d3b4",
          dark ? 0.7 : 0.9,
        ]}
      />
      <directionalLight
        position={[5, 6, 5]}
        intensity={dark ? 3 : 2.2}
        color={dark ? "#ffe7bd" : "#fff4e2"}
      />
      <directionalLight
        position={[-6, 2, -3]}
        intensity={dark ? 1.8 : 1}
        color={dark ? "#c9d6f6" : "#e9eefb"}
      />
      <directionalLight
        position={[-3, 4, 5]}
        intensity={dark ? 1.6 : 1.2}
        color="#ffe9c4"
      />
      <spotLight
        position={[0.5, 7, 4]}
        angle={0.7}
        penumbra={1}
        intensity={dark ? 70 : 45}
        color="#ffd9a6"
      />
      <pointLight
        position={[0, -3.4, 3.4]}
        intensity={dark ? 22 : 14}
        color="#ffcf94"
      />

      <group ref={group} position={[0.35, 0.02, 0]} scale={0.88} rotation={[-0.42, -0.46, 0]}>
        <mesh geometry={ingot} rotation={[-0.04, 0, 0.02]}>
          <GoldMaterial roughness={0.28} dark={dark} />
          <mesh position={[0, 0.02, 0.66]}>
            <planeGeometry args={[2.3, 1.0]} />
            <meshBasicMaterial
              map={engraving}
              transparent
              depthWrite={false}
              polygonOffset
              polygonOffsetFactor={-2}
            />
          </mesh>
        </mesh>

        <mesh ref={halo} position={[0, 0, -1.45]} rotation={[1.4, 0.1, 0.28]}>
          <torusGeometry args={[2.7, 0.013, 16, 220]} />
          <meshStandardMaterial
            color={dark ? "#dcb972" : "#c9a258"}
            metalness={1}
            roughness={0.22}
            envMapIntensity={dark ? 2.8 : 1.7}
          />
        </mesh>

        <mesh position={[0, 0, -1.6]} rotation={[1.52, -0.3, -0.22]}>
          <torusGeometry args={[2.2, 0.008, 12, 180]} />
          <meshStandardMaterial
            color={dark ? "#f0d69b" : "#c2a066"}
            metalness={1}
            roughness={0.28}
            envMapIntensity={dark ? 2.4 : 1.4}
            transparent
            opacity={dark ? 0.65 : 0.5}
          />
        </mesh>

        <GoldDust dark={dark} />
      </group>
    </>
  );
}

type IdleWindow = Window & {
  requestIdleCallback?: (
    callback: () => void,
    options?: { timeout: number },
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
};

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ??
        canvas.getContext("webgl") ??
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

export function HeroVisual({ className = "" }: { className?: string }) {
  const { theme } = useTheme();
  const dark = theme === "dark";
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  const holder = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerState>({ x: 0, y: 0 });

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!supportsWebGL()) return;

    // Wait for the browser to be idle so the hero copy and fonts paint first;
    // the sculpture fades in over the static scene already on screen.
    const w = window as IdleWindow;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setReady(true);
    };

    if (w.requestIdleCallback) {
      const handle = w.requestIdleCallback(start, { timeout: 1500 });
      return () => {
        cancelled = true;
        w.cancelIdleCallback?.(handle);
      };
    }

    const timer = window.setTimeout(start, 900);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (event: PointerEvent) => {
      pointer.current = {
        x: (event.clientX / window.innerWidth) * 2 - 1,
        y: -((event.clientY / window.innerHeight) * 2 - 1),
      };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={holder}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="hero-halo absolute left-1/2 top-1/2 aspect-square w-[88%] max-w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[68%] max-w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/15" />
        <div className="absolute left-1/2 top-1/2 aspect-square w-[55%] max-w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-soft" />
        <div className="hero-contact absolute bottom-[14%] left-1/2 h-14 w-[46%] -translate-x-1/2 rounded-[50%] blur-2xl" />
      </div>

      {ready ? (
        <div className="absolute inset-0">
          <Canvas
            dpr={[1, 1.5]}
            frameloop={visible ? "always" : "never"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            camera={{ position: [0.1, 0.05, 11.4], fov: 34 }}
            style={{ width: "100%", height: "100%" }}
            onCreated={({ gl }) => {
              gl.toneMappingExposure = 1.15;
            }}
          >
            <Sculpture reduced={reduced} pointer={pointer} dark={dark} />
          </Canvas>
        </div>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative aspect-square w-[62%] max-w-[24rem]">
            <div className="hero-halo-core absolute inset-0 rounded-full" />
            <div
              className="absolute inset-[6%] rounded-full border border-gold/25 bg-cover bg-center opacity-90"
              style={{
                backgroundImage: "url('/images/molten-gold.jpg')",
                maskImage:
                  "radial-gradient(circle at 50% 50%, #000 55%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(circle at 50% 50%, #000 55%, transparent 78%)",
              }}
            />
            <div className="absolute -inset-[6%] rounded-full border border-line-soft" />
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/70 to-transparent lg:hidden" />
    </div>
  );
}
