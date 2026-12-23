import { BAC, LUOT, laMau, monMau, chiaLich, conChu, danhDau, docLuot, docMon, docSo, dongHo, gon, khoaNgay, cong, homNay, mucNuoc, sapXep, taoMon, tenNgay, tenPhan, TOI_DA } from './mon.js';
import { LOI_DUNG, TUA_DUNG, nguyHiem } from './an-toan.js';
import { KHEN, LOI_NHAN, MON_GOI, NUOC_RUT, danhHieu, tuDienCua, luocRut, noi } from './chu.js';
import { HAN, capPhep, gioChu, lyDoCua } from './phep.js';
import { svg, svgCanh } from './hinh.js';
import { giamChuyenDong, phaoGiay, rung } from './hieu-ung.js';
import { taoFile, veNgoan, veNuoc, vePhep } from './anh.js';

const $ = (id) => document.getElementById(id);
function h(the, thuoc = {}, ...con) {
  const e = document.createElement(the);
  for (const [k, v] of Object.entries(thuoc)) {
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v != null && v !== false) e.setAttribute(k, v);
  }
  e.append(...con.filter((x) => x != null));
  return e;
}
/** Chỉ ghi khi chữ đổi, để đồng hồ chạy không làm trình duyệt vẽ lại vô ích. */
const chu = (id, s) => { const e = $(id); if (e.textContent !== s) e.textContent = s; };
const DIA_CHI = location.href.split(/[?#]/)[0];
const doc = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const ghi = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const PHAO = ['#ffd84d', '#e33b36', '#4fae78', '#fffdf5', '#8fd0ee', '#ff8a5c'];
const ngayChu = (d) => [d.getDate(), d.getMonth() + 1, d.getFullYear()].map((x) => String(x).padStart(2, '0')).join('/');

const chon = (ten, ds) => ds.map((x) => h('label', {}, h('input', { type: 'radio', name: ten, value: x.id }), h('span', {}, x.hinh ? svg(x.hinh) : null, x.nhan)));
const dangChon = (o) => o.querySelector('input:checked')?.value;

let hen;
/** Thông báo ngắn; `lam` là { nhan, viec } để thêm một nút, ví dụ hoàn tác. */
function bao(s, lam) {
  $('bao').replaceChildren(h('span', {}, s)); if (lam) $('bao').append(h('button', { type: 'button', onclick: () => { $('bao').hidden = true; lam.viec(); } }, lam.nhan));
  $('bao').hidden = false; clearTimeout(hen); hen = setTimeout(() => { $('bao').hidden = true; }, lam ? 8000 : 4500);
}

// ---------- Trang: mỗi trang một hash để nút Back của điện thoại hoạt động ----------

const TUA = { nuoc: document.title, hoc: 'Học 5 phút · Chán Học', phep: 'Giấy phép chán · Chán Học', nang: 'Cẩm nang · Chán Học' };
const HASH = { '#hoc': 'hoc', '#giay-phep': 'phep', '#to-phep': 'phep', '#cam-nang': 'nang' };
let trang = 'nuoc', phep = null;
function doiTrang({ dau = false } = {}) {
  trang = HASH[location.hash] ?? 'nuoc';
  const raPhep = !!phep && location.hash === '#to-phep';
  for (const k of Object.keys(TUA)) { $(`trang-${k}`).hidden = k !== trang; if (k === trang) $(`tab-${k}`).setAttribute('aria-current', 'page'); else $(`tab-${k}`).removeAttribute('aria-current'); }
  $('f-phep').hidden = raPhep; $('kq').hidden = !raPhep;
  if ($('hop-anh').open) $('hop-anh').close();
  document.title = TUA[trang];
  if (dau) return;
  $('bao').hidden = true;
  if (trang === 'nang') chonRut(); nhip();
  scrollTo(0, 0);
  if (raPhep) $('kq-tua').focus({ preventScroll: true });
}
addEventListener('hashchange', () => doiTrang());
/** Đang ở đúng hash đó (tải lại trang, hoặc bấm Back về) thì không có hashchange, nên phải tự đổi trang. */
const toi = (hash) => { if (location.hash === hash) doiTrang(); else location.hash = hash; };

// ---------- Ảnh: gửi hoặc lưu ----------

async function guiLink(o) {
  try { if (navigator.share) { await navigator.share({ title: 'Chán Học', text: 'Đo xem nước tới đâu rồi trước mỗi kỳ thi.', url: DIA_CHI }); return; } }
  catch (e) { if (e?.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(DIA_CHI); o('Đã sao chép link.'); } catch { o(DIA_CHI); }
}
/** Ảnh kèm nút. `lop`: { giay, dau } để đóng dấu trước mắt người xem. File tạo sẵn vì Safari chỉ cho mở bảng chia sẻ ngay trong lúc bấm nút. */
async function oAnh(canvas, tenFile, moTa, lop) {
  const f = await taoFile(canvas, tenFile), dong = h('p', { class: 'mo nho', role: 'status' });
  const luu = () => {
    const url = URL.createObjectURL(f); h('a', { href: url, download: f.name }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    dong.textContent = 'Đã tải ảnh về máy. Không thấy ảnh thì nhấn giữ vào ảnh để lưu.';
  };
  const gui = async () => { try { await navigator.share({ files: [f] }); } catch (e) { if (e?.name !== 'AbortError') luu(); } };
  const co = !!navigator.canShare?.({ files: [f] }), dongDau = lop && !giamChuyenDong();
  // Dùng data URL để nhấn giữ lưu được cả trong trình duyệt của Facebook, Zalo.
  const du = canvas.toDataURL('image/png');
  const anh = h('img', { src: dongDau ? lop.giay.toDataURL('image/png') : du, alt: moTa, width: canvas.width, height: canvas.height });
  const dau = dongDau ? h('img', { class: 'dong-dau', src: lop.dau.toDataURL('image/png'), alt: '' }) : null;
  if (dau) setTimeout(() => { rung(40); anh.src = du; anh.decode().catch(() => {}).then(() => dau.remove()); }, 750);
  return h('div', { class: 'o-anh' }, h('div', { class: 'khung-anh' }, anh, dau),
    h('div', { class: 'nut-hang' },
      co ? h('button', { class: 'nut chinh', type: 'button', onclick: gui }, 'Gửi ảnh') : null,
      h('button', { class: co ? 'nut' : 'nut chinh', type: 'button', onclick: luu }, 'Lưu ảnh'),
      h('button', { class: 'nut', type: 'button', onclick: () => guiLink((t) => { dong.textContent = t; }) }, 'Gửi link')), dong);
}
async function moAnh(canvas, tenFile, tua, moTa) {
  try { $('hop-anh-than').replaceChildren(await oAnh(canvas, tenFile, moTa)); } catch (e) { bao(e.message); return; }
  chu('hop-anh-tua', tua); $('hop-anh').showModal(); $('hop-anh-tua').focus({ preventScroll: true });
}
/** Trong ô tự viết có câu nói về tự hại: thôi đùa, chỉ còn lời nhắn. */
function moLoiDung() {
  $('hop-anh-than').replaceChildren(h('p', { class: 'that-long' }, LOI_DUNG));
  chu('hop-anh-tua', TUA_DUNG); $('hop-anh').showModal(); $('hop-anh-tua').focus({ preventScroll: true });
}
$('hop-anh').addEventListener('click', (e) => { if (e.target === $('hop-anh') || e.target.closest('[data-dong]')) $('hop-anh').close(); });

// ---------- Nước tới đâu ----------

const K_MON = 'chan_hoc_mon', K_TEN = 'chan_hoc_ten', K_SO = 'chan_hoc_so', K_LUOT = 'chan_hoc_luot', K_PHEP = 'chan_hoc_phep', K_NHOM = 'chan_hoc_nhom';
let mon = docMon(doc(K_MON)), xem = null, sua = null, bacCu = -1, rutCu = 0, veDau, ngayVe = '';
const luuMon = () => { if (!ghi(K_MON, JSON.stringify(mon))) bao('Trình duyệt không cho lưu. Danh sách sẽ mất khi đóng trang.'); };

function hienTai(now) {
  const ds = sapXep(mon, now), m = ds.find((x) => x.id === xem) ?? ds[0];
  if (!m) return { m: null, bac: 0, tenBac: 'Lặng sóng', cau: noi('trong'), dau: 'Mực nước hiện tại' };
  const n = mucNuoc(m, now);
  return { m, n, bac: n.bac, rut: n.rut, tenBac: n.loai === 'qua' ? 'Rút hết' : BAC[n.bac], cau: noi(n.loai, n.bac, now.getDate()), dau: `${m.ten}, ${conChu(n.con)}`, sot: `Đã học ${m.xong} trong ${m.phan} phần` };
}
function veMon() {
  const now = new Date(), ds = sapXep(mon, now), t = hienTai(now); ngayVe = khoaNgay(now);
  chu('dau', t.bac ? `${t.dau}. Nước đang tới` : t.dau); chu('bac', t.tenBac); chu('noi', t.cau);
  $('bac').classList.toggle('gap', t.bac >= 4);
  const rut = t.rut ?? 0;
  if (t.bac !== bacCu || rut !== rutCu) {
    const cu = bacCu, dang = t.bac > bacCu || (t.bac === bacCu && rut < rutCu); bacCu = t.bac; rutCu = rut;
    $('canh').replaceChildren(svgCanh(t.bac, rut));
    if (cu >= 0) $('canh').firstChild.classList.add(dang ? 'dang' : 'rut');
  }
  $('mon-mau').hidden = mon.length > 0; $('khoe').hidden = !t.m; $('loi-nhan').hidden = t.bac !== 5;
  const mo = new Set([...$('mon-ds').querySelectorAll('.mon:has(.lich[open])')].map((x) => x.dataset.id));
  $('mon-ds').replaceChildren(...ds.map((m) => theMon(m, now, m === t.m)));
  for (const x of $('mon-ds').children) x.querySelector('.lich').open = mo.has(x.dataset.id);
  $('them-mon').hidden = mon.length >= TOI_DA.mon && !sua;
  const cu = $('hoc-mon').value; $('hoc-mon').replaceChildren(h('option', { value: '' }, 'Không ghi môn'), ...ds.map((m) => h('option', { value: m.id }, m.ten))); $('hoc-mon').value = cu; if ($('hoc-mon').selectedIndex < 0) $('hoc-mon').value = '';
}
/** Ghi thêm hoặc bớt một phần đã học. Môn vừa học hết thì ăn mừng, lát sau màn hình về môn đang ngập nhất. */
function ghiPhan(id, them) {
  const cu = mon.find((x) => x.id === id); if (!cu) return null;
  const moi = danhDau(cu, them, new Date()); mon = mon.map((x) => (x.id === id ? moi : x)); luuMon(); veMon(); rung(12);
  if (them > 0 && cu.xong < cu.phan && moi.xong === moi.phan) {
    phaoGiay(PHAO, document.body, 150); rung([60, 60, 160]);
    bao(`Lên bờ rồi! ${moi.ten} đã học hết.`, trang === 'nuoc' ? { nhan: 'Khoe', viec: () => khoeMuc(id) } : null);
    clearTimeout(veDau); veDau = setTimeout(() => { if (xem === id) { xem = null; veMon(); } }, 4000);
  }
  return moi;
}
function theMon(m, now, dang) {
  const n = mucNuoc(m, now), lich = chiaLich(m, now), nay = lich[0] && khoaNgay(lich[0].ngay) === khoaNgay(now) && !lich[0].on ? lich[0] : null;
  const viec = n.loai === 'xong' ? 'Đã học hết. Giỏi thật, không đùa.' : n.loai === 'qua' ? 'Đã thi xong. Xóa đi cho nhẹ lòng cũng được.' : nay ? `Hôm nay học ${tenPhan(nay.phan)}.` : homNay(m, now) ? 'Hôm nay đủ rồi. Đi chơi đi.' : `Hôm nay nghỉ. ${tenNgay(lich[0].ngay, now)} học ${tenPhan(lich[0].phan)}.`;
  const bam = (them) => () => {
    xem = m.id; const moi = ghiPhan(m.id, them); if (!moi) return;
    if (them > 0 && moi.xong < moi.phan) bao(`${mucNuoc(moi, new Date()).bac < n.bac ? `Nước rút xuống ${BAC[mucNuoc(moi, new Date()).bac].toLowerCase()}.` : 'Nước rút một chút.'}`, { nhan: 'Hoàn tác', viec: () => { xem = m.id; ghiPhan(m.id, -1); } });
    $('mon-ds').querySelector(`[data-id="${m.id}"] ${them > 0 && moi.xong < m.phan ? '.xong-phan' : '.lich summary'}`)?.focus({ preventScroll: true });
  };
  const hoc = () => { if (!luot) { vuaXong = null; $('hoc-mon').value = m.id; } location.hash = '#hoc'; };
  const xoa = () => { const cu = mon; mon = mon.filter((x) => x.id !== m.id); if (sua === m.id) thoiSua(); luuMon(); veMon(); bao(`Đã xóa ${m.ten}.`, { nhan: 'Hoàn tác', viec: () => { mon = [...mon, ...cu.filter((x) => x.id === m.id && !mon.some((y) => y.id === x.id))].slice(0, TOI_DA.mon); luuMon(); veMon(); } }); };
  const suaMon = () => { sua = m.id; $('ten-mon').value = m.ten; $('ngay-thi').value = m.ngay; $('so-phan').value = m.phan; chu('luu-mon', 'Lưu thay đổi'); chu('them-tua', `Sửa ${m.ten}`); $('them-mon').hidden = false; $('them-mon').open = true; $('ten-mon').focus(); };
  const conLam = n.loai === 'on' || n.loai === 'thi';
  return h('article', { class: `the mon b${n.bac}${dang ? ' dang-xem' : ''}`, 'data-id': m.id },
    h('button', { class: 'mon-dau', type: 'button', 'aria-pressed': String(dang), onclick: () => { clearTimeout(veDau); xem = m.id; veMon(); scrollTo({ top: 0, behavior: giamChuyenDong() ? 'auto' : 'smooth' }); } },
      h('b', {}, m.ten), h('span', { class: 'nhan-bac' }, n.loai === 'qua' ? 'Rút hết' : BAC[n.bac]), h('span', { class: 'mo nho' }, `${conChu(n.con)[0].toUpperCase()}${conChu(n.con).slice(1)}, ${m.xong}/${m.phan} phần`)),
    h('progress', { max: m.phan, value: m.xong, 'aria-label': `Đã học ${m.xong} trong ${m.phan} phần` }), h('p', { class: 'viec' }, viec),
    !conLam ? null : h('div', { class: 'mon-nut' }, h('button', { class: 'nut chinh', type: 'button', 'aria-label': `Học 5 phút môn ${m.ten}`, onclick: hoc }, 'Học 5 phút'), h('button', { class: 'nut xong-phan', type: 'button', 'aria-label': `Xong một phần của ${m.ten}`, onclick: bam(1) }, 'Xong một phần')),
    h('details', { class: 'lich' }, h('summary', {}, lich.length ? 'Lịch và chỉnh sửa' : 'Chỉnh sửa'),
      lich.length ? h('ul', {}, ...lich.map((x) => h('li', {}, h('b', {}, tenNgay(x.ngay, now)), x.on ? ' ôn lại, không học phần mới' : ` ${tenPhan(x.phan)}`))) : null,
      h('div', { class: 'hai-nut' }, h('button', { class: 'nut', type: 'button', onclick: suaMon }, 'Sửa'), n.loai !== 'qua' && m.xong ? h('button', { class: 'nut', type: 'button', 'aria-label': `Bớt một phần đã học của ${m.ten}`, onclick: bam(-1) }, 'Bớt 1 phần') : null, h('button', { class: 'nut', type: 'button', onclick: xoa }, 'Xóa'))));
}
function thoiSua() { sua = null; $('f-mon').reset(); chu('luu-mon', 'Thêm môn'); chu('them-tua', 'Thêm môn thi hoặc bài phải nộp'); chu('mon-loi', ''); }
$('f-mon').addEventListener('submit', (e) => {
  e.preventDefault();
  if (nguyHiem($('ten-mon').value)) { moLoiDung(); return; }
  const cu = mon.find((x) => x.id === sua) ?? null, r = taoMon({ ten: $('ten-mon').value, ngay: $('ngay-thi').value, phan: $('so-phan').value }, new Date(), cu);
  chu('mon-loi', r.loi ?? ''); if (r.loi) { $({ ten: 'ten-mon', ngay: 'ngay-thi', phan: 'so-phan' }[r.o]).focus(); return; }
  mon = cu ? mon.map((x) => (x.id === cu.id ? r.mon : x)) : [...mon.filter((x) => !laMau(x)), r.mon].slice(0, TOI_DA.mon); xem = r.mon.id; luuMon(); thoiSua(); $('them-mon').open = false; veMon();
  scrollTo({ top: 0, behavior: giamChuyenDong() ? 'auto' : 'smooth' });
});
$('mon-mau').addEventListener('click', () => {
  thoiSua(); mon = [monMau(new Date())]; xem = null; $('them-mon').open = false; veMon(); luuMon(); bao('Đây là môn mẫu. Bấm thử, nó tự mất khi bạn thêm môn thật.');
  scrollTo({ top: 0, behavior: giamChuyenDong() ? 'auto' : 'smooth' });
});
/** Nút bấm sẵn để khỏi gõ: đặt giá trị cho ô `o`. */
const goi = (o, ds) => ds.map(([nhan, tri]) => h('button', { type: 'button', onclick: () => { $(o).value = typeof tri === 'function' ? tri() : tri; chu('mon-loi', ''); } }, nhan));
$('goi-ngay').append(...goi('ngay-thi', [['Ngày mai', 1], ['3 ngày nữa', 3], ['1 tuần nữa', 7], ['2 tuần nữa', 14]].map(([a, n]) => [a, () => khoaNgay(cong(new Date(), n))])));
$('goi-phan').append(...goi('so-phan', [3, 5, 8, 12].map((n) => [`${n} phần`, String(n)])));
$('khoe').addEventListener('click', () => khoeMuc());
function khoeMuc(id = null) {
  if (id) { clearTimeout(veDau); xem = id; veMon(); }
  const now = new Date(), t = hienTai(now); if (!t.m) return;
  moAnh(veNuoc({ bac: t.bac, rut: t.rut, tenBac: t.tenBac, dau: t.dau, noi: t.cau, sot: t.sot, ngay: ngayChu(now) }), 'nuoc-toi-dau.png', 'Nước tới đâu rồi', `${t.dau}. Nước đang tới: ${t.tenBac}. ${t.cau} ${t.sot}.`);
}

// ---------- Học năm phút ----------

let so = docSo(doc(K_SO), new Date()), luot = docLuot(doc(K_LUOT), Date.now()), vuaXong = null, khoaMan = null;
$('hoc-phut').append(...chon('phut', LUOT.map((p) => ({ id: p, nhan: `${p} phút` })))); $('hoc-phut').querySelector('input').checked = true;
$('hoc-hinh').append(svg('sach')); $('hoc-ten').value = gon(doc(K_TEN), 20);
const phutChon = () => Number(dangChon($('hoc-phut')));
/** Giữ màn hình sáng khi đang học; máy không cho thì thôi. */
async function giuSang(co) { try { if (co && !khoaMan) { khoaMan = await navigator.wakeLock.request('screen'); khoaMan.addEventListener('release', () => { khoaMan = null; }); } else if (!co) await khoaMan?.release(); } catch { /* không hỗ trợ */ } }
function veHoc() {
  const now = Date.now(), con = luot ? luot.het - now : 0;
  if (so.ngay !== khoaNgay(new Date())) so = docSo(null, new Date());
  if (luot && con <= 0) {
    so = { ...so, lan: so.lan + 1, phut: so.phut + luot.phut }; ghi(K_SO, JSON.stringify(so));
    vuaXong = luot; luot = null; ghi(K_LUOT, 'null'); giuSang(false); rung([200, 100, 200]);
    if (trang === 'hoc') phaoGiay(PHAO, document.body, 130); else bao(`Xong ${vuaXong.phut} phút học.`, { nhan: 'Nhận phiếu', viec: () => { location.hash = '#hoc'; } });
  }
  const phut = luot?.phut ?? vuaXong?.phut ?? phutChon();
  $('vong').style.setProperty('--p', luot ? (1 - con / (phut * 60_000)).toFixed(4) : vuaXong ? 1 : 0);
  chu('hoc-so', vuaXong ? 'Xong!' : dongHo(luot ? con : phut * 60_000));
  chu('hoc-noi', vuaXong ? 'Được nghỉ thật rồi, không cần thấy có lỗi.' : luot ? (luot.mon ? `Đang học ${luot.mon}. Chỉ vậy thôi.` : 'Đang học. Chỉ vậy thôi.') : 'Chỉ cần ngần này. Hết giờ mà vẫn chán thì được dừng.');
  const mx = vuaXong && mon.find((x) => x.id === vuaXong.id), nx = mx && mucNuoc(mx, new Date());
  $('hoc-rut').hidden = !mx || nx.loai === 'qua'; $('hoc-rut-nut').hidden = !mx || nx.loai === 'xong';
  if (mx) chu('hoc-rut-noi', nx.loai === 'xong' ? `${mx.ten} đã học hết. Lên bờ rồi!` : vuaXong.them ? `Nước ở ${mx.ten} đã rút, giờ tới ${BAC[nx.bac].toLowerCase()}. Xong ${mx.xong}/${mx.phan} phần.` : `Học xong phần nào của ${mx.ten} chưa? Xong thì cho nước rút.`);
  chu('hoc-rut-nut', vuaXong?.them ? 'Xong thêm phần nữa' : 'Xong một phần');
  $('hoc-chon').hidden = !!luot || !!vuaXong; $('hoc-dang').hidden = !luot; $('hoc-xong').hidden = !vuaXong;
  chu('hoc-tong', so.lan ? `Hôm nay: ${so.lan} lần, tổng cộng ${so.phut} phút.` : 'Hôm nay chưa học lần nào. Không sao, vẫn còn hôm nay.');
  if (trang === 'hoc') document.title = luot ? `${dongHo(con)} · đang học` : TUA.hoc;
}
function batDau(p) {
  if (!nguyHiem($('hoc-ten').value)) ghi(K_TEN, gon($('hoc-ten').value, 20)); vuaXong = null;
  luot = { phut: p, het: Date.now() + p * 60_000, mon: mon.find((x) => x.id === Number($('hoc-mon').value))?.ten ?? '', id: Number($('hoc-mon').value) }; ghi(K_LUOT, JSON.stringify(luot)); giuSang(true); nhip();
}
$('hoc-chon').addEventListener('submit', (e) => { e.preventDefault(); batDau(phutChon()); $('hoc-bo').focus({ preventScroll: true }); });
$('hoc-phut').addEventListener('change', veHoc);
$('hoc-bo').addEventListener('click', () => { luot = null; ghi(K_LUOT, 'null'); giuSang(false); nhip(); bao('Dừng rồi. Mở sách ra cũng đã là một bước.'); });
$('hoc-rut-nut').addEventListener('click', () => { if (!vuaXong) return; xem = null; vuaXong.them = true; ghiPhan(vuaXong.id, 1); veHoc(); if ($('hoc-rut-nut').hidden) $('hoc-phieu').focus({ preventScroll: true }); });
$('hoc-them').addEventListener('click', () => batDau(5));
$('hoc-nghi').addEventListener('click', () => { vuaXong = null; nhip(); });
$('hoc-phieu').addEventListener('click', () => {
  const ten = gon($('hoc-ten').value, 20), v = vuaXong; if (!v) return;
  if (nguyHiem($('hoc-ten').value)) { moLoiDung(); return; }
  ghi(K_TEN, ten);
  const viec = so.lan > 1 ? `hôm nay đã học ${so.lan} lần, tổng cộng ${so.phut} phút` : `đã học thật ${v.phut} phút${v.mon ? ` ${v.mon}` : ''}`, dh = danhHieu(so.phut), khen = KHEN[(new Date().getDate() * 7 + so.lan - 1) % KHEN.length], t = `Bé ${ten || 'giấu tên'}`;
  moAnh(veNgoan({ ten: t, viec, khen, danhHieu: dh, ngay: ngayChu(new Date()) }), 'phieu-be-ngoan.png', 'Phiếu bé ngoan', `Phiếu bé ngoan. ${t} ${viec}. ${khen} ${dh}.`);
});

// ---------- Giấy phép chán ----------

const fPhep = $('f-phep'); let lan = 0;
$('o-han').append(...chon('han', HAN.map((p) => ({ id: p, nhan: `${p} phút` })))); $('phep-ten').value = gon(doc(K_TEN), 24);
let hanPhep = Number(doc(K_PHEP)) || 0;
async function raPhep() {
  const now = new Date(), r = capPhep({ ...Object.fromEntries(new FormData(fPhep)), lan }, now);
  if (r.loi) { chu('phep-loi', r.loi); const o = $(`o-${r.o}`).querySelector('input'); o.focus({ preventScroll: true }); o.closest('fieldset').scrollIntoView({ block: 'center' }); return false; }
  if (r.muc === 'dung') { $('kq-than').replaceChildren(h('p', { class: 'that-long' }, LOI_DUNG)); phep = { dung: true }; nhip(); return true; }
  if (phep && lan) r.het = phep.het; // viết lại câu chữ không được thêm giờ
  const a = [r, `Ngày ${ngayChu(now)}`, gioChu(new Date(r.het))];
  try { $('kq-than').replaceChildren(await oAnh(vePhep(...a), 'giay-phep-chan-hoc.png', `Giấy phép chán học cấp cho ${r.ten}. Lý do: ${r.ly} ${r.dieu} ${r.cuoi} Có giá trị tới ${a[2]}.`, { giay: vePhep(...a, 'giay'), dau: vePhep(...a, 'dau') })); }
  catch (e) { chu('phep-loi', e.message); return false; }
  phep = r; hanPhep = r.het; ghi(K_PHEP, String(hanPhep)); nhip(); return true;
}
fPhep.addEventListener('input', () => chu('phep-loi', ''));
fPhep.addEventListener('submit', async (e) => { e.preventDefault(); lan = 0; phep = null; if (!await raPhep()) return; if (!phep.dung) ghi(K_TEN, gon($('phep-ten').value, 24)); toi('#to-phep'); });
$('viet-lai').addEventListener('click', () => { lan++; raPhep(); });
$('phep-khac').addEventListener('click', () => { location.hash = '#giay-phep'; });
function vePhepCon() {
  const con = hanPhep - Date.now();
  if (hanPhep && con <= 0) {
    hanPhep = 0; ghi(K_PHEP, '0'); rung([80, 60, 80]);
    if (con > -3_600_000) bao('Giấy phép chán đã hết hạn.', { nhan: 'Học 5 phút', viec: () => { location.hash = '#hoc'; } });
  }
  const dung = !!phep?.dung; // đang hiện lời nhắn thật thì không đếm giờ chán
  $('phep-con').hidden = !hanPhep || dung; if (hanPhep) chu('phep-con', `Còn được chán ${dongHo(con)}`);
  $('viet-lai').hidden = !hanPhep || dung; // giấy hết hạn thì không viết lại được nữa
  chu('kq-tua', dung ? TUA_DUNG : hanPhep ? 'Được phép chán' : 'Giấy phép đã hết hạn');
}

// ---------- Cẩm nang ----------

$('rut-chon').append(...chon('rut', NUOC_RUT.map(([id, nhan]) => ({ id, nhan }))));
function veRut() { const r = NUOC_RUT.find(([k]) => k === dangChon($('rut-chon'))); $('rut-ds').replaceChildren(...r[3].map((x) => h('li', {}, x))); }
/** Mở đúng mục theo môn thi gần nhất. */
function chonRut() {
  const now = new Date(), con = mon.map((m) => mucNuoc(m, now)).filter((n) => n.loai !== 'qua').map((n) => n.con).sort((a, b) => a - b)[0] ?? (mon.length ? -1 : null);
  $('rut-chon').querySelector(`[value=${luocRut(con)}]`).checked = true; veRut();
}
$('rut-chon').addEventListener('change', veRut);
let nhom = doc(K_NHOM) === 'sv' ? 'sv' : 'hs', tuDien = tuDienCua(nhom), tu = new Date().getDate() % tuDien.length;
function veTu() { chu('tu-cau', `“${tuDien[tu][0]}”`); chu('tu-nghia', tuDien[tu][1]); const t = $('the-tu'); t.classList.remove('lat'); void t.offsetWidth; t.classList.add('lat'); }
$('tu-khac').addEventListener('click', () => { tu = (tu + 1 + Math.floor(Math.random() * (tuDien.length - 1))) % tuDien.length; veTu(); });

// ---------- Học sinh hay sinh viên: đổi môn bấm sẵn, lý do và từ điển ----------

const oNhom = [...document.querySelectorAll('.nhom')];
oNhom.forEach((o, i) => { o.setAttribute('role', 'group'); o.setAttribute('aria-label', 'Bạn là'); o.append(...chon(`nhom${i}`, [{ id: 'hs', nhan: 'Học sinh' }, { id: 'sv', nhan: 'Sinh viên' }])); o.addEventListener('change', () => { nhom = dangChon(o); ghi(K_NHOM, nhom); tuDien = tuDienCua(nhom); tu %= tuDien.length; veNhom(); veTu(); }); });
function veNhom() {
  for (const o of oNhom) o.querySelector(`[value=${nhom}]`).checked = true;
  $('goi-mon').replaceChildren(...goi('ten-mon', MON_GOI[nhom].map((x) => [x, x])));
  const cu = dangChon($('o-ly-do')); $('o-ly-do').replaceChildren(...chon('lyDo', lyDoCua(nhom))); const lai = cu && $('o-ly-do').querySelector(`[value=${cu}]`); if (lai) lai.checked = true;
  chu('tu-het', `Xem cả ${tuDien.length} câu`); $('tu-ds').replaceChildren(...tuDien.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, b))));
}

// ---------- Chạy ----------

$('xoa').addEventListener('click', () => {
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('chan_hoc_')) localStorage.removeItem(k); } catch { /* không có gì để xóa */ }
  mon = []; xem = null; luot = vuaXong = phep = null; hanPhep = 0; so = docSo(null, new Date()); $('hoc-ten').value = $('phep-ten').value = ''; giuSang(false); thoiSua(); veMon(); nhip(); bao('Đã xóa mọi thứ trang này lưu.');
});
addEventListener('storage', (e) => { if (e.key === K_MON || e.key === null) { mon = docMon(doc(K_MON)); veMon(); } if ([K_LUOT, K_SO, K_PHEP, null].includes(e.key)) { luot = docLuot(doc(K_LUOT), Date.now()); so = docSo(doc(K_SO), new Date()); hanPhep = Number(doc(K_PHEP)) || 0; nhip(); } });
let dongho;
/** Chỉ chạy đồng hồ khi có lượt học hoặc giấy phép còn hạn. */
function nhip() { clearInterval(dongho); veHoc(); vePhepCon(); if (ngayVe !== khoaNgay(new Date())) veMon(); if (luot || hanPhep) dongho = setInterval(() => { veHoc(); vePhepCon(); if (!luot && !hanPhep) clearInterval(dongho); }, 500); }
document.addEventListener('visibilitychange', () => { if (document.hidden) return; nhip(); if (luot) giuSang(true); });
$('ngay-thi').min = khoaNgay(new Date()); $('ngay-thi').max = khoaNgay(cong(new Date(), 366));
veNhom(); $('them-mon').open = !mon.length; chu('loi-nhan', LOI_NHAN);
doiTrang({ dau: true }); veMon(); chonRut(); veTu(); nhip();
