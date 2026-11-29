# Rubric theo giáo trình ADLC01

Giữ tỷ trọng đề xuất: 5 lab 50%(mỗi lab 10%), AI log cá nhân 10%, final product/demo nhóm 25%, Q&A/đóng góp cá nhân 15%. Trong mỗi lab: 70% điểm hồ sơ nhóm+30% exit ticket/giải thích cá nhân; toàn khóa 60% nhóm/40% cá nhân. Không thêm peer multiplier cũ. Mốc đạt và chuyên cần do đơn vị đào tạo công bố; syllabus draft ghi 7/10 chưa được coi là phê duyệt.

Mỗi tiêu chí chấm 0% khi không có minh chứng; 50% khi artifact có nhưng kiểm tra/giải thích chưa xong; 100% khi đạt criteria và lặp lại được. Có thể chấm bước 25% kèm nhận xét. V1 sai không tự mất điểm; tiêu chí cải thiện chấm bằng V1→quan sát→giải thích→V2→retest. V1 đã đúng vẫn đạt điểm phần này nếu có thử thách bổ sung, chứng minh và giải thích căn cứ. Bình chọn đẹp/nhanh không tính vào điểm LO.

Lab 1–100 điểm: 20 giải thích LLM/agent và vai trò SDLC; 20 plan/diff/quyết định người; 25 vòng quay đúng brief và 3 ca; 20 V1/V2+retest+nguyên nhân; 15 README/log/review. Không cộng điểm chỉ vì animation đẹp.

Lab 2–100 điểm: 20 prompt library ít nhất 3 prompt; 25 A/B cùng baseline/model/data và 5 ca; công bố giới hạn; 20 context/Rules và phiên mới; 20 nâng cấp vòng quay/retest 5 ca; 15 handoff/reflection có evidence. Không chấm cao vì prompt dài hoặc B luôn thắng A.

Lab 3–100 điểm: 25 PRD 3 stories/ít nhất 9 AC; 25 schema/API/ownership/time/overlap nhất quán; 20 ADR hai phương án; 15 hai UI và 4 states; 15 blueprint V1/V2, truth table và traceability. Nhóm đúng ngay có thể giữ design kèm ca chứng minh, tránh ép phải đổi.

Lab 4–100 điểm: 20 Skill hai lần dùng bởi hai thành viên; 10 Plugin inventory và thành phần thực sự dùng; 10 MCP read và quyền; 35 MVP journey API/DB thật+409/403; 25 tích hợp V1/V2, retest, PR và attribution. Live Plugin/MCP bị policy chặn ghi pending, bổ sung trước chốt điểm; không lấy ảnh cài đặt thay tool call.

Lab 5–100 điểm: 25 sáu test 2 unit/3 API/1 E2E; 20 regression red/green và root cause; 15 CI run gắn SHA; 20 security triage 3 nhóm và một fix verified; 20 review comparison, assertion yếu V1/V2 và retest. Không đếm finding chưa xác nhận là lỗ hổng đã sửa.

AI log cá nhân–100 điểm: 30 một entry có ý nghĩa mỗi lab, 30 giả định/quyết định người, có evidence; 25 reflection theo V1/V2 và bài học chuyển sang dự án mới; 15 minh bạch starter/recorded/live/chưa chạy. Mỗi entry gắn LO, prompt/context version, SHA, expected/observed và điều kế tiếp.

Final nhóm–100 điểm: 25 đạt 9 AC RoomBook; 15 design/context/traceability hiện hành; 15 Git/code/review/attribution; 20 quality/security release SHA(bao gồm 409/403, data không đổi); 15 deploy/ops(URL thiết bị khác 5, health/log 4, persistence/rollback 3, runbook/incident 3); 10 demo 7 phút và bằng chứng. Public và LAN phải ghi rõ; video chỉ bổ trợ không thay live deploy.

Q&A/đóng góp cá nhân–100 điểm: 40 giải thích flow/quyết định mình sở hữu, 30 diễn giải test/diff ngẫu nhiên, 20 Git/pair/review evidence, 10 tình huống mới. LabAvg là trung bình 5 điểm lab đã phối hợp nhóm/cá nhân. Điểm khóa/10=(0, 50 ×LabAvg+0, 10 ×Log+0, 25 ×Final+0, 15 ×QA)/10. Pending evidence không được điền ngầm 0 hay 100; thông báo thời điểm bổ sung trước chốt điểm.

## Cách áp dụng cho bản sinh viên
Giữ tỷ trọng và tiêu chí ở trên; không tăng số deliverables. Dùng một evidence index, tái sử dụng test/bằng chứng giữa lab và final. Lab 5 vẫn sáu test; regression/security có thể dùng cùng một bug/fix đã xác minh. GV/TA cấu hình trước hạ tầng; sinh viên chịu trách nhiệm nghiệp vụ, assertions và giải thích. Stretch không phải điều kiện đạt điểm tối đa. Pending và phương án thay thế theo submission-policy.md; mọi quy đổi phải công bố trước nhiệm vụ. Exit ticket từng lab kiểm LO tương ứng, Q&A cuối kiểm lại bằng diff/test/AC cá nhân.
