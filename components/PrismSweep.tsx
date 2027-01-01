"use client";

import { useEffect, useRef } from "react";

/**
 * A fan of glass bands that sweeps across the background. Each band refracts
 * (offsets) a light → gold → rose → blue → shadow ramp, so the colour steps at
 * every band edge. Moving the pointer bends the light.
 *
 * Performance: one cheap fragment shader, drawn only while the intro plays or
 * the pointer is easing — it sits idle otherwise and pauses off-screen.
 */

type Palette = { light: string; gold: string; rose: string; blue: string; shadow: string };

type Props = {
  className?: string;
  position?: number; // where the ramp settles, 0–1 across the width
  angle?: number; // band tilt in degrees
  bands?: number; // bands across the height
  spread?: number; // how much the bands fan out to the right
  curvature?: number; // how much the bands bow
  width?: number; // length of the colour ramp, 0–1 of the width
  refraction?: number; // how far each band offsets the ramp
  duration?: number; // intro sweep, seconds
  drift?: number; // idle sway amount (0 = still)
  pointerStrength?: number;
  smoothing?: number; // pointer easing per frame, 0–1
  resolution?: number; // max device-pixel ratio
  colors?: Partial<Palette>;
};

const DEFAULT_COLORS: Palette = {
  light: "#F6F3FC",
  gold: "#FFD1A3",
  rose: "#F58CA9",
  blue: "#5964F5",
  shadow: "#171B49",
};

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uPos, uAngle, uBands, uSpread, uCurv, uWidth, uRefr;
uniform vec2 uPointer;
uniform float uPS;
uniform vec3 c0, c1, c2, c3, c4;

vec3 ramp(float g) {
  // stops tuned so the light holds long, then gold, rose, blue, and a long shadow
  vec3 col = c0;
  col = mix(col, c1, smoothstep(0.00, 0.15, g));
  col = mix(col, c2, smoothstep(0.15, 0.28, g));
  col = mix(col, c3, smoothstep(0.28, 0.45, g));
  col = mix(col, c4, smoothstep(0.45, 0.80, g));
  return col;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  uv.y = 1.0 - uv.y;                       // top = 0
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);

  float a = radians(uAngle * 0.55 + uPointer.y * uPS * 60.0);
  vec2 dir = vec2(cos(a), sin(a));
  vec2 nrm = vec2(-dir.y, dir.x);

  float u = dot(p, dir) / aspect;          // along the bands, ~0–1
  float v = dot(p - vec2(0.0, 0.5), nrm);  // across the bands, centred

  // fan out to the right and bow slightly
  v /= 1.0 + uSpread * 0.6 * u;
  v += uCurv * 0.09 * (u - 0.35) * (u - 0.35);

  float b = v * uBands;
  float t = fract(b);
  float id = floor(b);

  // anti-aliased sawtooth: rises across the band, drops back at the edge
  float aa = clamp(uBands * 1.5 / uRes.y, 0.002, 0.2);
  float saw = t * (1.0 - smoothstep(1.0 - aa, 1.0, t));

  float shift = uRefr * (0.11 * (saw - 0.5) - 0.006 * id);
  float pos = uPos + uPointer.x * uPS * 1.5;
  float g = (uv.x + shift - pos) / uWidth + 0.5;

  vec3 col = ramp(g);

  // glass edge: faint shade at each band's leading edge, faint sheen at its trailing edge
  float midRamp = smoothstep(0.05, 0.3, g) * (1.0 - smoothstep(0.55, 0.9, g));
  col *= 1.0 - 0.07 * (1.0 - smoothstep(0.0, 0.22, saw)) * midRamp;
  col += 0.05 * smoothstep(0.75, 1.0, saw) * midRamp;

  gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function PrismSweep({
  className = "",
  position = 0.55,
  angle = 17,
  bands = 10,
  spread = 0.48,
  curvature = 0.92,
  width = 0.75,
  refraction = 1,
  duration = 1.6,
  drift = 0,
  pointerStrength = 0.04,
  smoothing = 0.22,
  resolution = 1.5,
  colors,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const palette = { ...DEFAULT_COLORS, ...colors };
  const colorKey = Object.values(palette).join();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;
    const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return; // the section's own background colour shows instead

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = (n: string) => gl.getUniformLocation(prog, n);
    gl.uniform1f(U("uAngle"), angle);
    gl.uniform1f(U("uBands"), bands);
    gl.uniform1f(U("uSpread"), spread);
    gl.uniform1f(U("uCurv"), curvature);
    gl.uniform1f(U("uWidth"), width);
    gl.uniform1f(U("uRefr"), refraction);
    gl.uniform1f(U("uPS"), pointerStrength);
    (["light", "gold", "rose", "blue", "shadow"] as const).forEach((k, i) =>
      gl.uniform3fv(U(`c${i}`), hexToRgb(palette[k]))
    );
    const uRes = U("uRes");
    const uPos = U("uPos");
    const uPointer = U("uPointer");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const from = -0.6; // start fully in shadow, then sweep the light in
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let visible = true;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, resolution);
      const w = Math.max(1, Math.round(host.clientWidth * dpr));
      const h = Math.max(1, Math.round(host.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    };

    const frame = (now: number) => {
      raf = 0;
      const k = reduce ? 1 : Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - k, 4);
      cur.x += (target.x - cur.x) * smoothing;
      cur.y += (target.y - cur.y) * smoothing;
      const sway = drift ? Math.sin(now / 1600) * drift * 0.08 : 0;

      gl.uniform1f(uPos, from + (position - from) * eased + sway);
      gl.uniform2f(uPointer, cur.x, cur.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      const settled = k >= 1 && Math.abs(target.x - cur.x) < 1e-4 && Math.abs(target.y - cur.y) < 1e-4 && !drift;
      if (!settled && visible) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (reduce) return;
      const r = host.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      target.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    const ro = new ResizeObserver(() => {
      resize();
      kick();
    });
    ro.observe(host);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(host);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);

    resize();
    kick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      // free GPU objects but keep the context: React may remount onto this same canvas
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [position, angle, bands, spread, curvature, width, refraction, duration, drift, pointerStrength, smoothing, resolution, colorKey]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 size-full ${className}`} />;
}
