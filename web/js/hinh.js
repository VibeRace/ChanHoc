/**
 * Hình vẽ của trang, dùng chung cho SVG trên trang và Canvas trên ảnh. Biểu tượng nằm trong khung 64×64.
 * Nét: [màu, d] là tô; [màu, d, độ dày] là vẽ đường.
 */
const E = (x, y, a, b = a) => `M${x - a} ${y}a${a} ${b} 0 1 0 ${a * 2} 0a${a} ${b} 0 1 0 ${-a * 2} 0Z`;
const R = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
const DA = '#f4c9a1', DA2 = '#e3ad82', NET = '#33302a', HONG = '#f2957f', DO = '#b3201f', VANG = '#ffd84d', TIM = '#4a2c8f', XANH = '#2f7d4f', XAM = '#b9c4be';


export const HINH = {
  lich: [['#fffdf5', R(8, 12, 48, 44, 5)], [XAM, R(8, 12, 48, 44, 5), 1.6], [DO, 'M13 12h38q5 0 5 5v8H8v-8q0-5 5-5Z'], [NET, 'M20 7v9M44 7v9', 3.4], [DO, 'M24 33h16l-9 17', 4]],
  dongho: [[NET, 'M18 52l-5 7M46 52l5 7', 4], [DO, E(16, 14, 8) + E(48, 14, 8)], [DO, E(32, 34, 23)], ['#fffdf5', E(32, 34, 17.5)], [NET, 'M32 23v11l8 5', 3]],
  luot: [['#33303a', R(17, 5, 30, 54, 5)], ['#eaf5fa', R(20.5, 10, 23, 41, 1.5)], [DO, 'M32 29q-3-6-7-3t0 8l7 7 7-7q4-5 0-8t-7 3Z'], ['#fff', E(32, 55, 1.7)]],
  trang: [['#2b2358', E(32, 32, 27)], [VANG, 'M37 11a20 20 0 1 0 16 29A17 17 0 0 1 37 11Z'], ['#fff', E(46, 17, 1.6) + E(53, 28, 1.2) + E(15, 17, 1.2)], ['#cfc4f2', 'M42 24h8l-8 9h8M52 35h5l-5 6h5', 2.2]],
  choi: [['#a97350', 'M49 6l5 4-22 28-5-4Z'], [DO, 'M24 31l11 9-4 5-12-9Z'], [VANG, 'M19 36l12 9q-3 11-16 15Q9 55 5 53q9-5 14-17Z'], ['#d9a92e', 'M16 45l-6 9M21 48l-6 9M26 50l-4 6', 2]],
  mi: [['#cdbdb0', 'M24 14q-4-4 0-8M34 14q-4-4 0-8M44 14q-4-4 0-8', 2.4], ['#a97350', 'M44 20L60 9M47 23l15-8', 2.4], ['#ffe39a', E(31, 27, 23, 7)], ['#e8b84a', 'M12 27q4-5 8 0t8 0 8 0 8 0M16 31q4-4 8 0t8 0 8 0', 2], ['#fff', E(38, 25, 5, 3.5)], [VANG, E(38, 25, 2.4, 1.8)], [DO, 'M7 28h49q-1 18-13 25v4H20v-4Q8 46 7 28Z'], ['#fff', 'M12 37h39', 2]],
  meo: [['#fffdf5', R(5, 42, 54, 14, 2)], [XAM, R(5, 42, 54, 14, 2), 1.4], ['#e59a4b', 'M10 45q0-17 20-17h13q14 0 14 12 0 7-8 7H16q-6 0-6-2Z'], ['#e59a4b', 'M12 33L13 17l8 5h7l8-5 1 16q0 9-12.5 9T12 33Z'], ['#c97c2f', 'M44 30q3 5 0 10M50 32q3 4 0 8M21 22v5M25 21.5v5M29 22v5', 2.2], [NET, 'M17 32q2 2 4 0M28 32q2 2 4 0', 1.7], [HONG, 'M23 34.5h3l-1.5 2Z'], [NET, 'M24.5 36.5q-2 2.5-4 .5M24.5 36.5q2 2.5 4 .5', 1.2]],
  mua: [['#9fb4cf', 'M18 40Q6 40 6 29T17 18Q21 7 33 8t14 12q11 0 11 10T47 40Z'], ['#4a9cc4', 'M18 46l-3 9M29 46l-3 11M40 46l-3 9M50 46l-3 9', 3]],
  but: [[HONG, 'M46 5l13 13-5 5L41 10Z'], [XAM, 'M41 10l13 13-4 4L37 14Z'], [VANG, 'M37 14l13 13-29 29L8 43Z'], ['#e0b32c', 'M43.5 20.5l-29 29', 3], [DA, 'M8 43l13 13-17 4Z'], [NET, 'M6 52l6 6-8 2Z']],
  nhac: [[TIM, 'M22 48V14l30-7v34', 4], [TIM, 'M22 22l30-7V7L22 14Z'], [TIM, E(15.5, 48.5, 8.5, 6.5) + E(45.5, 41.5, 8.5, 6.5)]],
  tv: [[NET, 'M23 5l9 10L41 5', 2.6], ['#8a5a3c', R(5, 14, 54, 39, 6)], ['#cfe9f5', R(10, 19, 36, 29, 4)], [DO, 'M23 26l14 7.5-14 7.5Z'], [VANG, E(52.5, 25, 2.6) + E(52.5, 34, 2.6)], [NET, 'M16 55l-3 5M48 55l3 5', 3]],
  sach: [[TIM, 'M4 14q15-6 28 2 13-8 28-2v38q-15-6-28 2-13-8-28-2Z'], ['#fffdf5', 'M8 15q13-4 23 3v32q-10-6-23-3ZM56 15q-13-4-23 3v32q10-6 23-3Z'], [XAM, 'M13 23q7-1 13 2M13 30q7-1 13 2M13 37q7-1 13 2', 1.8], [DO, 'M40 28q0-5 5-5t5 4.5q0 3.5-5 5.5v3M45 41v.2', 3.2]],
  xe: [[NET, E(15, 43, 11) + E(49, 43, 11), 3], ['#b9c4be', 'M15 43h.1M49 43h.1', 5], [DO, 'M15 43l9-20h17l8 20M24 23l9 20h-18M33 43l8-20M41 23l-2-8h7', 3.6], [NET, 'M18 20h11M24 23l-1-3', 3.6], [TIM, E(33, 43, 3.4)]],
  hop: [['#cfdcd4', R(4, 9, 38, 26, 7)], ['#cfdcd4', 'M12 33v11l11-11Z'], [XANH, R(20, 25, 40, 25, 7)], [XANH, 'M52 48v11L41 48Z'], ['#fff', E(31, 37.5, 2.6) + E(40, 37.5, 2.6) + E(49, 37.5, 2.6)]],
  caphe: [['#fffdf5', 'M44 27h6q8 0 8 8t-8 8h-7', 4.5], [XAM, 'M44 24.5h6q10 0 10 10.5t-10 10.5h-7M44 29.5h6q5.5 0 5.5 5.5t-5.5 5.5h-6', 1.4], ['#fffdf5', 'M8 22h38v22q0 11-11 11H19Q8 55 8 44Z'], [XAM, 'M8 22h38v22q0 11-11 11H19Q8 55 8 44Z', 1.6], ['#6e452c', E(27, 23, 17, 3.4)], [XAM, 'M20 15q-4-4 0-8M31 15q-4-4 0-8', 2.4]],
  may: [[NET, R(10, 10, 44, 32, 4)], ['#dff1fa', R(14, 14, 36, 24, 2)], [TIM, 'M19 20h14M19 26h20', 2.6], [VANG, R(19, 30, 26, 4, 2)], [DO, R(19, 30, 9, 4, 2)], ['#b9c4be', 'M4 44h56l-3 8q-1 2-3 2H10q-2 0-3-2Z'], ['#8d9a93', R(25, 44, 14, 3, 1)]],
  bong: [['#ffffff', E(32, 32, 26)], [NET, E(32, 32, 26), 2.4], [NET, 'M32 22l9.5 7-3.6 11H26l-3.6-11Z'], [NET, 'M32 22V9M41.5 29l13-4M38 40l8 11M26 40l-8 11M22.5 29l-13-4', 2.4], [NET, 'M25 7.5h14l-7 6ZM57 21l1.5 13-6-8ZM7 21L5.5 34l6-8ZM42 55l9-7-6-1ZM22 55l-9-7 6-1Z']],
  cap: [[NET, 'M24 14q0-9 8-9t8 9', 3.4], [DO, 'M13 28q0-16 19-16t19 16v26q0 5-5 5H18q-5 0-5-5Z'], ['#8e1a20', R(6, 34, 8, 19, 4) + R(50, 34, 8, 19, 4)], ['#e8a33d', R(19, 36, 26, 17, 4)], [NET, 'M19 42h26M32 42v5', 2], ['#ffe9c7', R(25, 21, 14, 6, 3)]],
  bang: [['#8a5a3c', R(4, 10, 56, 40, 4)], ['#2f6b53', R(8, 14, 48, 32, 2)], ['#ffffff', 'M15 23h12M15 30h20M15 37h9', 2.2], ['#ffe39a', 'M41 24q0-4 4-4t4 3.6q0 3-4 4.6v2.6M45 36v.2', 2.6], ['#8a5a3c', 'M14 50l-4 9M50 50l4 9', 3.4]],
  han: [['#8a5a3c', R(12, 5, 40, 7, 3) + R(12, 52, 40, 7, 3)], ['#dff1fa', 'M17 12h30q0 13-11 20 11 7 11 20H17q0-13 11-20-11-7-11-20Z'], [VANG, 'M22 21h20q-3 6-10 10-7-4-10-10ZM19 52q2-9 13-11 11 2 13 11Z'], ['#e0a800', 'M32 31v9', 2], ['#9fb4cf', 'M17 12h30q0 13-11 20 11 7 11 20H17q0-13 11-20-11-7-11-20Z', 1.8]],
  phao: [[DO, E(32, 32, 27)], ['#fffdf5', 'M32 5a27 27 0 0 1 19 8L42 22a14 14 0 0 0-10-4ZM59 32a27 27 0 0 1-8 19L42 42a14 14 0 0 0 4-10ZM32 59a27 27 0 0 1-19-8L22 42a14 14 0 0 0 10 4ZM5 32a27 27 0 0 1 8-19L22 22a14 14 0 0 0-4 10Z'], ['#dff1fa', E(32, 32, 13)]],
  hoa: [[DO, [0, 1, 2, 3, 4].map((i) => { const a = (i * 72 - 90) * Math.PI / 180; return E(+(32 + 15 * Math.cos(a)).toFixed(1), +(32 + 15 * Math.sin(a)).toFixed(1), 12.5); }).join('')], [VANG, E(32, 32, 9.5)], ['#e0a800', E(29, 30, 1.3) + E(35, 30, 1.3)], ['#b86f00', 'M28 34.5q4 3.5 8 0', 1.7]],
};

