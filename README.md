# Chán Học

**Chán học, nhưng tuần sau vẫn thi.**

- **Nước tới đâu rồi:** nhập môn thi, ngày thi và số phần phải học. Nước dâng từ mắt cá tới mũi, học xong phần nào thì nước rút phần đó, bấm ngay sau mỗi lượt học cũng được. Trang tự chia bài theo ngày và chừa một ngày để ôn.
- **Học đúng 5 phút:** hết giờ thì được nghỉ thật, kèm Phiếu bé ngoan để khoe.
- **Giấy phép chán học:** 20 lý do cho học sinh và sinh viên, mỗi giấy chỉ có hạn vài chục phút.
- **Cẩm nang:** mẹo theo số ngày còn lại, và từ điển 60 câu nghe một đằng, hiểu một nẻo.

Dùng tại **https://viberace.github.io/ChanHoc/**. Không cài đặt, không tài khoản. Tên và môn học chỉ nằm trong trình duyệt của bạn.

Tập #05 của [VibeRace](https://viberace.github.io/).

## Chạy trên máy

```bash
npm run dev
```

Rồi mở http://localhost:8797. Cần Node 22 trở lên để chạy kiểm thử, không cần cài gói nào:

```bash
npm test
```

## Cấu trúc

| File | Việc |
|---|---|
| `web/js/mon.js` | Môn thi, mực nước, chia lịch, lượt học |
| `web/js/chu.js` | Câu chữ theo mực nước, lời khen, cẩm nang, từ điển |
| `web/js/phep.js` | Lý do và nội dung giấy phép chán |
| `web/js/hinh.js` | Hình vẽ và cảnh nước, dùng chung cho SVG và Canvas |
| `web/js/hieu-ung.js` | Pháo giấy, rung máy; tôn trọng “Giảm chuyển động” |
| `web/js/anh.js` | Vẽ ảnh bằng Canvas |
| `web/js/an-toan.js` | Nhận ra câu nói về tự hại trong ô tự viết để thôi đùa và đưa lời nhắn; cùng danh sách từ với Chán Đú, Chán Tết, Chán Việc, Chán Học, Chán Nản |
| `web/js/app.js` | Giao diện |
| `test/anh-thu.html` | Vẽ thử ảnh, `web/mau.png` và biểu tượng (mở từ thư mục gốc) |

## Góp câu chữ

Người dùng có thể là trẻ em, nên:

1. Trêu chuyện lười học, không chê người học kém, không chê thầy cô.
2. Không xúi trốn học, không làm giấy tờ để qua mặt thầy cô hay ba mẹ.
3. Không xếp hạng, không đếm chuỗi ngày, không trách khi bỏ lỡ.
4. Không đùa về áp lực tới mức tự làm hại mình. Nước tới mũi thì luôn có ống thở và phao.

## Cần xem lại định kỳ

Số hỗ trợ trong `web/index.html`, `web/js/chu.js` và `web/js/an-toan.js`: 111, Ngày Mai, 113 và 115. Các số 113 và 115 dự kiến hợp nhất trong năm 2027.

Giấy phép [MIT](LICENSE).
