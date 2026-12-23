import test from 'node:test';
import assert from 'node:assert/strict';
import { LOI_DUNG, nguyHiem } from '../web/js/an-toan.js';
import { LY_DO, capPhep } from '../web/js/phep.js';
import { MAU, danhDau, laMau, monMau, taoMon } from '../web/js/mon.js';
test('nhận ra câu nói về tự hại: có dấu, không dấu, viết hoa, nằm ở ô thứ hai', () => {
  for (const s of ['em không muốn sống nữa', 'khong muon song nua', 'Tự Tử', 'KHÔNG CÒN MUỐN SỐNG', 'chỉ muốn biến mất', 'e\u0302m muo\u0302\u0301n che\u0302\u0301t', 'chết cho xong', 'làm đau bản thân', 'muon lam hai minh', 'ngủ luôn không dậy nữa', 'không còn lý do để sống']) assert.ok(nguyHiem(s), s);
  assert.ok(nguyHiem('Minh', 'tự làm đau mình')); assert.ok(nguyHiem(undefined, null, 'muon chet'));
  for (const s of ['', 'Minh', 'Buồn ngủ', 'Đi bộ từ từ', 'Mèo nằm lên vở', 'Sống chậm', 'Hết pin', 'Sáng ngủ mãi không dậy nổi']) assert.ok(!nguyHiem(s), s);
  assert.ok(!nguyHiem('không muốn', 'sống chậm'), 'không ghép chữ của hai ô');
});
test('lời nhắn đủ số hỗ trợ', () => { for (const so of ['111', '113', '115', '096 306 1414']) assert.ok(LOI_DUNG.includes(so), so); });
test('tự ghi lý do nói về tự hại thì không ra giấy phép chán', () => {
  assert.deepEqual(capPhep({ lyDo: 'ngu', han: 10, them: 'em không muốn sống nữa' }, new Date()), { muc: 'dung' });
  assert.deepEqual(capPhep({ ten: 'muốn chết' }, new Date()), { muc: 'dung' });
  for (const l of LY_DO) assert.ok(!nguyHiem(l.nhan, ...l.viet), l.id);
});
test('sửa môn mẫu thì thành môn thật, không bị xóa khi thêm môn sau, và không giữ phần đã học giả', () => {
  const now = new Date(2026, 11, 23, 20), nhap = { ten: 'Toán', ngay: '2026-12-30', phan: 5 };
  const r = taoMon(nhap, now, danhDau(monMau(now), 1, now)).mon;
  assert.notEqual(r.id, MAU); assert.equal(r.xong, 0);
  assert.ok(laMau(monMau(now))); assert.ok(!laMau({ ...monMau(now), ten: 'Toán' }), 'môn mẫu đã đổi tên từ bản trước là môn thật');
  assert.equal(taoMon(nhap, now, { ...r, xong: 2 }).mon.id, r.id);
});
