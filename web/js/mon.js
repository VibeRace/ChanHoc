/** Môn thi, mực nước và cách chia bài theo ngày. Không có DOM; mọi hàm nhận `now` từ ngoài để thử được. */

export const TOI_DA = { mon: 12, phan: 200, ten: 24 };
/** Sáu mực nước, từ khô tới ngập. */
export const BAC = ['Trên bờ', 'Mắt cá', 'Đầu gối', 'Bụng', 'Cổ', 'Mũi'];

export const gon = (s, max) => [...String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim()].slice(0, max).join('').trim();
export const cong = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const khoaNgay = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, '0')).join('-');
/** "2027-02-30" không phải ngày thật → null. */
export function docNgay(s) {
  const m = /^(20\d\d)-(\d\d)-(\d\d)$/.exec(String(s ?? ''));
  const d = m && new Date(m[1], m[2] - 1, m[3]);
  return d && khoaNgay(d) === s ? d : null;
}
export const cachNgay = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 86_400_000);

/** Kiểm tra ô nhập, trả về { mon } hoặc { loi, o }. `cu` là môn đang sửa; sửa môn mẫu thì thành môn mới của người dùng, tính từ đầu. */
export function taoMon({ ten, ngay, phan }, now, cu = null) {
  const t = gon(ten, TOI_DA.ten), d = docNgay(ngay), p = /^\d{1,3}$/.test(String(phan).trim()) ? Number(phan) : 0;
  if (!t) return { loi: 'Ghi tên môn hoặc tên bài.', o: 'ten' };
  if (!d) return { loi: 'Chọn ngày thi hoặc ngày phải nộp.', o: 'ngay' };
  if (cachNgay(now, d) < 0) return { loi: 'Ngày này đã qua rồi. Chuyện cũ mình không nhắc.', o: 'ngay' };
  if (cachNgay(now, d) > 366) return { loi: 'Còn hơn một năm lận. Đi chơi đi.', o: 'ngay' };
  if (p < 1 || p > TOI_DA.phan) return { loi: `Số phần là số từ 1 đến ${TOI_DA.phan}.`, o: 'phan' };
  if (cu && laMau(cu)) cu = null;
  return { mon: { id: cu?.id ?? +now, ten: t, ngay, phan: p, xong: Math.min(cu?.xong ?? 0, p), nay: cu?.nay ?? { ngay: '', so: 0 } } };
}
/** Môn mẫu cho người mới xem thử; tự biến mất khi thêm môn thật đầu tiên. */
export const MAU = 1;
const TEN_MAU = 'Lịch sử (mẫu)';
/** So cả tên, vì bản đầu cho sửa môn mẫu mà vẫn giữ mã cũ: môn đã đổi tên là môn thật, không được xóa. */
export const laMau = (m) => m.id === MAU && m.ten === TEN_MAU;
export const monMau = (now) => ({ id: MAU, ten: TEN_MAU, ngay: khoaNgay(cong(now, 3)), phan: 9, xong: 1, nay: { ngay: '', so: 0 } });
/** Đọc danh sách đã lưu, bỏ môn hỏng. */
export function docMon(text) {
  let t; try { t = JSON.parse(text ?? '[]'); } catch { return []; }
  if (!Array.isArray(t)) return [];
  const co = new Set(), so = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
  return t.filter((m) => m && so(m.id, 1, 1e15) && !co.has(m.id) && co.add(m.id) && typeof m.ten === 'string' && gon(m.ten, TOI_DA.ten) && docNgay(m.ngay) && so(m.phan, 1, TOI_DA.phan) && so(m.xong, 0, m.phan))
    .slice(0, TOI_DA.mon).map((m) => ({ id: m.id, ten: gon(m.ten, TOI_DA.ten), ngay: m.ngay, phan: m.phan, xong: m.xong, nay: so(m.nay?.so, 0, m.xong) && docNgay(m.nay.ngay) ? { ngay: m.nay.ngay, so: m.nay.so } : { ngay: '', so: 0 } }));
}
export const homNay = (m, now) => (m.nay.ngay === khoaNgay(now) ? m.nay.so : 0);
/** Đánh dấu thêm (`them` = 1) hoặc bớt (-1) một phần. */
export function danhDau(m, them, now) {
  const xong = Math.max(0, Math.min(m.phan, m.xong + them));
  return { ...m, xong, nay: { ngay: khoaNgay(now), so: Math.max(0, homNay(m, now) + xong - m.xong) } };
}

