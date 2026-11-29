# ADLC01 · Repo dùng chung cho GV và sinh viên
Repo lớp: https://github.com/longd139/adlc01-classroom — `git clone https://github.com/longd139/adlc01-classroom.git`.
**Bắt đầu:** đọc [setup](docs/setup.md) → [lịch/folder](docs/session-map.md) → [đề SV](docs/student/lab-01.md).
Node 24+, Git, npm. Tại root: `npm ci`, `npm run check`.
- Slot1 demo: `npm run dev:counter` (5171).
- Lab1/2: `npm run dev:wheel` (5173), wheel-starter-v1, logic quay TODO.
- Lab3–5: `npm run dev:roombook` (5174), roombook-starter-v1, Booking/UI TODO. Auth, SQLite transaction helper và fixture có sẵn.
- Lab4: [local Plugin](plugins/adlc01-evidence/README.md), [MCP read server](tools/course-cards-mcp/README.md), khung `.agents/skills/verify-story/SKILL.md`.
- [Lab2 templates](docs/ab-results.csv), [mẫu báo cáo/log/runbook](docs/templates), [nguồn/trạng thái](docs/sources.md).
Repo này không chứa đáp án đầy đủ. 501/TODO ở Booking và wheel chưa quay là chủ ý. Chỉ có platform smoke xanh chưa chứng minh năng lực SV.
GV tạo remote GitHub rồi push **chính thư mục này**, không push thư mục cha có kit riêng. URL thật/SHA do GV công bố. Không có account hay API key thật.

Sinh viên bắt đầu tại [Start here](docs/student/start-here.md), hoàn tất preflight trước lớp và dùng [một evidence index](docs/templates/evidence-index.md). [Hạn nộp/pending](docs/student/submission-policy.md). Hai repo tạm giữ public theo quyết định người phụ trách; không coi tên instructor-private là quyền truy cập thực tế.
