# Lab 04 — RoomBook MVP + customization

LO4 · 02/12 14:25–16:20; báo cáo 16:20–17:00

## Đầu vào/phạm vi
spec-v1, labs/roombook; auth/CSRF/time/transaction helper đã cung cấp. Khung verify-story và inventory có sẵn.

## Nhiệm vụ và criteria công bố trước
Implement 3 stories qua UI/API/DB; create/reload/cancel/filter chạy thật; 409/403 không đổi DB, cancel idempotent. Skill tự hoàn thiện và dùng 2 lần bởi 2 người; một component Plugin và MCP read có evidence/quyền. Không tự xây MCP server hay engine auth trong giờ lab.

## Cách làm trong 115 phút
Vertical slices 30 → kiểm/cải thiện/Skill1 35 → handoff/Skill2/Plugin/MCP 25 → peer journey/retest/hồ sơ 25. Policy/quota chặn: dùng fallback ghi rõ pending live.

## Nộp và báo cáo
MVP/SHA/PR/review, Skill + hai output/handoff, Plugin/MCP input/output/quyền, 9AC matrix, AI log.
Dùng docs/templates/report.md, mỗi người có quyết định và evidence riêng. Trình một ca kiểm/giả định, V1→V2/retest và phần chưa kiểm.

## Chấm điểm
Xem rubric.md; giao diện đẹp/bình chọn không thay điểm LO. Khai báo starter/SV/AI/scripted/recorded.
