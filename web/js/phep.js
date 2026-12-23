/** Giấy phép chán học: có hạn theo phút, hết hạn thì thôi chán. Không có DOM. */
import { nguyHiem } from './an-toan.js';
import { gon } from './mon.js';

export const HAN = [10, 15, 30];
export const LY_DO = [
  { id: 'dt', nhan: 'Điện thoại rủ', hinh: 'luot', viet: ['Em chỉ định xem giờ, và bây giờ là bốn mươi phút sau.', 'Điện thoại đặt úp xuống nhưng vẫn nghe nó gọi tên em.', 'Em đang xem video dạy cách bỏ xem video.'] },
  { id: 'ngu', nhan: 'Buồn ngủ', hinh: 'trang', viet: ['Cứ mở sách ra là mắt tự đóng lại, rất đúng quy trình.', 'Em không buồn ngủ, cho tới khi đọc dòng đầu tiên.', 'Cuốn sách này dày vừa đúng một cái gối.'] },
  { id: 'don', nhan: 'Phải dọn bàn đã', hinh: 'choi', viet: ['Bàn phải sạch thì đầu mới sáng. Em đang lau tới nóc tủ.', 'Em dọn bàn, xếp bút theo màu, và giờ thì mệt rồi.', 'Tới mùa thi em mới biết nhà mình có nhiều bụi như vậy.'] },
  { id: 'chan', nhan: 'Đợi giờ chẵn', hinh: 'dongho', viet: ['Bây giờ là 8 giờ 03. Em đợi 9 giờ học cho đẹp.', 'Em lỡ mất 7 giờ 30, nên phải đợi tới 8 giờ.', 'Giờ lẻ học không vào, em đã thử một lần năm ngoái.'] },
  { id: 'doi', nhan: 'Đói bụng', hinh: 'mi', viet: ['Não cần năng lượng. Em đang nấu năng lượng, loại hai gói.', 'Em ăn cho có sức học, rồi no quá không học được.', 'Tủ lạnh vừa được em mở lần thứ sáu, vẫn y như cũ.'] },
  { id: 'meo', nhan: 'Mèo nằm lên vở', hinh: 'meo', viet: ['Mèo đang ngủ trên vở. Em không nỡ, và em cũng không muốn.', 'Con mèo đã chọn đúng trang cần học để nằm.', 'Em đợi mèo dậy. Mèo ngủ mười sáu tiếng một ngày.'] },
  { id: 'mua', nhan: 'Trời mưa', hinh: 'mua', viet: ['Trời này sinh ra để đắp chăn, không phải để làm bài tập.', 'Mưa thì buồn, nắng thì nóng, còn trời mát thì phí.', 'Tiếng mưa hay hơn tiếng lật sách.'] },
  { id: 'but', nhan: 'Không thấy bút', hinh: 'but', viet: ['Đầu năm em có mười cây bút. Giờ em có mười cái nắp.', 'Bút hết mực đúng lúc em có động lực. Cả hai cùng hết.', 'Em đi mượn bút, rồi ngồi nói chuyện tới giờ.'] },
  { id: 'nhac', nhan: 'Chọn nhạc để học', hinh: 'nhac', viet: ['Em tìm nhạc tập trung được một tiếng, rất tập trung.', 'Danh sách nhạc đã xong. Bài tập thì chưa.', 'Bài này hay quá, em phải nghe hết mới học được.'] },
  { id: 'tap', nhan: 'Nốt một tập phim', hinh: 'tv', viet: ['Em chỉ xem nốt một tập, và mỗi tập đều là tập nốt.', 'Nhân vật chính đang gặp nguy. Em không thể bỏ đi lúc này.', 'Phim còn hai tập là hết phần một, trên tổng số bảy phần.'] },
  { id: 'kho', nhan: 'Đọc không hiểu', hinh: 'sach', viet: ['Em đọc đoạn này năm lần. Đoạn này cũng không hiểu em.', 'Sách ghi "dễ thấy rằng". Em không thấy.', 'Em hiểu từng chữ, chỉ là chưa hiểu khi chúng đứng cạnh nhau.'] },
  { id: 'mai', nhan: 'Mai học cho sung', hinh: 'lich', viet: ['Ngày mai em sẽ là một người khác. Hôm nay thì vẫn là em.', 'Kế hoạch đã xong, tô màu rất đẹp, bắt đầu từ ngày mai.', 'Phải đợi đầu tuần mới bắt đầu được, kẻo lẻ mất một tuần.'] },
  { id: 'bong', nhom: 'hs', nhan: 'Bạn rủ đá bóng', hinh: 'bong', viet: ['Đội thiếu một người. Em không thể để đồng đội thua vì môn Toán.', 'Em đá một hiệp thôi. Hiệp đó kéo dài tới tối.', 'Thể dục cũng là một môn, và em đang học môn đó rất chăm.'] },
  { id: 'them', nhom: 'hs', nhan: 'Mới học thêm về', hinh: 'xe', viet: ['Em học ở trường, học thêm, giờ em xin được học bớt.', 'Đầu em đầy rồi, đổ thêm vào là tràn ra ngoài.', 'Hôm nay em đã học tám tiếng, trong đó có một tiếng nghe giảng.'] },
  { id: 'quen', nhom: 'hs', nhan: 'Quên vở ở lớp', hinh: 'cap', viet: ['Vở của em đang ở lớp. Nó chăm học hơn em.', 'Em mang về đủ mọi thứ, trừ cuốn cần dùng.', 'Cặp nặng năm ký, và không có cuốn nào đúng môn.'] },
  { id: 'goi', nhom: 'hs', nhan: 'Hôm qua gọi rồi', hinh: 'bang', viet: ['Hôm qua em vừa lên bảng. Theo xác suất, mai em an toàn.', 'Em có điểm miệng rồi, nên miệng em xin nghỉ.', 'Cô vừa gọi em tuần này. Em đang tính khi nào tới lượt nữa.'] },
  { id: 'han', nhom: 'sv', nhan: 'Chưa tới hạn', hinh: 'han', viet: ['Hạn nộp là 23 giờ 59. Bây giờ mới 21 giờ, còn sớm.', 'Em làm tốt nhất dưới áp lực, nên em đang đợi áp lực.', 'Hệ thống còn mở là còn hy vọng.'] },
  { id: 'nhom', nhom: 'sv', nhan: 'Đợi nhóm trả lời', hinh: 'hop', viet: ['Em nhắn vào nhóm rồi. Đã xem: bốn. Trả lời: không.', 'Cả nhóm đang chờ nhau, rất đoàn kết.', 'Nhóm em họp xong, thống nhất là tuần sau họp tiếp.'] },
  { id: 'quan', nhom: 'sv', nhan: 'Ra quán để học', hinh: 'caphe', viet: ['Em ra quán học cho tập trung. Em đã tập trung chọn bàn.', 'Ly nước này năm mươi nghìn, nên em ngồi cho đáng.', 'Quán đông, máy sắp hết pin, và ổ điện đã có chủ.'] },
  { id: 'slide', nhom: 'sv', nhan: 'Đợi có slide', hinh: 'may', viet: ['Thầy chưa gửi slide. Em tôn trọng tiến độ của thầy.', 'Slide có một trăm hai mươi trang. Em vừa tải xong, vậy là đủ mệt.', 'Em lưu tài liệu vào máy rồi. Cảm giác như đã học.'] },
];
/** Lý do dùng chung và lý do riêng của nhóm 'hs' (học sinh) hoặc 'sv' (sinh viên). */
export const lyDoCua = (nhom) => LY_DO.filter((l) => !l.nhom || l.nhom === nhom);
const DIEU = ['Người có tên trên được chán công khai, không cần giả vờ đang học.', 'Trong thời hạn này, mọi cảm giác tội lỗi tạm thời không có giá trị.', 'Được phép nằm. Được phép không làm gì. Không được phép tự mắng mình.'];
const HET = ['Hết hạn, giấy tự hủy. Khi đó học đúng năm phút rồi tính tiếp.', 'Không gia hạn quá hai lần. Phòng cấp phép cũng cần đi học.', 'Hết hạn mà vẫn chán thì học năm phút trong lúc chán.'];
const bam = (s) => { let n = 7; for (const k of s) n = (n * 31 + k.codePointAt(0)) >>> 0; return n; };
export const gioChu = (d) => `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;

/** Trả { muc: 'dung' } nếu trong ô tự viết có câu nói về tự hại. */
export function capPhep({ lyDo, han, ten, them, lan = 0 }, now) {
  if (nguyHiem(ten, them)) return { muc: 'dung' };
  const l = LY_DO.find((x) => x.id === lyDo), p = Number(han);
  if (!l) return { loi: 'Chọn một lý do. Lý do dở cũng được.', o: 'ly-do' };
  if (!HAN.includes(p)) return { loi: 'Chọn muốn chán trong bao lâu.', o: 'han' };
  const t = gon(ten, 24), k = bam(t + lyDo) + lan;
  return { ten: t || 'Một người đang chán học', hinh: l.hinh, ly: gon(them, 90) || l.viet[k % 3], dieu: DIEU[Math.floor(k / 3) % 3], cuoi: HET[Math.floor(k / 2) % 3], phut: p, het: +now + p * 60_000, dau: ['ĐƯỢC CHÁN', `${p} PHÚT`] };
}
