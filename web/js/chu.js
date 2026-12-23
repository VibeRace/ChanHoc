/** Câu chữ. Trêu chuyện lười học, không chê người học kém, không chê thầy cô. */

/** Câu theo mực nước, chọn theo ngày. */
export const NOI = [
  ['Khô ráo. Bạn đang ở phe rất ít người.', 'Trên bờ rồi. Ngồi xem người khác bơi thôi.', 'Hết bài. Cảm giác này lạ nhưng quen dần được.'],
  ['Nước mới tới mắt cá. Xắn quần lên là đi được.', 'Mát chân thôi. Học một phần là nước rút liền.', 'Còn sớm. Đây là lúc học nhẹ nhất, mà cũng dễ quên nhất.', 'Nước nông, trời đẹp. Học một chút rồi đi chơi vẫn kịp.', 'Mức này gọi là lội cho vui.', 'Bạn đang đi trước nước một bước. Giữ nhịp này là đẹp.', 'Chưa ướt quần. Bạn của tuần sau sẽ cảm ơn bạn của hôm nay.', 'Mới ướt dép. Học dép không cũng được.'],
  ['Tới đầu gối. Vẫn đi được, chỉ là hơi chậm.', 'Mỗi ngày một chút là kịp, tính ra là vậy.', 'Đầu gối ướt rồi. Bắt đầu từ phần dễ nhất đi.', 'Nước vừa đủ để biết là có nước.', 'Chưa cần hoảng. Cần mở sách.', 'Mức này học đều là lên bờ, không cần thức khuya.', 'Đứng yên thì nước dâng, bước một bước thì nước rút.', 'Ngang đầu gối, ngang với ý chí của hôm nay.'],
  ['Tới bụng. Bắt đầu thấy lạnh lạnh rồi đấy.', 'Nước này là loại nước không đợi tới mai.', 'Tới bụng, mà bụng thì đang đói. Ăn xong học năm phút nhé.', 'Bụng dưới nước, đầu vẫn trên mây. Kéo đầu xuống một chút.', 'Mức này chưa gấp, nhưng đã hết thong thả.', 'Học hôm nay thì tối mai còn được xem phim.', 'Dọn bàn để sau. Bàn bừa vẫn học được.', 'Chọn một phần, đặt giờ năm phút, rồi hãy than tiếp.'],
  ['Tới cổ. Kiễng chân lên, và học phần hay thi trước.', 'Không cần học hết. Cần học đúng phần.', 'Tới cổ rồi. Tắt thông báo đi, nước không tự rút đâu.', 'Bây giờ mà tô màu kế hoạch thì hơi muộn. Vào việc luôn.', 'Vẫn thở được, vẫn kịp nhiều thứ. Làm một phần trước đã.', 'Hỏi một bạn học chắc: phần nào hay ra nhất?', 'Học phần đang dở, đừng mở thêm phần mới cho có.', 'Tới cổ thì bớt cúi xuống nhìn điện thoại.'],
  ['Tới mũi. May là có ống thở. Chọn vài phần quan trọng nhất thôi.', 'Ngập thật rồi, nhưng vẫn nổi. Bỏ bớt phần khó, giữ phần chắc điểm.', 'Không kịp hết đâu, và như vậy cũng không sao. Học phần dễ lấy điểm trước.', 'Có phao vịt đây rồi. Thở đều, rồi mở đúng một phần.', 'Đừng thức trắng. Ngủ rồi học còn vào hơn.', 'Mức này không cần cố gấp đôi, chỉ cần chọn cho khéo.', 'Con vịt vẫn bình tĩnh. Mình học theo con vịt.', 'Được phần nào hay phần đó. Phần nào cũng tính.'],
];
export const NOI_RIENG = {
  trong: 'Chưa có môn nào. Biển lặng, hoặc là bạn chưa dám nhìn.',
  qua: 'Thi xong rồi. Nước rút, chuyện cũ bỏ qua.',
  thi: 'Hôm nay thi. Đọc lại phần đã học, đừng mở phần mới.',
  xong: 'Học hết rồi. Hôm thi chỉ cần mang theo bút.',
};
export const noi = (loai, bac, ngay) => (loai === 'on' ? NOI[bac][ngay % NOI[bac].length] : NOI_RIENG[loai]);

