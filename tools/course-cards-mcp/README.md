# MCP read thật, phạm vi nhỏ
Server stdio `adlc01-course-cards` 1.0.0 chỉ trả 3 chuỗi cố định. Không file I/O, DB, fetch, token hay quyền ghi.
Sau `npm ci`, dùng command `node`, args là đường dẫn tuyệt đối tới `server.mjs`.
Mở MCP Servers → raw config của surface Antigravity đang dùng; merge entry, không ghi đè config khác.
Ví dụ cấu trúc (điền path máy mình):
```json
{"mcpServers":{"adlc01-course-cards":{"command":"node","args":["D:/FPT/project/Course_4_Src/adlc01-classroom/tools/course-cards-mcp/server.mjs"]}}}
```
Kiểm tool list chỉ có `read_course_card`, gọi `{"card":"time"}`; lưu input/output và quyết định quyền.
`npm run test:mcp` là protocol pilot, chưa thay pilot trong Antigravity/account lớp.
Nguồn: https://antigravity.google/docs/mcp (đọc 29/11/2026).
