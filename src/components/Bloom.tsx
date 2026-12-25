"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Cells along each side of the grid that holds the distortion. */
const GRID = 56;
const STEP = 1 / 60;

const VERTEX = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

/* The Bloomgard mark as contour lines. Every pixel looks up the grid to see how far the drawing has been pushed. */
const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 size;
uniform vec3 pointer; // x, y and how present the pointer is, 0 to 1
uniform float time;
uniform float open;
uniform float flow;  // how far the layers have travelled outward
uniform float flare; // how far scrolling has opened the layers, 0 to 1
uniform vec3 paper, ink, light;
uniform highp sampler2D push;
out vec4 color;

// Smooth (B-spline) lookup, so the lines never show the grid.
vec2 pushed(vec2 uv) {
  vec2 st = uv * ${GRID}.0 - 0.5, i = floor(st), f = st - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w3 = f * f * f / 6.0;
  vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / g0) / ${GRID}.0, b = (i + 1.5 + w3 / g1) / ${GRID}.0;
  return g0.y * (g0.x * texture(push, a).xy + g1.x * texture(push, vec2(b.x, a.y)).xy)
       + g1.y * (g0.x * texture(push, vec2(a.x, b.y)).xy + g1.x * texture(push, b).xy);
}

void main() {
  float unit = 0.5 * min(size.x, size.y);
  vec2 p = (gl_FragCoord.xy - 0.5 * size) / unit;

  // A drop of water under the pointer, then the wake it leaves behind.
  vec2 away = p - pointer.xy;
  p -= away * 0.42 * pointer.z * exp(-dot(away, away) * 7.0);
  p -= pushed(gl_FragCoord.xy / size);

  float r = length(p), a = atan(p.y, p.x);
  float turn = a + (0.34 + 0.5 * flare) * sin(r * 3.4 - time * 0.32) * smoothstep(0.0, 0.5, r) * (1.0 - smoothstep(0.55, 0.9, r));
  float reach = smoothstep(0.0, 0.35, r);
  float petal = 1.0 + (0.135 + 0.1 * flare) * cos(4.0 * turn) * reach;
  petal += 0.045 * flare * cos(8.0 * turn - r * 9.0) * reach;
  float f = r / petal / (0.76 * open);
  f = mix(f, f * f * (1.6 - 0.6 * f), 0.6 * flare); // layers fan apart towards the heart

  float rings = f * 25.0 - flow;
  float fold = 0.5 + 0.5 * sin(4.0 * turn + f * 7.5 - time * 0.45);
  fold = mix(0.45, fold, smoothstep(0.08, 0.3, r));
  float weight = mix(0.1, 0.8 + 0.12 * flare, fold * fold) * mix(1.0, 0.75, f);
  // Lines are born at the heart and thin out to nothing at the rim.
  weight *= smoothstep(0.09, 0.16, r) * (1.0 - smoothstep(0.95, 1.0, f));
  float across = abs(fract(rings) - 0.5) * 2.0;
  float soft = max(fwidth(rings) * 1.5, 0.001);
  float line = (1.0 - smoothstep(weight - soft, weight + soft, across)) * smoothstep(0.0, soft, weight);

  // The one light, at the heart of the bloom.
  float px = max(fwidth(r), 0.001);
  float dot_ = 1.0 - smoothstep(0.034 - px, 0.034 + px, r);
  color = vec4(mix(mix(paper, ink, line), light, dot_), 1.0);
}`;

/** Reads #rrggbb, and the #rgb that the build shortens it to. */
const rgb = (value: string) => {
  const hex = value.trim().slice(1);
  const wide = hex.length < 6 ? [...hex].map((c) => c + c).join("") : hex;
  return [0, 2, 4].map((i) => parseInt(wide.slice(i, i + 2), 16) / 255);
};

function start(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  for (const [name, value] of [
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, name, value);
  }

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = { size: at("size"), pointer: at("pointer"), time: at("time"), open: at("open"), flow: at("flow"), flare: at("flare") };

  // Each cell is a weight on a spring, tied to its neighbours: x, y pairs.
  const push = new Float32Array(GRID * GRID * 2);
  const speed = new Float32Array(GRID * GRID * 2);
  const pointer = { x: 0, y: 0, toX: 0, toY: 0, here: 0, inside: false };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const night = window.matchMedia("(prefers-color-scheme: dark)");
  let frame = 0;
  let last = 0;
  let owed = 0;
  let time = 0;
  let flow = 0;
  let flare = 0;
  let stirred = 0;
  let visible = false;

  /** Runs `change` on every cell with its place in the drawing's own units. */
  const eachCell = (change: (i: number, x: number, y: number) => void) => {
    const unit = Math.min(canvas.width, canvas.height);
    const w = canvas.width / unit;
    const h = canvas.height / unit;
    for (let row = 0; row < GRID; row++)
      for (let col = 0; col < GRID; col++)
        change((row * GRID + col) * 2, (((col + 0.5) / GRID) * 2 - 1) * w, (((row + 0.5) / GRID) * 2 - 1) * h);
  };

  const simulate = () => {
    for (let row = 0; row < GRID; row++)
      for (let col = 0; col < GRID; col++)
        for (let axis = 0; axis < 2; axis++) {
          const i = (row * GRID + col) * 2 + axis;
          const around =
            push[col > 0 ? i - 2 : i] +
            push[col < GRID - 1 ? i + 2 : i] +
            push[row > 0 ? i - GRID * 2 : i] +
            push[row < GRID - 1 ? i + GRID * 2 : i];
          speed[i] = (speed[i] + (around - 4 * push[i]) * 0.09 - push[i] * 0.012) * 0.955;
        }
    for (let i = 0; i < push.length; i++) push[i] += speed[i];

    pointer.x += (pointer.toX - pointer.x) * 0.16;
    pointer.y += (pointer.toY - pointer.y) * 0.16;
    pointer.here += ((pointer.inside ? 1 : 0) - pointer.here) * 0.08;
    stirred *= 0.95;
    flare += (stirred - flare) * 0.1;
    flow += STEP * (0.22 + 5 * flare);
    time += STEP;
  };

  const draw = () => {
    const opening = still.matches ? 1 : 1 - Math.pow(1 - Math.min(time / 1.4, 1), 4);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, GRID, GRID, 0, gl.RG, gl.FLOAT, push);
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform3f(uniforms.pointer, pointer.x, pointer.y, pointer.here);
    gl.uniform1f(uniforms.time, time);
    gl.uniform1f(uniforms.flow, flow);
    gl.uniform1f(uniforms.flare, flare);
    gl.uniform1f(uniforms.open, 0.35 + 0.65 * opening);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    owed = Math.min(owed + (now - last) / 1000, STEP * 4);
    last = now;
    for (; owed >= STEP; owed -= STEP) simulate();
    draw();
    frame = requestAnimationFrame(tick);
  };

  /** Moves only while on screen, and never for people who ask for less motion. */
  const run = () => {
    cancelAnimationFrame(frame);
    if (!visible) return;
    if (still.matches) {
      push.fill(0);
      speed.fill(0);
      pointer.here = 0;
      flare = 0;
      stirred = 0;
      draw();
      return;
    }
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const recolor = () => {
    const style = getComputedStyle(canvas);
    gl.uniform3fv(at("paper"), rgb(style.getPropertyValue("--snow")));
    gl.uniform3fv(at("ink"), rgb(style.getPropertyValue("--iron")));
    gl.uniform3fv(at("light"), rgb(style.getPropertyValue("--palm")));
    if (visible) draw();
  };

  const place = (e: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    const unit = Math.min(box.width, box.height) / 2;
    return [(e.clientX - box.left - box.width / 2) / unit, (box.height / 2 - (e.clientY - box.top)) / unit];
  };

  const onMove = (e: PointerEvent) => {
    const [x, y] = place(e);
    if (!pointer.inside) {
      pointer.inside = true;
      pointer.toX = x;
      pointer.toY = y;
      if (pointer.here < 0.05) {
        pointer.x = x;
        pointer.y = y;
      }
      return;
    }
    const dx = Math.max(-0.3, Math.min(0.3, x - pointer.toX));
    const dy = Math.max(-0.3, Math.min(0.3, y - pointer.toY));
    pointer.toX = x;
    pointer.toY = y;
    eachCell((i, cx, cy) => {
      const near = Math.exp(-((cx - x) ** 2 + (cy - y) ** 2) * 14) * 0.13;
      speed[i] += dx * near;
      speed[i + 1] += dy * near;
    });
  };

  /** A press drops a stone in the water. */
  const onDown = (e: PointerEvent) => {
    const [x, y] = place(e);
    eachCell((i, cx, cy) => {
      const far = Math.hypot(cx - x, cy - y);
      const kick = Math.exp(-far * far * 16) * 0.22;
      speed[i] += (cx - x) * kick;
      speed[i + 1] += (cy - y) * kick;
    });
  };

  const onLeave = () => {
    pointer.inside = false;
  };

  /** Scrolling flares the layers open where they stand. They close again when it stops. */
  let scrolled = window.scrollY;
  const onScroll = () => {
    const moved = Math.abs(window.scrollY - scrolled);
    scrolled = window.scrollY;
    if (visible && !still.matches) stirred = Math.min(1, stirred + moved / 160);
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    if (visible) draw();
  });
  const watch = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });

  recolor();
  resize.observe(canvas);
  watch.observe(canvas);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("pointercancel", onLeave);
  window.addEventListener("scroll", onScroll, { passive: true });
  still.addEventListener("change", run);
  night.addEventListener("change", recolor);

  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    resize.disconnect();
    watch.disconnect();
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("pointercancel", onLeave);
    window.removeEventListener("scroll", onScroll);
    still.removeEventListener("change", run);
    night.removeEventListener("change", recolor);
    gl.deleteTexture(texture);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}

/** The mark in contour lines that bend like water under the pointer and flare open as the page scrolls. Shows the plain mark without WebGL. */
export default function Bloom({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    let stop = start(canvas);
    canvas.hidden = !stop;

    const onLost = (e: Event) => {
      e.preventDefault();
      stop?.();
      stop = null;
      canvas.hidden = true;
    };
    const onRestored = () => {
      canvas.hidden = false;
      stop = start(canvas);
      canvas.hidden = !stop;
    };
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    return () => {
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
      stop?.();
    };
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <noscript>
        <Mark />
      </noscript>
      <canvas ref={ref} className="peer absolute inset-0 size-full" />
      <div className="hidden peer-[[hidden]]:block">
        <Mark />
      </div>
    </div>
  );
}

function Mark() {
  return (
    <Image
      src="/icon-light.png"
      alt=""
      width={512}
      height={512}
      className="absolute inset-0 m-auto w-3/5 brightness-0 dark:invert"
    />
  );
}
