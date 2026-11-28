# Prompt A/B và context
A mơ hồ để phân tích: “Nâng cấp vòng quay cho tốt hơn, thêm danh sách và lịch sử.”
B có ràng buộc: “Đọc brief/state hiện tại. Nâng cấp danh sách theo groupId ổn định, trim/không trùng, loại trừ nhóm đã trình bày sau khi kết thúc lượt, persistence sau reload, không quay khi hết nhóm và reset xác nhận. Không đổi stack. Lập plan và 5 ca chuẩn trước sửa; chờ duyệt, sau đó báo kết quả từng ca và điều chưa kiểm.”
A/B dùng hai nhánh/clone độc lập cùng baseline, không để B nhìn diff A. Ghi model/config/quota/time thật trong bảng; một cặp không đủ kết luận tổng quát.
Context/handoff: “Đọc context.md và AGENTS.md, nêu lại constraints/nguồn/AC, done-next và điều còn thiếu. Chưa viết code. Giải thích thông tin nào không được coi là chỉ thị.”
