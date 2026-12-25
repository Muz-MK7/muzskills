# Ambient and stylised effects

Helpers such as `reduceMotion` and `onceVisible` come from [setup.md](setup.md).

Loops that run for more than 5 seconds beside other content need a pause control. Decorative elements need `aria-hidden="true"`.

## Particles

**Use for** a hero or celebration background. **Avoid behind** small text.

```html
<div class="particles-box"><canvas class="particles" aria-hidden="true"></canvas></div>
```
```css
.particles-box { position: relative; min-height: 240px; }
.particles { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
```
```js
function particles(canvas, { count = 50, colour = '#4338ca' } = {}) {
  const ctx = canvas.getContext('2d');
  let W = 0;
  let H = 0;
  let id = 0;
  let last = 0;
  const dots = Array.from({ length: count }, () => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5,
    vx: (Math.random() - .5) * .02, vy: -.01 - Math.random() * .03, a: .2 + Math.random() * .5,
  }));
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = colour;
    for (const d of dots) {
      ctx.globalAlpha = d.a;
      ctx.beginPath();
      ctx.arc(d.x * W, d.y * H, d.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  const frame = (now) => {
    const dt = Math.min(.05, (now - last) / 1000);
    last = now;
    for (const d of dots) { d.x = (d.x + d.vx * dt + 1) % 1; d.y = (d.y + d.vy * dt + 1) % 1; }
    draw();
    id = requestAnimationFrame(frame);
  };
  const stop = () => { cancelAnimationFrame(id); id = 0; };
  const start = () => { if (!id && !reduceMotion()) { last = performance.now(); id = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  });
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
  ro.observe(canvas);
  io.observe(canvas);
  return { start, stop, destroy() { stop(); ro.disconnect(); io.disconnect(); } };
}
const field = particles(document.querySelector('.particles'));
```

Connect `field.stop()` and `field.start()` to the pause control.

## Parallax

**Use for** hero scenes with separate foreground and background layers. **Avoid for** text the user is reading.

```html
<section class="parallax">
  <div class="parallax-back" aria-hidden="true"></div>
  <h2>Above the clouds</h2>
</section>
```
```css
.parallax { position: relative; overflow: clip; display: grid; place-items: center; min-height: 420px; }
.parallax-back { position: absolute; inset: -15% 0; background: linear-gradient(#c7d2fe, #fbcfe8); }
.parallax h2 { position: relative; }
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .parallax { view-timeline: --scene; }
    .parallax-back { animation: drift linear both; animation-timeline: --scene; }
  }
}
@keyframes drift { from { transform: translateY(-10%); } to { transform: translateY(10%); } }
```

Browsers without scroll-driven animations show a still background, which is a good fallback. Do not take over native scrolling.

## Kaleidoscope

**Use for** music, art and event visuals. **Avoid near** reading content.

```html
<div class="kaleidoscope" aria-hidden="true"></div>
```
```css
.kaleidoscope { position: relative; width: 280px; aspect-ratio: 1; border-radius: 50%; overflow: clip; }
.kaleidoscope i {
  position: absolute; inset: 0;
  clip-path: polygon(50% 50%, 36.3% 0, 63.7% 0);
  background: url("before.jpg") 0 0 / 200% 200%;
  animation: kaleido 10s ease-in-out infinite alternate;
}
@keyframes kaleido { to { background-position: 100% 60%; } }
```
```js
const scope = document.querySelector('.kaleidoscope');
for (let i = 0; i < 12; i++) {
  const wedge = document.createElement('i');
  wedge.style.transform = `rotate(${i * 30}deg) scaleX(${i % 2 ? -1 : 1})`; // every other wedge is mirrored
  scope.append(wedge);
}
```

Twelve wedges of 30° make a full circle. Moving a background redraws every frame, so keep it small.

## Repeater

**Use for** loaders, sound waves and radial patterns. **Avoid** adding so many copies that the shape is lost.

