# Lab 05 — Testing, debugging, review và security

LO5 · 04/12 09:25–11:20; báo cáo 11:20–12:00

## Đầu vào/phạm vi
mvp-v1 + 9 AC; test DB riêng; baseline SHA, không dữ liệu cá nhân.

## Nhiệm vụ và criteria công bố trước
Viết 2 unit (overlap/boundary), 3 API (409 + DB unchanged; 403 + DB unchanged; cancel rồi đặt lại), 1 E2E login→lọc→đặt→hủy. Tái hiện lỗi, fix/retest. Human review trước AI, xác minh finding/security; không chỉ đếm output AI.

## Cách làm trong 115 phút
Baseline/tests 30 → debug/fix/retest 35 → review/security 25 → regression/CI/release hồ sơ 25. Starter smoke không được tính là test SV tự viết. Nếu chưa có bug, GV cấp sandbox mutation có ghi nguồn.

## Nộp và báo cáo
6 test SV giải thích được, 9AC matrix, red/green/fix SHA, review/security report, CI run hoặc blocker, rc-v1/runbook/log.
Dùng docs/templates/report.md, mỗi người có quyết định và evidence riêng. Trình một ca kiểm/giả định, V1→V2/retest và phần chưa kiểm.

## Chấm điểm
Security triage bao phủ 3 nhóm: identity/ownership/CSRF; input/time/SQL/transaction; secret/dependency/config. Cần một fix đã kiểm chứng hoặc sandbox mutation do GV cấp có ghi nguồn; không bịa lỗi để đủ số lượng.
Xem rubric.md; giao diện đẹp/bình chọn không thay điểm LO. Khai báo starter/SV/AI/scripted/recorded.
