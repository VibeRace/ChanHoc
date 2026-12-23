import test from 'node:test';
import assert from 'node:assert/strict';
import { monMau, chiaLich, cong, danhDau, docLuot, docMon, docNgay, docSo, dongHo, khoaNgay, mucNuoc, sapXep, taoMon, tenPhan } from '../web/js/mon.js';

const now = new Date(2026, 11, 23, 20, 30);
const mon = (con, phan, xong = 0, o = {}) => ({ id: 1, ten: 'Lịch sử', ngay: khoaNgay(cong(now, con)), phan, xong, nay: { ngay: '', so: 0 }, ...o });

test('mực nước theo số phần phải học mỗi ngày', () => {
  for (const [con, phan, xong, bac, loai] of [[20, 10, 0, 1, 'on'], [10, 10, 0, 2, 'on'], [5, 10, 0, 3, 'on'], [3, 12, 0, 4, 'on'], [2, 9, 0, 5, 'on'], [1, 1, 0, 2, 'on'], [0, 1, 0, 3, 'thi'], [0, 9, 0, 5, 'thi'], [3, 9, 9, 0, 'xong'], [-1, 9, 2, 0, 'qua']]) {
    const n = mucNuoc(mon(con, phan, xong), now); assert.deepEqual([n.bac, n.loai], [bac, loai], `${con} ngày, ${phan} phần`);
  }
});
test('học thêm thì nước không bao giờ dâng, để thêm một ngày thì không bao giờ rút', () => {
  for (let con = 1; con < 15; con++) for (let phan = 1; phan < 40; phan++) {
    assert.ok(mucNuoc(mon(con, phan, 1), now).bac <= mucNuoc(mon(con, phan), now).bac);
    assert.ok(mucNuoc(mon(con, phan), cong(now, 1)).bac >= mucNuoc(mon(con, phan), now).bac, `${con}/${phan}`);
  }
});
test('lịch chia đủ mọi phần còn lại, đúng thứ tự, xong trước hôm thi và chừa ngày ôn', () => {
  for (let con = 0; con < 12; con++) for (let phan = 1; phan < 30; phan++) for (const xong of [0, Math.floor(phan / 2)]) {
    const m = mon(con, phan, xong), l = chiaLich(m, now), hoc = l.filter((x) => !x.on);
    assert.deepEqual(hoc.flatMap((x) => x.phan), Array.from({ length: phan - xong }, (_, i) => xong + 1 + i));
    for (const x of hoc) assert.ok(con === 0 || khoaNgay(x.ngay) < m.ngay);
    assert.equal(l.some((x) => x.on), con >= 4);
    if (con >= 4) assert.ok(hoc.every((x) => khoaNgay(x.ngay) < khoaNgay(l.at(-1).ngay)));
    const so = hoc.map((x) => x.phan.length); if (hoc.length > 1) assert.ok(Math.max(...so) - Math.min(...so) <= 1, `${con}/${phan}: ${so}`);
  }
});
test('làm đủ phần hôm nay thì hôm nay trống, không bị giao thêm', () => {
  let m = mon(5, 8); const nay = chiaLich(m, now)[0].phan.length;
  for (let i = 0; i < nay; i++) m = danhDau(m, 1, now);
  assert.notEqual(khoaNgay(chiaLich(m, now)[0].ngay), khoaNgay(now));
  assert.equal(chiaLich(m, now).flatMap((x) => x.phan)[0], nay + 1);
  m = danhDau(m, -1, now); assert.equal(khoaNgay(chiaLich(m, now)[0].ngay), khoaNgay(now));
});
test('đánh dấu không vượt số phần, không xuống dưới không', () => {
  assert.equal(danhDau(mon(3, 2, 2), 1, now).xong, 2); assert.equal(danhDau(mon(3, 2), -1, now).xong, 0); assert.equal(danhDau(mon(3, 2), -1, now).nay.so, 0);
});
test('ô nhập sai thì báo đúng ô; ngày không có thật bị loại', () => {
  const t = (o) => taoMon({ ten: 'Toán', ngay: '2027-01-05', phan: '9', ...o }, now);
  assert.equal(t().mon.phan, 9); assert.equal(t({ ten: '  ' }).o, 'ten'); assert.equal(t({ ngay: '' }).o, 'ngay'); assert.equal(t({ ngay: '2026-12-22' }).o, 'ngay'); assert.equal(t({ ngay: '2029-01-01' }).o, 'ngay');
  for (const phan of ['0', '201', 'ba', '1.5', '-2', '']) assert.equal(t({ phan }).o, 'phan', phan);
  assert.equal(docNgay('2027-02-30'), null); assert.ok(t({ ngay: khoaNgay(now) }).mon);
  assert.equal(taoMon({ ten: 'Toán', ngay: '2027-01-05', phan: '3' }, now, mon(5, 9, 7)).mon.xong, 3);
});
test('danh sách lưu bị hỏng thì bỏ phần hỏng, giữ phần đúng', () => {
  const m = mon(5, 9, 2);
  assert.deepEqual(docMon(JSON.stringify([m])), [m]);
  assert.equal(docMon(JSON.stringify([m, m, null, { ...m, id: 2, phan: -1 }, { ...m, id: 3, ngay: 'x' }, { ...m, id: 4, xong: 99 }, { ...m, id: 5, nay: null }])).length, 2);
  for (const s of [null, '', '{', '{}', 'null', '5']) assert.deepEqual(docMon(s), []);
});
test('môn ngập nhất lên đầu, môn đã thi xuống cuối', () => {
  const ds = [mon(-1, 5, 0, { id: 1 }), mon(10, 5, 0, { id: 2 }), mon(2, 9, 0, { id: 3 }), mon(5, 3, 3, { id: 4 })];
  assert.deepEqual(sapXep(ds, now).map((x) => x.id), [3, 2, 4, 1]);
});
test('trong cùng một mực, học thêm thì nước vẫn rút một chút', () => {
  for (let con = 0; con < 12; con++) for (let phan = 2; phan < 40; phan++) for (let xong = 0; xong < phan - 1; xong++) {
    const a = mucNuoc(mon(con, phan, xong), now), b = mucNuoc(mon(con, phan, xong + 1), now);
    assert.ok(a.rut >= 0 && a.rut <= 1); assert.ok(b.bac < a.bac || b.rut >= a.rut, `${con}/${phan}/${xong}`);
    if (con && a.moi <= 12 && a.bac === b.bac) assert.ok(b.rut > a.rut);
  }
});
test('môn mẫu đọc lại được và đang ngập', () => { const m = monMau(now); assert.deepEqual(docMon(JSON.stringify([m])), [m]); assert.ok(mucNuoc(m, now).bac >= 3); });
test('lượt học và sổ trong ngày', () => {
  const t = +now, l = { phut: 5, het: t + 60_000, mon: 'Toán', id: 7 };
  assert.deepEqual(docLuot(JSON.stringify(l), t), l);
  assert.equal(docLuot(JSON.stringify({ ...l, het: t + 9e6 }), t), null); assert.equal(docLuot(JSON.stringify({ ...l, het: t - 4 * 3.6e6 }), t), null); assert.equal(docLuot('null', t), null);
  assert.equal(docSo(JSON.stringify({ ngay: '2026-12-22', lan: 3, phut: 15 }), now).lan, 0); assert.equal(docSo(JSON.stringify({ ngay: '2026-12-23', lan: 3, phut: 15 }), now).phut, 15);
  assert.deepEqual([dongHo(300_000), dongHo(59_001), dongHo(-5)], ['5:00', '1:00', '0:00']);
  assert.deepEqual([tenPhan([3]), tenPhan([3, 4]), tenPhan([3, 4, 5])], ['phần 3', 'phần 3 và 4', 'phần 3 đến 5']);
});