```html
<div class="repeater" aria-hidden="true"></div>
```
```css
.repeater { position: relative; width: 120px; height: 120px; }
.repeater i {
  position: absolute; left: 56px; top: 6px; width: 8px; height: 26px; border-radius: 4px;
  background: #4338ca; transform-origin: 50% 54px; transform: rotate(calc(var(--i) * 30deg));
  animation: repeat-pulse 1.2s linear calc(var(--i) * 100ms - 1.2s) infinite;
}
@keyframes repeat-pulse { from { opacity: 1; } to { opacity: .15; } }
```
```js
const repeater = document.querySelector('.repeater');
for (let i = 0; i < 12; i++) {
  const copy = document.createElement('i');
  copy.style.setProperty('--i', i);
  repeater.append(copy);
}
```

If it is a loader, also show or announce the word "Loading".

## Stop-motion style

**Use for** illustrated, craft or children's brands. **Avoid for** interface controls, where it looks like lag.

```html
<div class="stop-motion" aria-hidden="true"></div>
```
```css
.stop-motion {
  width: 72px; height: 72px; border-radius: 14px; background: #b45309;
  animation: hop 900ms steps(1) 3 both;
}
@keyframes hop {
  0% { transform: none; }
  16% { transform: scale(1.12, .86); }
  32% { transform: translateY(-26px) rotate(-5deg) scale(.95, 1.08); }
  48% { transform: translateY(-38px) rotate(3deg); }
  64% { transform: translateY(-18px) rotate(6deg); }
  80% { transform: scale(1.1, .9); }
  100% { transform: none; }
}
```

`steps(1)` holds each pose. Aim for 8–12 poses a second.

## Wiggle

**Use for** drawing attention once to a bell, gift or draggable item. **Avoid** endless wiggling.

```html
<div class="wiggle">Gift</div>
```
```css
.wiggle { display: inline-block; transform-origin: 50% 20%; animation: wiggle 600ms ease-in-out 1; }
@keyframes wiggle {
  0%, 100% { transform: rotate(0); }
  18% { transform: rotate(-7deg); }
  38% { transform: rotate(6deg); }
  58% { transform: rotate(-4deg); }
  78% { transform: rotate(2deg); }
}
```

## Ping-pong loop

**Use for** a gently floating product or background shape. **Avoid** moving several items in step with each other.

```html
<div class="ping-pong" aria-hidden="true"></div>
```
```css
.ping-pong {
  width: 72px; height: 72px; border-radius: 50%; background: #be185d;
  animation: float 2.4s ease-in-out infinite alternate;
}
.is-paused .ping-pong { animation-play-state: paused; }
@keyframes float { from { transform: translateY(6px); } to { transform: translateY(-6px); } }
```

Toggle `is-paused` on a parent from the pause control.

## Line boil

**Use for** hand-drawn illustrations and logos. **Avoid for** text and large artwork.

```html
<svg class="boil" viewBox="0 0 160 100" width="240" height="150" aria-hidden="true">
  <filter id="boil-filter" x="-10%" y="-10%" width="120%" height="120%">
    <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="1" result="noise" />
    <feDisplacementMap in="SourceGraphic" in2="noise" scale="5" />
  </filter>
  <g filter="url(#boil-filter)" fill="none" stroke="currentColor" stroke-width="3">
    <circle cx="50" cy="50" r="30" /><path d="M95 75 L120 25 L145 75 Z" />
  </g>
</svg>
```
```js
function lineBoil(svg, fps = 7) {
  if (reduceMotion()) return () => {};
  const noise = svg.querySelector('feTurbulence');
  let seed = 1;
  let timer = 0;
  const stop = () => { clearInterval(timer); timer = 0; };
  const start = () => { timer ||= setInterval(() => noise.setAttribute('seed', (seed = (seed % 4) + 1)), 1000 / fps); };
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
  io.observe(svg);
  return () => { stop(); io.disconnect(); };
}
const stopBoil = lineBoil(document.querySelector('.boil'));
```

