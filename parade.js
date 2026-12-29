// The parade at the top of the page. Four hand-drawn couples walk, the purple line rolls by under their feet, the dog brings the mail.
(() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = document.querySelector('#crowd'), c = cv.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 2);
  // from the back of the line to the front. n: drawings, w/h: size of one, cols: per row, gap: space ahead, in heights
  const CAST = [{ src: 'img/walk/dog.webp', dog: 1, n: 20, w: 640, h: 247, cols: 6, gap: .3 }, { src: 'img/walk/beanie.webp', n: 17, w: 355, h: 420, cols: 10, gap: .36 }, { src: 'img/walk/men.webp', n: 27, w: 352, h: 470, cols: 11, gap: .3 }, { src: 'img/walk/old.webp', n: 17, w: 349, h: 420, cols: 11, gap: .42 }, { src: 'img/walk/bride.webp', n: 18, w: 469, h: 420, cols: 8, gap: .5 }];
  let W, H, fh, train, line, L, t = 0, last = 0, seen = false, ready = false, seed = 5;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, wide = o => o.dog ? fh * .92 : o.w / 420 * fh;
  function crayon(g, p, w, col) { // same crayon as Noor and Elle's line
    for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / (w * .16))); g.fillStyle = col;
      for (let j = 0; j < n; j++) { const k = j / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k; g.beginPath(); g.arc(x, y, w * .4 * (.88 + rnd() * .16), 0, 7); g.fill(); for (let q = 0; q < 3; q++) { const a = rnd() * 7, r = w * (.36 + rnd() * .1); g.beginPath(); g.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, w * (.04 + rnd() * .06), 0, 7); g.fill() } }
      g.globalCompositeOperation = 'destination-out'; for (let j = 0; j < n * 1.5; j++) { const k = rnd(), a = rnd() * 7, r = w * .46 * Math.sqrt(rnd()); g.beginPath(); g.arc(x0 + (x1 - x0) * k + Math.cos(a) * r, y0 + (y1 - y0) * k + Math.sin(a) * r, w * (.018 + rnd() * .036), 0, 7); g.fill() } g.globalCompositeOperation = 'source-over' } }
  function size() {
    W = cv.clientWidth; fh = Math.max(225, Math.min(W * .225, 340)); H = fh * 1.3; cv.style.height = H + 'px'; cv.width = W * DPR; cv.height = H * DPR;
    train = CAST.reduce((s, o) => s + wide(o) + o.gap * fh, 0);
    // one length of line that joins up with itself: flat, two bounces, a loop, flat, one bounce
    const p = [], u = fh, y0 = H - fh * .045; let x = 0; const flat = d => { for (let i = 0; i < d; i += 6) p.push([x + i, y0 + Math.sin(i / d * 6.283) * u * .012]); x += d }, hop = (d, h) => { for (let i = 0; i < d; i += 5) p.push([x + i, y0 - Math.sin(i / d * 3.1416) * h]); x += d }, loop = d => { for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283; p.push([x + i / 40 * d + Math.sin(a) * u * .15 * -1 * -1, y0 - (1 - Math.cos(a)) * u * .11]) } x += d };
    flat(u * .9); hop(u * .42, u * .24); hop(u * .34, u * .15); flat(u * .8); loop(u * .22); flat(u * .5); loop(u * .22); flat(u * 1.1); hop(u * .5, u * .3); L = x; p.push([L, y0]);
    line = document.createElement('canvas'); line.width = L * DPR; line.height = cv.height; const g = line.getContext('2d'); g.scale(DPR, DPR); seed = 5; crayon(g, p, Math.max(6, fh * .028), '#4f28d9') }
  function draw() {
    c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, W, H); const base = H - fh * .035, drift = fh * .17, walk = fh * .62;
    for (let x = -((t * (walk - drift)) % L); x < W; x += L) c.drawImage(line, x, 0, L, H);
    // start with the older couple in the middle of the screen
    const upto = CAST.slice(0, 3).reduce((s, o) => s + wide(o) + o.gap * fh, 0) + wide(CAST[3]) / 2; let x0 = (W * (W < 700 ? .5 : .47) - upto + t * drift) % train; while (x0 > 0) x0 -= train;
    for (; x0 < W; x0 += train) { let x = x0; CAST.forEach((o, i) => { const w = wide(o); if (o.im && x < W && x + w > 0) {
      { const k = Math.floor(t * 12 + i * 5) % o.n, h = o.dog ? w * o.h / o.w : o.h / 420 * fh; c.drawImage(o.im, k % o.cols * o.w, Math.floor(k / o.cols) * o.h, o.w, o.h, x, base - h + fh * .025, w, h) } } x += w + o.gap * fh }) } }
  function tick(n) { if (!seen) { last = 0; return } requestAnimationFrame(tick); if (last && n - last < 15) return; if (last) t += Math.min(n - last, 60) / 1000; last = n; draw() }
  Promise.all(CAST.map(o => new Promise(r => { const i = new Image; i.onload = () => { o.im = i; r() }; i.onerror = r; i.src = o.src }))).then(() => { size(); draw(); ready = true;
    if (!calm) new IntersectionObserver(e => { const s = e[0].isIntersecting; if (s && !seen) { seen = true; requestAnimationFrame(tick) } else if (!s) seen = false }).observe(cv) });
  addEventListener('resize', () => { if (ready && cv.clientWidth !== W) { size(); draw() } });
})();
