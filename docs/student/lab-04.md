# Lab 04 — RoomBook MVP + customization

LO4 · 02/12 14:25–16:20; báo cáo 16:20–17:00

## Đầu vào/phạm vi
spec-v1, labs/roombook; auth/CSRF/time/transaction helper đã cung cấp. Khung verify-story và inventory có sẵn.

## Nhiệm vụ và criteria công bố trước
Implement 3 stories qua UI/API/DB; create/reload/cancel/filter chạy thật; 409/403 không đổi DB, cancel idempotent. Skill tự hoàn thiện và dùng 2 lần bởi 2 người; một component Plugin và MCP read có evidence/quyền. Không tự xây MCP server hay engine auth trong giờ lab.

## Cách làm trong 115 phút
14:25–15:05 (40): list/filter + create qua API/DB. 15:05–15:35 (30): cancel/owner, reload, 409/403 và retest. 15:35–16:00 (25): hoàn thiện Skill skeleton, hai thành viên gọi trên hai diff/story; dùng Plugin/MCP đã kết nối. 16:00–16:20 (20): peer journey, PR/review và evidence index.

Ưu tiên hoàn thành hành trình và server-side checks trước trang trí UI. Cài Plugin, kết nối MCP và thử quyền thực hiện trước slot, không lấy vào 115 phút. Nếu tích hợp chậm, TA cấp checkpoint có attribution để vẫn kiểm chứng Skill/tool; phần Booking nhóm chưa tự làm phải ghi rõ, không nhận điểm như đã tự thực hiện. Chặn công cụ: fallback và pending theo submission-policy.md. Stretch sau khi đạt: API test đồng thời hoặc thêm story dùng lại Skill; không bắt buộc để đạt tối đa rubric.

## Nộp và báo cáo
MVP/SHA/PR/review, Skill + hai output/handoff, Plugin/MCP input/output/quyền, 9AC matrix, AI log.
Dùng docs/templates/report.md, mỗi người có quyết định và evidence riêng. Trình một ca kiểm/giả định, V1→V2/retest và phần chưa kiểm.

## Chấm điểm
Xem rubric.md; giao diện đẹp/bình chọn không thay điểm LO. Khai báo starter/SV/AI/scripted/recorded.

## Hồ sơ chung
Cập nhật mục lab này trong docs/evidence-index.md theo docs/templates/evidence-index.md; liên kết artifact thay vì chép lại log. Mỗi người ghi một entry AI log và exit ticket. Áp dụng docs/student/submission-policy.md khi bị chặn công cụ.