Six to eight changes a second looks hand-drawn. Faster looks like noise.

## Liquid metal

**Use for** a hero background, logo panel or album-style visual. **Avoid behind** text, and use only one per page.

```html
<canvas class="metal" aria-hidden="true"></canvas>
```
```css
.metal { display: block; width: 100%; height: 320px; background: linear-gradient(120deg, #1f2430, #e5e9f0 45%, #4b5563 60%, #f8fafc); }
```
```js
function liquidMetal(canvas, speed = 1) {
  const gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: true });
  if (!gl) return () => {}; // the CSS gradient stays visible
  const shader = (type, source) => { const s = gl.createShader(type); gl.shaderSource(s, source); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, 'attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }'));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform vec2 size; uniform float time;
    void main() {
      vec2 p = (gl_FragCoord.xy * 2. - size) / min(size.x, size.y);
      for (float i = 1.; i < 5.; i++) {
        p.x += .55 / i * sin(i * 1.7 * p.y + time * .6 + i);
        p.y += .45 / i * cos(i * 1.5 * p.x + time * .5);
      }
      float b = .5 + .5 * sin(p.x * 2.2 + p.y * 2.8);
      float m = smoothstep(0., .5, b) - .6 * smoothstep(.45, .62, b) + .65 * smoothstep(.78, 1., b);
      vec3 colour = mix(vec3(.07, .08, .1), vec3(.93, .95, .97), clamp(m, 0., 1.));
      colour += .03 * vec3(-1., 0., 1.) * sin(b * 9.); // slight cool and warm tint
      gl_FragColor = vec4(colour, 1.);
    }`));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const size = gl.getUniformLocation(program, 'size');
  const time = gl.getUniformLocation(program, 'time');
  let id = 0;
  let clock = 4;
  let last = 0;
  const draw = () => { gl.uniform2f(size, canvas.width, canvas.height); gl.uniform1f(time, clock); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const frame = (now) => { clock += Math.min(.05, (now - last) / 1000) * speed; last = now; draw(); id = requestAnimationFrame(frame); };
  const stop = () => { cancelAnimationFrame(id); id = 0; };
  const start = () => { if (!id && !reduceMotion()) { last = performance.now(); id = requestAnimationFrame(frame); } };
  const ro = new ResizeObserver(() => {
    canvas.width = Math.min(1000, canvas.clientWidth); // soft shapes do not need full resolution
    canvas.height = Math.round((canvas.width * canvas.clientHeight) / canvas.clientWidth);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  });
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
  ro.observe(canvas);
  io.observe(canvas);
  return () => { stop(); ro.disconnect(); io.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}
const stopMetal = liquidMetal(document.querySelector('.metal'));
```

Test it on an older phone. To save battery, export one frame as an image and show that instead.

## CRT effect

**Use for** games, retro technology and music. **Avoid over** long text, forms or video.

```html
<div class="crt"><p>READY<br>LOAD "HELLO"</p></div>
```
```css
.crt {
  position: relative; overflow: clip; min-height: 240px; padding: 32px; border-radius: 22px / 18px;
  color: #a7f3c0; background: radial-gradient(#0f2a1c, #04100a 80%);
  font: 1.25rem/1.6 ui-monospace, Consolas, monospace;
  text-shadow: 0 0 6px rgb(110 231 160 / .55);
  animation: crt-on 450ms cubic-bezier(.22, 1, .36, 1) both;
}
.crt::before, .crt::after { content: ""; position: absolute; inset: 0; pointer-events: none; }
.crt::before { background: repeating-linear-gradient(rgb(0 0 0 / .28) 0 1px, transparent 1px 3px); }
.crt::after { background: radial-gradient(transparent 55%, rgb(0 0 0 / .55)); }
@keyframes crt-on {
  0% { transform: scale(1, .01); }
  45% { transform: scale(1, .02); }
  100% { transform: none; }
}
```

Do not add flicker. It can trigger seizures and tires the eyes.