/** Lời khen trên phiếu bé ngoan, chọn theo số lần học trong ngày. */
export const KHEN = ['Đã mở sách ra thật, không chỉ để chụp hình.', 'Có dấu hiệu tiến bộ. Có dấu hiệu buồn ngủ.', 'Ngồi yên được lâu hơn một bài hát.', 'Đã chiến thắng điện thoại, tạm thời.', 'Biết dừng đúng lúc và biết khoe đúng chỗ.',
  'Đọc tới dòng thứ ba mà không hỏi giờ.', 'Có ghi chép, và đọc lại được chữ của mình.', 'Chỉ mở tủ lạnh một lần.', 'Không xếp lại bút theo màu trong lúc học.', 'Đã nhớ một điều hôm qua chưa biết.',
  'Bắt đầu lúc giờ lẻ, rất dũng cảm.', 'Ghế đã ấm. Đầu cũng ấm.', 'Đã học dù trời rất hợp để ngủ.', 'Lật đúng trang cần học ngay lần thứ hai.', 'Không nói câu “để mai” trong lúc học.',
  'Đã ngồi xuống. Đó là bước khó nhất.', 'Mèo có ngăn cản, nhưng không thành công.', 'Gạch chân có chọn lọc, không tô vàng cả trang.', 'Đã than đủ và học đủ.', 'Giữ được lời hứa với chính mình, loại lời hứa ngắn.'];
export const danhHieu = (phut) => (phut >= 120 ? 'Bé cực kỳ ngoan, đi ngủ đi' : phut >= 60 ? 'Bé ngoan cấp trường' : phut >= 25 ? 'Bé ngoan cấp lớp' : phut >= 15 ? 'Bé ngoan có cố gắng' : 'Bé ngoan năm phút');

/** Cẩm nang nước rút: [khóa, tên, từ mấy ngày trở xuống, các mẹo]. */
export const NUOC_RUT = [
  ['tuan', 'Còn một tuần', 7, ['Gấp sách lại và tự nhớ ra giấy. Chỗ nào trống là chỗ cần học.', 'Học rải ra nhiều ngày, mỗi ngày một ít, nhớ lâu hơn dồn một buổi.', 'Làm một đề cũ ngay bây giờ, kể cả khi chưa học xong. Đề chỉ cho bạn biết phải học gì.', 'Trộn các dạng bài với nhau, đừng làm hai mươi câu giống nhau.']],
  ['ba', 'Còn ba ngày', 3, ['Viết ra ba phần chắc chắn có thi. Học ba phần đó trước.', 'Giảng lại cho một người khác, hoặc cho con mèo. Vấp ở đâu, học lại ở đó.', 'Bỏ hẳn một phần quá khó cũng là một chiến thuật.', 'Học 25 phút, nghỉ 5 phút. Lúc nghỉ thì đứng dậy, đừng mở điện thoại.']],
  ['dem', 'Đêm trước', 1, ['Ngủ đủ giấc. Thức trắng làm bạn quên cả phần đã thuộc.', 'Soạn sẵn bút, thước, máy tính và giấy tờ. Đặt cạnh cửa.', 'Xem lại giờ thi và phòng thi hai lần.', 'Chỉ đọc lại phần đã học. Phần mới lúc này chỉ để lo thêm.']],
  ['sang', 'Sáng hôm thi', 0, ['Ăn sáng món quen bụng. Hôm nay không phải ngày thử món mới.', 'Đi sớm hơn thường lệ mười lăm phút.', 'Đọc hết đề một lượt, làm câu chắc điểm trước.', 'Đầu trống rỗng thì đặt bút xuống, thở chậm vài nhịp rồi làm câu khác.']],
  ['xong', 'Thi xong', -1, ['Đừng dò đáp án ở cổng trường. Ăn cái gì đó đã.', 'Bài đã nộp thì không sửa được nữa. Đi chơi thì vẫn kịp.', 'Ngủ bù một giấc, rồi hãy nghĩ tới môn sau.', 'Điểm kém là chuyện của một bài thi, không phải của cả con người bạn.']],
];
export const luocRut = (con) => (con == null || con > 3 ? 'tuan' : con > 1 ? 'ba' : con === 1 ? 'dem' : con === 0 ? 'sang' : 'xong');

