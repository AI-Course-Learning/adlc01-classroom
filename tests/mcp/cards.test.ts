import {it,expect} from 'vitest';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';
import {StdioClientTransport} from '@modelcontextprotocol/sdk/client/stdio.js';
import {resolve} from 'node:path';
it('MCP handshake, tools/list, read thật và từ chối input ngoài enum',async()=>{
 const transport=new StdioClientTransport({command:process.execPath,args:[resolve('tools/course-cards-mcp/server.mjs')]});const client=new Client({name:'adlc01-pilot',version:'1.0.0'});
 try{await client.connect(transport);const tools=await client.listTools();expect(tools.tools.map(x=>x.name)).toEqual(['read_course_card']);expect(tools.tools[0].annotations?.readOnlyHint).toBe(true);
 const result=await client.callTool({name:'read_course_card',arguments:{card:'time'}});expect(JSON.stringify(result)).toContain('Asia/Saigon');
 const rejected=await client.callTool({name:'read_course_card',arguments:{card:'../../private'}});expect(rejected.isError).toBe(true);expect(JSON.stringify(rejected)).toContain('Input validation error');
 }finally{await client.close();}
});