/** Ranh giới giữa các mực, tính bằng số phần phải học mỗi ngày. */
const NGUONG = [0, 0.5, 1, 2, 4, 12];
/** Mực nước: số phần còn lại chia cho số ngày còn lại trước hôm thi. `loai`: 'xong' | 'qua' | 'thi' | 'on'. */
export function mucNuoc(m, now) {
  const con = cachNgay(now, docNgay(m.ngay)), sot = m.phan - m.xong, moi = sot / Math.max(1, con);
  if (con < 0) return { loai: 'qua', bac: 0, con, sot, moi: 0, rut: 0 };
  if (!sot) return { loai: 'xong', bac: 0, con, sot, moi: 0, rut: 0 };
  const b = 1 + NGUONG.slice(1, -1).filter((x) => moi > x).length, bac = con ? b : Math.max(3, b);
  // vị trí trong bậc: 0 là sát mực trên, 1 là sắp rút xuống mực dưới
  const rut = Math.max(0, Math.min(1, (NGUONG[bac] - moi) / (NGUONG[bac] - NGUONG[bac - 1])));
  return { loai: con ? 'on' : 'thi', bac, con, sot, moi, rut };
}
/** Môn ngập nhất lên đầu, cùng mực thì môn thi sớm hơn; môn đã thi xuống cuối. */
export const sapXep = (ds, now) => ds.map((m) => [m, mucNuoc(m, now)]).sort(([a, x], [b, y]) => (x.loai === 'qua') - (y.loai === 'qua') || y.bac - x.bac || (a.ngay < b.ngay ? -1 : a.ngay > b.ngay ? 1 : a.id - b.id)).map(([m]) => m);

/**
 * Chia các phần còn lại cho từng ngày, rải đều. Còn từ bốn ngày thì chừa ngày cuối để ôn lại.
 * Tính từ số phần lúc đầu ngày, nên làm đủ phần hôm nay rồi thì hôm nay trống thật.
 * → [{ ngay: Date, phan: [số thứ tự], on: ngày ôn lại }]
 */
export function chiaLich(m, now) {
  const { con, sot, loai } = mucNuoc(m, now);
  if (loai === 'qua' || loai === 'xong') return [];
  const da = homNay(m, now), tong = sot + da, o = Math.max(1, con >= 4 ? con - 1 : con), lich = new Map();
  for (let i = da; i < tong; i++) { const k = Math.floor((i * o) / tong); lich.set(k, [...(lich.get(k) ?? []), m.xong + 1 + i - da]); }
  const kq = [...lich].map(([k, phan]) => ({ ngay: cong(now, k), phan, on: false }));
  if (con >= 4) kq.push({ ngay: cong(now, con - 1), phan: [], on: true });
  return kq;
}
/** [1,2,3] → "phần 1 đến 3". */
export const tenPhan = (p) => (p.length === 1 ? `phần ${p[0]}` : p.length === 2 ? `phần ${p[0]} và ${p[1]}` : `phần ${p[0]} đến ${p.at(-1)}`);
const THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
export const tenNgay = (d, now) => { const n = cachNgay(now, d); return n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : `${THU[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`; };
export const conChu = (con) => (con < 0 ? 'đã thi xong' : con === 0 ? 'thi hôm nay' : con === 1 ? 'mai thi' : `còn ${con} ngày`);

// ---------- Học năm phút ----------

export const LUOT = [5, 15, 25];
export const soMoi = (now) => ({ ngay: khoaNgay(now), lan: 0, phut: 0 });
export function docSo(text, now) {
  let t; try { t = JSON.parse(text ?? 'null'); } catch { /* sổ mới */ }
  return t?.ngay === khoaNgay(now) && Number.isInteger(t.lan) && t.lan >= 0 && Number.isInteger(t.phut) && t.phut >= 0 ? { ngay: t.ngay, lan: t.lan, phut: t.phut } : soMoi(now);
}
/** Lượt đang chạy, lưu bằng giờ kết thúc để tải lại trang vẫn đúng. Quá hạn hơn ba giờ thì bỏ, vì nhiều khả năng đã quên. */
export function docLuot(text, now) {
  let t; try { t = JSON.parse(text ?? 'null'); } catch { return null; }
  return t && LUOT.includes(t.phut) && Number.isFinite(t.het) && t.het - now <= t.phut * 60_000 && now - t.het < 3 * 3_600_000 ? { phut: t.phut, het: t.het, mon: gon(t.mon, TOI_DA.ten), id: Number.isInteger(t.id) ? t.id : 0 } : null;
}
export const dongHo = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
