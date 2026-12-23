/** Vẽ ảnh mực nước, phiếu bé ngoan và giấy phép chán bằng Canvas, không cần thư viện. */
import { veCanh, veHinh } from './hinh.js';

/** Người nhận ảnh gõ địa chỉ này là tự dùng được. */
export const LINK = 'viberace.github.io/ChanHoc';
const SANS = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
const DO = '#c1272d', GIAY = '#fffefa', MUC = '#241a45', PHU = '#5d5678', TIM = '#4a2c8f';

/** Xuống dòng theo bề rộng; từ quá dài thì cắt giữa từ, quá số dòng thì thêm dấu ba chấm. */
export function xuongDong(ctx, text, rong, toiDa = 9) {
  const ds = [];
  let cur = '';
  for (let tu of String(text).split(/\s+/).filter(Boolean)) {
    const thu = cur ? `${cur} ${tu}` : tu;
    if (ctx.measureText(thu).width <= rong) { cur = thu; continue; }
    if (cur) ds.push(cur);
    while (ctx.measureText(tu).width > rong) {
      const kt = [...tu];
      let n = kt.length;
      while (n > 1 && ctx.measureText(kt.slice(0, n).join('')).width > rong) n--;
      ds.push(kt.slice(0, n).join(''));
      tu = kt.slice(n).join('');
      if (!tu) break;
    }
    cur = tu;
  }
  if (cur) ds.push(cur);
  if (ds.length <= toiDa) return ds;
  const giu = ds.slice(0, toiDa);
  let cuoi = [...giu[toiDa - 1]];
  while (cuoi.length > 1 && ctx.measureText(`${cuoi.join('')}…`).width > rong) cuoi = cuoi.slice(0, -1);
  giu[toiDa - 1] = `${cuoi.join('').trimEnd()}…`;
  return giu;
}
function viet(ctx, text, x, y, rong, cao, toiDa) {
  for (const d of xuongDong(ctx, text, rong, toiDa)) { ctx.fillText(d, x, y); y += cao; }
  return y;
}
function khung(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}
function hop(ctx, x, y, w, h, r) {
  const [a, b] = Array.isArray(r) ? r : [r, r]; // [góc trên, góc dưới]
  ctx.beginPath();
  ctx.moveTo(x + a, y);
  ctx.arcTo(x + w, y, x + w, y + h, a);
  ctx.arcTo(x + w, y + h, x, y + h, b);
  ctx.arcTo(x, y + h, x, y, b);
  ctx.arcTo(x, y, x + w, y, a);
  ctx.closePath();
}

