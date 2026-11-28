# Plugin để dùng trong Lab 4
Tên thật: `adlc01-evidence`, version 1.0.0, nguồn: repo lớp này; 1 Skill `evidence-check`, không hook, không credentials.
Đây là ứng viên local plugin có mã nguồn kiểm tra được, chưa xác minh đã được Antigravity lớp nạp.
GV đọc manifest/skill; nếu có `agy`, chạy `agy plugin validate ./plugins/adlc01-evidence` và lưu output.
App: dùng Customizations/Plugins theo surface; IDE có thể copy thư mục plugin vào `.agents/plugins/adlc01-evidence` của workspace. Không đổi cấu hình toàn máy tự động.
Gọi evidence-check trên báo cáo mẫu, lưu component output. Ảnh installed một mình chưa đủ.
Skill plugin này để kiểm báo cáo, khác `verify-story` SV phải tự hoàn thiện cho story.
MCP card server là cấu hình riêng được duyệt ở tools/course-cards-mcp, không ngầm do plugin này cấp quyền.
Nguồn manifest/vị trí: https://antigravity.google/docs/plugins (29/11/2026).
