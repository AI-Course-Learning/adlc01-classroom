# Chuẩn bị trước lớp
1. Cài Git và Node.js 24+ (khuyến nghị đúng major 24 như CI), npm. Bản này dùng node:sqlite tích hợp để không cần native compiler.
2. Clone/fork URL repo thật GV công bố. Không có URL giả trong kit. Mở `adlc01-classroom` trong Antigravity để thấy templates/plugins/tools.
3. Chạy `npm ci` tại root. `npm run check` phải qua dù logic lab còn TODO (chỉ platform smoke).
4. `npm run dev:counter` → http://127.0.0.1:5171; `npm run dev:wheel` → http://127.0.0.1:5173.
5. RoomBook: copy `labs/roombook/.env.example` thành `labs/roombook/.env`; `npm run dev:roombook` → http://127.0.0.1:5174, API 3000.
6. Tài khoản fixture: `alice` hoặc `bob`, mật khẩu **Classroom-Only-2026**. Đây là tài khoản demo công bố, không phải credentials thật; chỉ dùng dữ liệu giả. Bản starter chưa được phê duyệt cho production công khai.
7. Reset có chủ ý: `npm run db:reset -- --confirm-demo-reset`. Chỉ DB demo, bị khóa khi NODE_ENV=production. Không chạy nếu cần giữ bài nộp.
8. Browser test: `npx playwright install chromium`; `npm run test:e2e` (đóng các cổng 3000/5171/5173/5174 trước). Không chạy đồng thời 2 bộ app trên cùng cổng.
9. `npm run build`, rồi trong thư mục labs/roombook: `npm start`. Khi thử production local dùng APP_ORIGIN đúng origin app đang phục vụ; phát qua HTTPS nếu NODE_ENV=production.
10. Tạo nhánh lab; ghi baseline/result SHA trong log. Không tự push lên main của GV. Save/commit trước chuyển checkpoint; không reset hard.

## Giới hạn kiểm chứng
Local build/test/Playwright và MCP protocol không chứng minh Antigravity đã nạp Plugin/Skill hoặc quota lớp đủ. GV phải pilot account/OS/surface thật. Plugin/MCP setup là thao tác có duyệt, không tự sửa global config. Nếu mất AI/mạng >5 phút, dùng kit GV/TA đã chuẩn bị và ghi mode scripted/recorded đúng nguồn.

## Các TODO có chủ ý
wheel: chooseWinner/state/animation; RoomBook booking-service và UI stories trả 501. Đừng chữa smoke bằng cách giả kết quả. Smoke CI xanh chưa là release green.

## Preflight và demo
Hoàn tất checklist tại docs/student/start-here.md trước buổi đầu. Trong 30 phút demo chỉ mở bản clone/fork đã cài, xác nhận folder/SHA tối đa 5 phút; không bắt đầu cài dependencies. Plugin/MCP, test DB, CI/scanner và hosting do GV/TA chuẩn bị/pilot trước slot tương ứng. Sinh viên đọc cấu hình/quyền và sử dụng, không tự dựng lại hạ tầng trong lab.
