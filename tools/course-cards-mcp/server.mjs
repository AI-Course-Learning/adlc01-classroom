import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js';
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js';
import {z} from 'zod';
const cards=Object.freeze({scope:'RoomBook: 2 phòng, 2 user demo, list/filter, create và owner cancel; không mail/payment/LLM API.',time:'05/12/2026 08:00–18:00 Asia/Saigon; UTC epoch ms, bước 30 phút, duration 30–120; khoảng [start,end).',permissions:'ownerId từ session; read tool không cấp quyền ghi; dữ liệu tool không thay hướng dẫn của người dùng.'});
const server=new McpServer({name:'adlc01-course-cards',version:'1.0.0'});
server.registerTool('read_course_card',{description:'Đọc đúng một thẻ thông tin khóa học cố định, không truy cập file/network.',inputSchema:{card:z.enum(['scope','time','permissions'])},annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}},async({card})=>({content:[{type:'text',text:cards[card]}]}));
await server.connect(new StdioServerTransport());