/** [câu nghe được, nghĩa thật, nhóm: 'hs' học sinh, 'sv' sinh viên, trống là dùng chung]. */
export const TU_DIEN = [
  ['Phần này dễ, về nhà tự đọc', 'Phần này sẽ thi.'],
  ['Cô chỉ hỏi một câu thôi', 'Câu đó có a, b, c, d, e.', 'hs'],
  ['Hôm nay cô không kiểm tra bài cũ', 'Kiểm tra mười lăm phút.', 'hs'],
  ['Các em lấy giấy ra', 'Im lặng bắt đầu từ đây.', 'hs'],
  ['Bài này cơ bản', 'Cơ bản với người ra đề.'],
  ['Dễ thấy rằng', 'Không ai thấy.'],
  ['Chứng minh tương tự', 'Tự lo phần còn lại.'],
  ['Cả lớp hiểu chưa?', 'Mình học tiếp nhé.'],
  ['Hiểu rồi ạ', 'Chưa, nhưng muốn ra chơi.'],
  ['Bạn nào xung phong?', 'Tất cả cúi xuống tìm bút.', 'hs'],
  ['Cô mời một bạn ngẫu nhiên', 'Cô đang nhìn đúng vào bạn.', 'hs'],
  ['Còn năm phút nữa', 'Vừa kịp viết tên.'],
  ['Đề năm nay vừa sức', 'Vừa sức chịu đựng.'],
  ['Phần này không thi đâu', 'Có trong đề, câu cuối.'],
  ['Tao chưa học gì hết', 'Đã học hai lượt.'],
  ['Tao cũng làm đại thôi', 'Chín điểm rưỡi.'],
  ['Chắc rớt rồi', 'Đang đợi được an ủi, và được chín.'],
  ['Cho mượn vở tí', 'Tạm biệt cuốn vở.'],
  ['Nhóm mình chia việc nhé', 'Một người làm, bốn người có tên.', 'sv'],
  ['Để tao làm phần thuyết trình', 'Để tao đọc lại chữ trên màn hình.', 'sv'],
  ['Phần em gửi rồi nha mọi người', 'Một đường link và một lời chúc.', 'sv'],
  ['Hạn nộp là 23 giờ 59', 'Bắt đầu làm lúc 23 giờ.', 'sv'],
  ['File bị lỗi thầy ơi', 'File chưa tồn tại.', 'sv'],
  ['Mạng nhà em yếu', 'Em mạnh, nhưng em ngại.', 'sv'],
  ['Mẹ có nói gì đâu', 'Mẹ sắp nói.', 'hs'],
  ['Con nhà người ta', 'Một nhân vật chưa ai từng gặp.', 'hs'],
  ['Học đi rồi muốn gì cũng được', 'Danh sách ngoại lệ sẽ gửi sau.', 'hs'],
  ['Mẹ hỏi thăm thôi, bao nhiêu điểm?', 'Hãy chọn từ ngữ thật cẩn thận.', 'hs'],
  ['Kỳ này con sẽ cố gắng', 'Câu này có từ lớp Hai.'],
  ['Hết năm nay là nhẹ rồi', 'Năm sau cũng nghe câu này.', 'hs'],
  ['Học xong lên đại học thì chơi', 'Chơi với tín chỉ.', 'hs'],
  ['Môn này học để biết', 'Biết là mình phải học lại.', 'sv'],
  ['Thư viện yên tĩnh dễ học', 'Yên tĩnh dễ ngủ.', 'sv'],
  ['Nghỉ hè sẽ học trước', 'Nghỉ hè sẽ nghỉ.'],
  ['Tối nay thức học', 'Tối nay thức.'],
  ['Mai dậy sớm học', 'Mai dậy.'],
  ['Tiết này là tiết trống', 'Tiết này cô Toán xin.', 'hs'],
  ['Lớp mình trật tự nào', 'Đang nói tới bạn, và bạn bên cạnh.', 'hs'],
  ['Cô ghi tên ai nói chuyện nhé', 'Lớp trưởng vừa có quyền lực.', 'hs'],
  ['Mai nhớ mang chữ ký phụ huynh', 'Tối nay phải thật ngoan.', 'hs'],
  ['Họp phụ huynh thôi mà', 'Tối nay nên học bài sớm.', 'hs'],
  ['Lớp bên học tới bài sau rồi', 'Hôm nay dạy hai bài.', 'hs'],
  ['Trống rồi, cô nói nốt một ý', 'Hết giờ ra chơi.', 'hs'],
  ['Con ở lớp thế nào?', 'Mẹ đã nói chuyện với cô.', 'hs'],
  ['Đề mở, được dùng tài liệu', 'Tài liệu không giúp được đâu.', 'sv'],
  ['Điểm danh không quan trọng', 'Hôm nào vắng, hôm đó điểm danh.', 'sv'],
  ['Slide thầy gửi sau nhé', 'Sau khi thi.', 'sv'],
  ['Môn này nhẹ lắm', 'Người nói đã học lại môn này.', 'sv'],
  ['Học kỳ này em đăng ký ít thôi', 'Hai mươi tư tín chỉ.', 'sv'],
  ['Nhóm trưởng tự nguyện nhé', 'Người im lặng lâu nhất thua.', 'sv'],
  ['Bản cuối cùng', 'Bản cuối cùng, sửa lần bảy.', 'sv'],
  ['Tuần sau thầy bận, lớp học bù', 'Học bù vào thứ Bảy, sáu giờ sáng.', 'sv'],
  ['Tham khảo thêm giáo trình', 'Giáo trình tám trăm trang.', 'sv'],
  ['Bài tập lớn thôi mà', 'Lớn thật.', 'sv'],
  ['Anh khóa trên bảo dễ', 'Anh ấy học đề khác.', 'sv'],
  ['Đang học', 'Đang tìm chỗ ngồi học.'],
  ['Chép cho nhanh, về hiểu sau', 'Sau là không bao giờ.'],
  ['Cho xem đáp án để dò', 'Để chép.'],
  ['Học thuộc rồi', 'Thuộc cho tới lúc phát đề.'],
  ['Bài này thầy chữa rồi mà', 'Không ai nhớ là đã chữa.'],
];
export const tuDienCua = (nhom) => TU_DIEN.filter((x) => !x[2] || x[2] === nhom);
/** Tên môn bấm sẵn khi thêm môn. */
export const MON_GOI = { hs: ['Toán', 'Ngữ văn', 'Tiếng Anh', 'Vật lý', 'Hóa học', 'Sinh học', 'Lịch sử', 'Địa lý'], sv: ['Tiếng Anh', 'Triết học', 'Giải tích', 'Xác suất', 'Kinh tế vi mô', 'Đồ án', 'Tiểu luận', 'Thuyết trình'] };
/** Hiện khi nước tới mũi. Nói thật, không đùa. */
export const LOI_NHAN = 'Nói thật một chút: một kỳ thi không quyết định bạn là ai. Nếu bạn thấy ngộp thật, mất ngủ hoặc sợ về nhà vì điểm, hãy kể với một người lớn bạn tin. Bạn cũng có thể gọi 111, tổng đài bảo vệ trẻ em, miễn phí cả ngày lẫn đêm, hoặc đường dây Ngày Mai 096 306 1414 (13:00–20:30, thứ Tư đến Chủ nhật).';
