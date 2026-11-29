# Lab 05 — Testing, debugging, review và security

LO5 · 04/12 09:25–11:20; báo cáo 11:20–12:00

## Đầu vào/phạm vi
mvp-v1 + 9 AC; test DB riêng; baseline SHA, không dữ liệu cá nhân.

## Nhiệm vụ và criteria công bố trước
Viết 2 unit (overlap/boundary), 3 API (409 + DB unchanged; 403 + DB unchanged; cancel rồi đặt lại), 1 E2E login→lọc→đặt→hủy. Tái hiện lỗi, fix/retest. Human review trước AI, xác minh finding/security; không chỉ đếm output AI.

## Cách làm trong 115 phút
09:25–10:10 (45): từ matrix 9 AC viết/chạy 2 unit + 3 API; hai cặp chia phần rồi review assertion của nhau. 10:10–10:40 (30): E2E journey và một regression đỏ→sửa→xanh; có thể dùng lại một trong sáu test, không bắt test thứ bảy. 10:40–11:00 (20): human→AI review cùng diff, triage ba nhóm security; fix xác minh có thể là chính fix regression. 11:00–11:20 (20): suite/CI, rc-v1, quyết định release và evidence index.

Test DB, reset, browser, CI và scanner do GV/TA pilot trước slot. Sinh viên tự viết oracle/assertions nghiệp vụ, được dùng harness/setup từ starter; smoke có sẵn không tính vào sáu test. Nếu chưa có bug, GV cấp mutation sandbox có ghi nguồn. Không yêu cầu thêm sáu test khác cho báo cáo cuối; dùng lại bộ đã có và chạy trên release SHA. Stretch sau khi đạt: race test hoặc mở rộng boundary cases, không bắt buộc để đạt tối đa rubric.

## Nộp và báo cáo
6 test SV giải thích được, 9AC matrix, red/green/fix SHA, review/security report, CI run hoặc blocker, rc-v1/runbook/log.
Dùng docs/templates/report.md, mỗi người có quyết định và evidence riêng. Trình một ca kiểm/giả định, V1→V2/retest và phần chưa kiểm.

## Chấm điểm
Security triage bao phủ 3 nhóm: identity/ownership/CSRF; input/time/SQL/transaction; secret/dependency/config. Cần một fix đã kiểm chứng hoặc sandbox mutation do GV cấp có ghi nguồn; không bịa lỗi để đủ số lượng.
Xem rubric.md; giao diện đẹp/bình chọn không thay điểm LO. Khai báo starter/SV/AI/scripted/recorded.

## Hồ sơ chung
Cập nhật mục lab này trong docs/evidence-index.md theo docs/templates/evidence-index.md; liên kết artifact thay vì chép lại log. Mỗi người ghi một entry AI log và exit ticket. Áp dụng docs/student/submission-policy.md khi bị chặn công cụ.
