# Bắt đầu khóa ADLC01

Khóa dành cho sinh viên đã biết JavaScript/TypeScript cơ bản, HTTP/API và thao tác Git cơ bản. Không cần biết trước Skill, Plugin hay MCP. Một nhóm 4–5 người, đổi vai trò sau Lab 3; mỗi người phải giải thích phần mình làm.

## Trước buổi đầu: kiểm tra đầu vào 20–30 phút

Thực hiện trước 30/11/2026 07:30 (Asia/Saigon). Đây là kiểm tra setup, không tính điểm và không cộng vào 24 giờ hoạt động trên lớp. Nếu chưa hoàn tất, báo TA trước buổi học để được hỗ trợ; không tự mua tài khoản.

1. Clone/fork https://github.com/longd139/adlc01-classroom và mở đúng thư mục root.
2. Kiểm `node --version` là major 24; chạy `npm ci`, `npm run check`.
3. Chạy `npm run dev:counter`, mở địa chỉ terminal in ra, thử tăng/reset rồi dừng server.
4. Tạo nhánh `student/<ten-nhom>/setup`, ghi baseline bằng `git rev-parse HEAD`, tạo một commit ghi chú setup trên nhánh của mình.
5. Theo docs/setup.md mở RoomBook, đăng nhập fixture; quan sát GET /api/rooms trả 200 trong Network của trình duyệt. Booking 501 là TODO chủ ý.

Gửi TA: phiên bản Node, SHA, bước đạt/chưa đạt và lỗi đã che thông tin riêng tư. Không nộp toàn bộ terminal history hay mật khẩu cá nhân. Chưa biết Git/API: TA hướng dẫn cặp hoặc checkpoint; không để nhóm mất cả giờ lab để cài đặt.

## Trong lớp

Học lý thuyết → làm theo demo trên bản clone đã chuẩn bị → mở nhánh lab → Plan/duyệt → V1 → kiểm → V2/retest → báo cáo. Demo không bao gồm thời gian tải dependencies. Không push main của GV; không reset hard để đổi checkpoint.

Đọc lab-01.md đến lab-05.md và session-06.md. Giữ 3 stories/9 AC RoomBook, không thêm feature ngoài phạm vi. Gặp blocker công cụ quá 5 phút: báo TA, dùng checkpoint/fallback và khai báo nguồn.

## Một hồ sơ nộp xuyên suốt

Sao chép docs/templates/evidence-index.md thành docs/evidence-index.md trong repo nhóm. Mỗi lab cập nhật một mục với baseline/result SHA, AC, checks và link. Dùng lại bằng chứng trong report cuối, không dán lại log. Mỗi cá nhân bổ sung một entry có ý nghĩa/lab vào AI log; exit ticket trỏ tới entry đó.

## Công cụ bị chặn và bổ sung minh chứng

Báo TA ngay trong lab. Ghi pending cùng lý do, phần đã làm, người hỗ trợ và lịch kiểm lại; không ghi pass/fail thay cho một lần chạy chưa diễn ra. Hạn bổ sung: **07/12/2026 17:00 Asia/Saigon**, theo submission-policy.md. Không yêu cầu tự trả phí để đủ điểm.

Hai repo hiện được giữ public theo quyết định của người phụ trách. Dùng classroom làm đầu vào. Nếu tham khảo lời giải instructor, ghi URL/commit/phần tham khảo; không nộp nguyên bản rồi nhận là tự thiết kế. Điểm cá nhân dựa trên giải thích, chỉnh sửa và kiểm chứng trực tiếp, không dựa vào việc giữ bí mật mã nguồn.
