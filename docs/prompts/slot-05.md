# QA/review/security
“Từ AC đã duyệt, đề xuất test matrix: 2 unit, 3 API, 1 E2E. Với 409/403 phải so dữ liệu trước/sau; không chỉ assert status. Nêu setup/reset/test DB, expected và lỗi mà assertion phải bắt.”
“Đọc diff SHA được chỉ định sau khi tôi đã review thủ công. Báo finding có trigger, file/line, impact và evidence; tách confirmed/false-positive/unverified. Không tự gọi code an toàn khi chưa kiểm hoặc đổi test oracle.”
“Với lỗi đã tái hiện, lập giả thuyết/root cause, patch nhỏ, regression/retest và residual risk. Báo lệnh thực chạy và chưa chạy; không bịa CI run.”