/** Con dấu nghiêng: khung kép, mỗi phần tử của `dong` một dòng. */
function dongDau(ctx, dong, x, y, { mau = DO, co = 38, nghieng = -0.12, nen = null } = {}) {
  const cao = co * 1.26;
  ctx.save();
  ctx.translate(x, y); ctx.rotate(nghieng); ctx.font = `800 ${co}px ${SANS}`;
  const w = Math.max(...dong.map((d) => ctx.measureText(d).width)) + co * 1.7, h = dong.length * cao + co * 1.25;
  if (nen) { ctx.fillStyle = nen; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.fill(); }
  ctx.strokeStyle = ctx.fillStyle = mau;
  ctx.lineWidth = 7; hop(ctx, -w / 2, -h / 2, w, h, 14); ctx.stroke();
  ctx.lineWidth = 2; hop(ctx, -w / 2 + 11, -h / 2 + 11, w - 22, h - 22, 8); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  dong.forEach((d, i) => ctx.fillText(d, 0, (i - (dong.length - 1) / 2) * cao + 2));
  ctx.restore();
}
const phong = (ctx) => (w, sz) => { ctx.font = `${w} ${sz}px ${SANS}`; };
/** Trang vở ô ly có lề đỏ. */
function vo(ctx, x, y, w, h, le) {
  ctx.save(); hop(ctx, x, y, w, h, 14); ctx.clip();
  ctx.fillStyle = GIAY; ctx.fillRect(x, y, w, h);
  for (const [buoc, mau, day] of [[18, '#eceaf6', 1], [72, '#d6d1ec', 2]]) {
    ctx.strokeStyle = mau; ctx.lineWidth = day; ctx.beginPath();
    for (let i = x + buoc; i < x + w; i += buoc) { ctx.moveTo(i, y); ctx.lineTo(i, y + h); }
    for (let i = y + buoc; i < y + h; i += buoc) { ctx.moveTo(x, i); ctx.lineTo(x + w, i); }
    ctx.stroke();
  }
  if (le) { ctx.strokeStyle = '#e58a8d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + le, y); ctx.lineTo(x + le, y + h); ctx.stroke(); }
  ctx.restore();
}

/** Ảnh mực nước 1080×1350. @param p { bac: 0–5, rut: 0–1, tenBac, dau, noi, sot, ngay } */
export function veNuoc(p) {
  const [c, ctx] = khung(1080, 1350), font = phong(ctx);
  ctx.fillStyle = TIM; ctx.fillRect(0, 0, 1080, 1350); vo(ctx, 40, 40, 1000, 1270);
  ctx.fillStyle = PHU; font(600, 32); viet(ctx, p.dau, 96, 128, 890, 40, 1);
  ctx.fillStyle = MUC; font(700, 44); ctx.fillText(p.bac ? 'Nước đang tới' : 'Tình hình', 96, 200);
  ctx.fillStyle = p.bac >= 4 ? DO : TIM; font(850, 138); ctx.fillText(p.tenBac, 90, 330);
  veCanh(ctx, p.bac, 96, 380, 888, 600, p.rut);
  ctx.strokeStyle = TIM; ctx.lineWidth = 4; ctx.strokeRect(96, 380, 888, 600);
  ctx.fillStyle = MUC; font(700, 42); let y = viet(ctx, p.noi, 96, 1052, 888, 54, 2);
  ctx.fillStyle = PHU; font(600, 34); viet(ctx, p.sot, 96, y + 12, 888, 44, 1);
  font(600, 28); ctx.fillText(LINK, 96, 1268); ctx.textAlign = 'right'; ctx.fillText(p.ngay, 984, 1268);
  return c;
}

/** Phiếu bé ngoan 1080×1080. @param p { ten, viec, khen, danhHieu, ngay } */
export function veNgoan(p) {
  const [c, ctx] = khung(1080, 1080), font = phong(ctx);
  ctx.fillStyle = '#f7c6cf'; ctx.fillRect(0, 0, 1080, 1080);
  ctx.fillStyle = '#fff5f5'; hop(ctx, 52, 52, 976, 976, 36); ctx.fill();
  ctx.strokeStyle = DO; ctx.lineWidth = 6; hop(ctx, 74, 74, 932, 932, 26); ctx.stroke();
  ctx.lineWidth = 2; hop(ctx, 88, 88, 904, 904, 18); ctx.stroke();
  for (const [x, y] of [[30, 30], [930, 30], [30, 930], [930, 930]]) veHinh(ctx, 'hoa', x, y, 120);
  veHinh(ctx, 'hoa', 410, 128, 260);
  ctx.textAlign = 'center'; ctx.fillStyle = DO; font(850, 92); ctx.fillText('PHIẾU BÉ NGOAN', 540, 496);
  ctx.fillStyle = MUC; let co = 58; do font(800, co); while (ctx.measureText(p.ten).width > 780 && --co > 36);
  viet(ctx, p.ten, 540, 588, 780, 64, 1);
  font(600, 42); let y = viet(ctx, p.viec, 540, 664, 780, 54, 2);
  ctx.fillStyle = PHU; font(500, 36); y = viet(ctx, p.khen, 540, y + 14, 760, 48, 2);
  ctx.fillStyle = TIM; font(800, 44); viet(ctx, p.danhHieu, 540, 884, 760, 50, 1);
  ctx.fillStyle = PHU; font(600, 27); ctx.fillText(`${p.ngay}  ·  ${LINK}`, 540, 952);
  return c;
}

/** Giấy phép chán 1080×1350. `phan`: 'giay' chưa đóng dấu, 'dau' chỉ con dấu trên nền trong. */
export function vePhep(p, ngay, den, phan) {
  const [c, ctx] = khung(1080, 1350), font = phong(ctx), L = 214, R = 760;
  if (phan === 'dau') { dongDau(ctx, p.dau, 742, 1084, { co: 60 }); return c; }
  ctx.fillStyle = TIM; ctx.fillRect(0, 0, 1080, 1350); vo(ctx, 40, 40, 1000, 1270, 130);
  veHinh(ctx, p.hinh, 824, 104, 150);
  ctx.fillStyle = PHU; font(600, 29); ctx.fillText('PHÒNG CẤP PHÉP CHÁN', L, 142);
  ctx.fillStyle = TIM; font(850, 88); ctx.fillText('Giấy phép', L, 246); ctx.fillText('chán học', L, 340);
  ctx.fillStyle = PHU; font(500, 34); ctx.fillText('Cấp cho', L, 424);
  ctx.fillStyle = MUC; font(800, 48); let y = viet(ctx, p.ten, L, 482, R, 56, 1) + 26;
  ctx.fillStyle = PHU; font(500, 34); ctx.fillText('Lý do', L, y);
  ctx.fillStyle = MUC; font(700, 41); y = viet(ctx, p.ly, L, y + 56, R, 54, 3) + 22;
  font(500, 36); y = viet(ctx, p.dieu, L, y, R, 48, 3) + 18; viet(ctx, p.cuoi, L, y, R, 48, 2);
  ctx.fillStyle = PHU; font(500, 32); ctx.fillText(ngay, L, 1064); ctx.fillText('Có giá trị tới', L, 1110);
  ctx.fillStyle = DO; font(850, 66); ctx.fillText(den, L, 1178);
  if (phan !== 'giay') dongDau(ctx, p.dau, 742, 1084, { co: 60 });
  ctx.fillStyle = PHU; font(600, 26); ctx.fillText(LINK, L, 1268); ctx.textAlign = 'right'; font(500, 24); ctx.fillText('Cho vui, không thay đơn xin nghỉ học', 984, 1268);
  return c;
}

export async function taoFile(canvas, ten) {
  const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/png'));
  if (!blob) throw new Error('Không tạo được ảnh, thử lại giúp nhé.');
  return new File([blob], ten, { type: 'image/png' });
}
