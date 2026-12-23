import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { xuongDong } from '../web/js/anh.js';
import { HINH, MAT_NUOC, canh } from '../web/js/hinh.js';
import { BAC, TOI_DA } from '../web/js/mon.js';
import { LOI_NHAN, NOI, KHEN, MON_GOI, NUOC_RUT, TU_DIEN, tuDienCua, danhHieu, luocRut, noi } from '../web/js/chu.js';
import { HAN, LY_DO, lyDoCua, capPhep, gioChu } from '../web/js/phep.js';

const doc = (f) => readFileSync(new URL(`../web/${f}`, import.meta.url), 'utf8');
const html = doc('index.html'), app = doc('js/app.js');

test('mọi phần tử app.js cần đều có trong trang, không trùng id', () => {
  const id = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(id).size, id.length);
  for (const [, x] of app.matchAll(/\$\('([^']+)'\)/g)) assert.ok(id.includes(x), x);
});

test('file trang dùng tới đều có, và trang không tải gì từ nơi khác', () => {
  for (const [, x] of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) assert.ok(existsSync(new URL(`../web/${x}`, import.meta.url)), x);
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /<(?:script|img|iframe)[^>]+src="https?:/);
  assert.doesNotMatch(app, /innerHTML|insertAdjacentHTML|fetch\(/);
});

test('ảnh xem trước đúng cỡ đã khai trong thẻ og', () => {
  const b = readFileSync(new URL('../web/mau.png', import.meta.url));
  const khai = (k) => Number(html.match(new RegExp(`og:image:${k}" content="(\\d+)"`))[1]);
  assert.deepEqual([b.readUInt32BE(16), b.readUInt32BE(20)], [khai('width'), khai('height')]);
});

test('xuống dòng không tràn bề rộng, không mất chữ, quá dài thì có dấu ba chấm', () => {
  const ctx = { measureText: (s) => ({ width: [...s].length * 10 }) };
  for (const s of ['một hai ba bốn năm sáu', 'W'.repeat(40), `ngắn ${'🏓'.repeat(25)} hết`, '']) {
    const ds = xuongDong(ctx, s, 100);
    assert.ok(ds.every((d) => [...d].length <= 10), s);
    assert.equal(ds.join('').replaceAll(' ', ''), s.replaceAll(' ', ''));
  }
  const cat = xuongDong(ctx, 'W'.repeat(40), 100, 2);
  assert.equal(cat.length, 2);
  assert.ok(cat[1].endsWith('…') && [...cat[1]].length <= 10);
});

test('mỗi mực nước đều có tên, câu chữ và cảnh vẽ; mọi hình dùng tới đều có', () => {
  for (const x of [BAC, NOI, MAT_NUOC]) assert.equal(x.length, 6);
  for (let b = 0; b < 6; b++) { for (let n = 1; n <= 31; n++) assert.ok(noi('on', b, n)); for (const [, d] of canh(b)) assert.doesNotMatch(d, /undefined|NaN/); }
  for (const l of ['trong', 'qua', 'thi', 'xong']) assert.ok(noi(l, 0, 1), l);
  for (const l of LY_DO) assert.ok(HINH[l.hinh], l.hinh);
  for (const [, x] of app.matchAll(/svg\('([^']+)'\)/g)) assert.ok(HINH[x], x);
});

test('nước tới mũi thì luôn có ống thở và phao', () => {
  assert.ok(canh(5).length > canh(4).length); assert.match(NOI[5].join(' '), /ống thở/); assert.match(app, /loi-nhan'\)\.hidden = t\.bac !== 5/);
});

test('giấy phép: đủ câu với mọi tên, giờ hết hạn đúng, thiếu ô thì báo', () => {
  const now = new Date(2026, 11, 31, 23, 50);
  for (const l of LY_DO) { assert.equal(new Set(l.viet).size, 3); for (let i = 0; i < 200; i++) { const p = capPhep({ lyDo: l.id, han: 15, ten: `Tên ${i} ợ`, lan: i % 9 }, now); assert.ok(p.ly && p.dieu && p.cuoi); } }
  assert.equal(new Set([0, 1, 2].map((lan) => capPhep({ lyDo: 'meo', han: 10, lan }, now).ly)).size, 3);
  assert.equal(gioChu(new Date(capPhep({ lyDo: 'meo', han: 30 }, now).het)), '0:20');
  assert.equal(capPhep({ han: 10 }, now).o, 'ly-do'); assert.equal(capPhep({ lyDo: 'meo', han: 11 }, now).o, 'han'); assert.equal(HAN.length, 3);
});

test('cẩm nang mở đúng mục theo số ngày còn lại; từ điển không trùng câu', () => {
  assert.deepEqual([null, 9, 4, 3, 2, 1, 0, -1].map(luocRut), ['tuan', 'tuan', 'tuan', 'ba', 'ba', 'dem', 'sang', 'xong']);
  for (const k of ['tuan', 'ba', 'dem', 'sang', 'xong']) assert.ok(NUOC_RUT.some((x) => x[0] === k));
  assert.equal(new Set(TU_DIEN.map((x) => x[0])).size, TU_DIEN.length);
  assert.equal(new Set(KHEN).size, 20); for (const n of NOI.slice(1)) assert.equal(new Set(n).size, 8);
  assert.ok([5, 15, 25, 60, 120].every((p, i, a) => i === 0 || danhHieu(p) !== danhHieu(a[i - 1])));
});

test('học sinh và sinh viên đều đủ lý do, từ điển và môn bấm sẵn; không lẫn câu của nhau', () => {
  assert.equal(LY_DO.length, 20); assert.equal(TU_DIEN.length, 60); assert.equal(new Set(LY_DO.map((l) => l.id)).size, 20);
  for (const [n, kia] of [['hs', 'sv'], ['sv', 'hs']]) {
    assert.equal(lyDoCua(n).length, 16); assert.ok(tuDienCua(n).length >= 38); assert.ok(!lyDoCua(n).some((l) => l.nhom === kia) && !tuDienCua(n).some((x) => x[2] === kia));
    for (const m of MON_GOI[n]) assert.ok([...m].length <= TOI_DA.ten);
  }
});

test('đường dây hỗ trợ trong trang và trong lời nhắn giống nhau', () => {
  for (const s of ['111, tổng đài bảo vệ trẻ em', '096 306 1414 (13:00–20:30, thứ Tư đến Chủ nhật)']) { assert.ok(html.includes(s), s); assert.ok(LOI_NHAN.includes(s), s); }
  assert.ok(html.includes('113 hoặc 115'));
});

test('giấy phép ghi rõ là không thay đơn xin nghỉ học', () => { assert.match(doc('js/anh.js'), /không thay đơn xin nghỉ học/); });

test('gửi lại khi đang ở sẵn màn hình kết quả (tải lại trang, bấm Back) vẫn ra kết quả', () => {
  assert.ok(app.includes("toi('#to-phep')")); assert.ok(!app.includes("location.hash = '#to-phep'"));
});
