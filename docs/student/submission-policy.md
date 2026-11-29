# Nộp bài và minh chứng công cụ

Áp dụng lịch Asia/Saigon. Giữ tỷ trọng đề xuất trong rubric.md; ngưỡng đạt khóa vẫn do đơn vị đào tạo phê duyệt.

## Hạn nộp

- Lab 1: 30/11 11:20; Lab 2: 30/11 16:40.
- Lab 3: 02/12 11:20; Lab 4: 02/12 16:20.
- Lab 5: 04/12 11:20; release index: 04/12 15:30; hồ sơ cuối: 04/12 18:00.
- Bổ sung minh chứng bị chặn bởi account/quota/policy/hạ tầng: 07/12/2026 17:00. GV/TA công bố khung hỗ trợ hoặc lịch kiểm lại trước khi kết thúc buổi 6; lịch bổ sung không được ngầm coi là giờ học bắt buộc.

Mỗi lab chỉ cần mục tương ứng trong docs/evidence-index.md và các artifact được liên kết. Report 1–2 trang là bản trình bày của cùng hồ sơ, không phải một bộ minh chứng mới. Mỗi người có một AI-log entry/lab và trả lời exit ticket gắn bằng chứng.

## Pending không đồng nghĩa chưa làm bài

TA ghi nguyên nhân và người hỗ trợ trong buổi xảy ra lỗi; tách chất lượng phần đã chứng minh khỏi tiêu chí live còn thiếu. Không dùng ảnh installed, CI config hay scripted fixture thay lần sử dụng live.

Trước hạn bổ sung, ưu tiên chạy lại trên môi trường lớp được cấp phép. Nếu vẫn bị chặn, GV cung cấp nhiệm vụ tương đương: MCP client đọc qua stdio + phân tích input/output/quyền; Plugin inventory/component và giải thích nạp host chưa kiểm; CI commands/log trên cùng SHA; hoặc deploy lên LAN lớp đã kiểm. Giữ nguyên LO, ghi chính xác môi trường và phần chưa xác minh. Phần phân tích/thực thi đã chứng minh được chấm theo rubric; năng lực live cụ thể còn thiếu phải ghi chưa kiểm chứng, không tự cấp đủ điểm. GV phải công bố cách quy đổi tiêu chí thay thế trước khi sinh viên làm; nếu chưa có phê duyệt thì giữ trạng thái chưa hoàn tất và báo đơn vị đào tạo.

Sau hạn: GV chốt phần đã có evidence; việc gia hạn hoặc trạng thái chưa hoàn tất theo quy định đơn vị, không tự cho 0/100 chỉ vì tài nguyên lớp chưa cấp. Trễ do chưa làm bài được xử lý riêng theo quy định học phần.

## Kiểm chứng cá nhân

Exit ticket của mỗi lab kiểm LO tương ứng. Q&A cuối yêu cầu mở một diff/test/AC của chính người trả lời và giải thích hoặc thay đổi nhỏ theo tình huống. Không dùng số commit làm thước đo đóng góp. Khai báo starter, demo, instructor reference, AI live, recorded và scripted riêng biệt.