/** Mặt nước theo từng bậc, đo trong khung cảnh cao 260. */
export const MAT_NUOC = [258, 236, 206, 160, 112, 88];
const song = (y, k = 0) => { let d = `M-260 ${y}`; for (let x = -260 + k; x < 460; x += 40) d += 'q10-7 20 0t20 0'; return `${d}V270H-260Z`; };
/** Cảnh một bạn đứng trong nước; `rut` 0–1 hạ mặt nước chút ít trong cùng một bậc, để học một phần là thấy nước rút. Tới mũi thì luôn có kính lặn, ống thở và phao vịt: ngập nhưng vẫn ổn. */
export function canh(bac, rut = 0) {
  const y = MAT_NUOC[bac] + (bac ? Math.round(rut * (bac === 5 ? 6 : 13)) : 0), lan = bac === 5, net = [];
  net.push([VANG, E(215, 38, 17)], ['#ffffff', E(-20, 42, 26, 9) + E(2, 36, 18, 10) + E(232, 62, 24, 8) + E(170, 24, 15, 5)], ['#f0dcae', 'M-260 250h720v20h-720Z']);
  // thước đo ở bên trái
  net.push(['#ffffff', R(20, 62, 13, 190, 3)], [TIM, R(20, 62, 13, 190, 3), 1.6], [DO, MAT_NUOC.slice(1).map((v) => `M21 ${v}h11`).join(''), 2.6], [TIM, [97, 124, 136, 148, 172, 184, 196, 221, 246].map((v) => `M27 ${v}h5`).join(''), 1.4]);
  // người
  net.push(['#2b3a67', 'M80 170h40l3 74H105l-5-50-5 50H77Z'], ['#ffffff', R(73, 240, 24, 11, 5) + R(103, 240, 24, 11, 5)], [XAM, R(73, 240, 24, 11, 5) + R(103, 240, 24, 11, 5), 1.5], [DO, R(66, 112, 20, 50, 8) + R(114, 112, 20, 50, 8)]);
  const tay = bac >= 4 ? 'M80 122Q60 104 60 78M120 122q20-18 20-44' : bac === 3 ? 'M80 120q-18 8-24 22M120 120q18 8 24 22' : 'M79 120q-9 22-5 46M121 120q9 22 5 46';
  net.push(['#ffffff', 'M76 116q24-12 48 0l-2 58H78Z'], ['#d5dcec', 'M76 116q24-12 48 0l-2 58H78Z', 1.4], ['#ffffff', tay, 13], ['#d5dcec', 'M100 116v58', 1.4]);
  net.push([DA, bac >= 4 ? E(60, 76, 7) + E(140, 76, 7) : bac === 3 ? E(55, 144, 7) + E(145, 144, 7) : E(74, 169, 7) + E(126, 169, 7)]);
  net.push([DA2, 'M92 98h16v16q-8 6-16 0Z'], ['#dfe5f3', 'M88 110l12 9 12-9 4 4-13 12h-6L84 114Z'], [DA, E(75, 72, 5, 6.5) + E(125, 72, 5, 6.5)], [DA, E(100, 70, 25, 28)], ['#2f2420', 'M74 70Q68 38 98 37q34-2 28 33-4-14-12-19-15 9-32 3-6 6-8 16Z']);
  if (lan) net.push(['#33303a', 'M130 78V34q0-6 6-6', 5], [DO, 'M130 40V30', 5], [NET, R(80, 61, 40, 20, 9)], ['#bfe6f7', R(83, 64, 34, 14, 6)], [NET, E(92, 71, 2.2, 2.8) + E(108, 71, 2.2, 2.8)], ['#ffffff', 'M86 68l5-3', 2]);
  else {
    net.push(bac <= 1 ? [NET, 'M86 70q4-5 8 0M106 70q4-5 8 0', 2.4] : [NET, E(90, 70, 2.6, 3.2) + E(110, 70, 2.6, 3.2)]);
    if (bac >= 2) net.push([NET, bac === 2 ? 'M85 62h9M106 62h9' : 'M85 63l9-4M106 59l9 4', 2.2]);
    if (bac <= 1) net.push([HONG, E(83, 79, 4.5, 3) + E(117, 79, 4.5, 3)]);
    net.push([NET, 'M100 74q-2.5 4 1 4', 1.7], bac === 0 ? ['#8d2a22', 'M91 83h18q-1 9-9 9t-9-9Z'] : [NET, ['', 'M92 84q8 7 16 0', 'M93 87h14', 'M93 88q7-5 14 0', 'M92 88q4-4 8 0t8 0'][bac], 2.3]);
    if (bac >= 3) net.push(['#8fd0ee', 'M121 48q6 8 0 10q-6-2 0-10Z']);
  }
  net.push(['rgb(58 156 214 / .5)', song(y - 4, -14), 0, 'sau']);
  if (lan) net.push([VANG, E(100, y + 6, 46, 11)], ['#e0a800', E(100, y + 3, 30, 5)], [VANG, E(60, y - 10, 12)], [NET, E(56, y - 12, 1.8)], ['#f08a24', `M50 ${y - 9}l-10 2 10 4Z`]);
  if (bac >= 3) net.push(['#fffdf5', `M165 ${y - 9}l24-5 4 14-24 5Z`], [XAM, `M171 ${y - 5}l14-3M172 ${y}l14-3`, 1.6]);
  net.push(['rgb(38 128 196 / .72)', song(y), 0, 'truoc']);
  if (bac >= 4) net.push(['#ff9d4d', `M168 ${y + 60}q14-12 30 0-16 12-30 0l-10 8v-16Z`], [NET, E(189, y + 58, 1.7)]);
  return net;
}

