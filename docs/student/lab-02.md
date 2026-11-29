# Lab 02 — Prompt và context cho vòng quay

LO2 · 30/11 14:45–16:40; báo cáo 16:40–17:00

## Đầu vào/phạm vi
V1 Lab1, khung context.md/AGENTS.md/docs/ab-results.csv; 2 nhánh độc lập cùng baseline.

## Nhiệm vụ và criteria công bố trước
Nâng cấp nhập/sửa danh sách, groupId ổn định, tên trim/không trùng, không chọn lại, persistence và reset xác nhận. 5 ca: rỗng, 1 nhóm, trùng/whitespace, đã chọn hết, reload. A/B giữ baseline/model/data như nhau, B không kế thừa code A.

## Cách làm trong 115 phút
A/giả thuyết 30 → B/context 35 → danh sách/reload/phiên mới 25 → V2/log 25. Fallback: kit GV scripted/recorded, tự chạy checks, ghi mode; không giả đó là AI live của nhóm.

## Nộp và báo cáo
3 prompt plan/implement/verify, bảng A/B 5 ca, context/Rules thử ở phiên mới, V2, PR/log/handoff.
Dùng docs/templates/report.md, mỗi người có quyết định và evidence riêng. Trình một ca kiểm/giả định, V1→V2/retest và phần chưa kiểm.

## Chấm điểm
Xem rubric.md; giao diện đẹp/bình chọn không thay điểm LO. Khai báo starter/SV/AI/scripted/recorded.

## Hồ sơ chung
Cập nhật mục lab này trong docs/evidence-index.md theo docs/templates/evidence-index.md; liên kết artifact thay vì chép lại log. Mỗi người ghi một entry AI log và exit ticket. Áp dụng docs/student/submission-policy.md khi bị chặn công cụ.

## Mốc hoàn thành
Giữ đúng hai baseline A/B độc lập; dùng khung bảng có sẵn. Ưu tiên năm ca chuẩn và handoff; không dành giờ lab cho animation mới. Nếu A/B đã dùng hết quota, chuyển snapshot/transcript do TA cấp, tự chạy năm ca và ghi mode từng phần; không sửa số liệu hoặc kết luận B luôn tốt hơn.
