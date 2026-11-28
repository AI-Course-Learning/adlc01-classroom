# Kiểm chứng local — 29/11/2026
- Windows, Node 26.13.1/npm 11.20.0: npm install, typecheck, 8 platform/API/MCP tests và build 3 apps đạt.
- Node 24.22.3: npm run check đạt, khớp major 24 dùng cho lớp/CI.
- Chromium Playwright: 3 smoke E2E đạt (counter, wheel starter ở 375px, RoomBook login/rooms/TODO501).
- MCP thật qua stdio: handshake, tools/list, read_course_card và từ chối input ngoài enum đạt.
- Reset demo có cờ xác nhận đã chạy trên DB riêng, không tác động dữ liệu người dùng.
- npm audit --omit=dev: không có vulnerability được registry báo trong lần kiểm này; không phải chứng nhận an toàn tuyệt đối.
- Checkpoint Git/tag và bản ZIP được chuẩn bị local; chưa có GitHub remote, chưa chạy GitHub CI.
- Antigravity account/quota, nạp Plugin/Skill trong host, Docker image và hosting: chưa pilot. Docker Engine máy hiện chưa chạy.
Smoke tests không chấm thay test/giải thích của SV. Booking 501 và wheel TODO là trạng thái đúng của starter.
