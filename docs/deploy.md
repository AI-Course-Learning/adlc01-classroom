# Deploy buổi 6
Hoàn thành stories/tests trước: starter 501 không phải MVP. Dockerfile là cấu hình chuẩn bị, cần Docker và hạ tầng lớp để pilot.
Tại repo root: `docker build -t adlc01-roombook:classroom .`.
Host phải cung cấp HTTPS reverse proxy và volume bền vững. Ví dụ lệnh (thay origin thật):
```text
docker run --name adlc01-demo -p 127.0.0.1:3000:3000 -e APP_ORIGIN=https://YOUR-CLASS-HOST -e TRUST_PROXY=1 -v adlc01-db:/app/data adlc01-roombook:classroom
```
Chỉ đặt TRUST_PROXY=1 khi đúng một proxy tin cậy. Không tắt secure cookie để né HTTPS. Origin phải là origin frontend thật, không dấu / cuối.
Kiểm từ thiết bị khác: login → list/filter → create → reload → cancel; restart container rồi kiểm dữ liệu còn. /health kiểm DB, không thay journey.
Ghi artifact/tag/SHA, env names, DB backup, rollback giữ schema, health/log/incident trong runbook. Với SQLite WAL, dùng backup API hoặc dừng ghi và snapshot cả DB nhất quán; không copy riêng file sqlite đang ghi.
Demo dùng fixture tài khoản công bố; chỉ cho lớp/đường mạng được duyệt truy cập, không coi đây là hệ thống đặt phòng production công khai.