const NS = 'http://www.w3.org/2000/svg';
function dung(net, khung, lop) {
  const s = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ viewBox: khung, class: lop, 'aria-hidden': 'true', focusable: 'false', preserveAspectRatio: 'xMidYMax slice' })) s.setAttribute(k, v);
  for (const [mau, d, day, l] of net) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); p.setAttribute('fill', day ? 'none' : mau);
    if (l) p.setAttribute('class', `song-${l}`);
    if (day) for (const [k, v] of Object.entries({ stroke: mau, 'stroke-width': day, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) p.setAttribute(k, v);
    s.append(p);
  }
  return s;
}
export const svg = (ten) => dung(HINH[ten], '0 0 64 64', 'hinh');
export const svgCanh = (bac, rut) => dung(canh(bac, rut), '-150 0 500 260', 'canh-ve');
function to(ctx, net) {
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const [mau, d, day] of net) {
    const p = new Path2D(d);
    if (day) { ctx.strokeStyle = mau; ctx.lineWidth = day; ctx.stroke(p); } else { ctx.fillStyle = mau; ctx.fill(p); }
  }
}
/** Vẽ lên Canvas, (x, y) là góc trên bên trái. */
export function veHinh(ctx, ten, x, y, co) { ctx.save(); ctx.translate(x, y); ctx.scale(co / 64, co / 64); to(ctx, HINH[ten]); ctx.restore(); }
/** Cảnh nước trong khung x, y, w, h; phần thừa hai bên bị cắt. */
export function veCanh(ctx, bac, x, y, w, h, rut = 0) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#d9effa'; ctx.fillRect(x, y, w, h);
  const t = h / 260; ctx.translate(x + w / 2 - 100 * t, y); ctx.scale(t, t); to(ctx, canh(bac, rut)); ctx.restore();
}
