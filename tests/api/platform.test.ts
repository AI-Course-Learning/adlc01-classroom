import {it,expect} from 'vitest';
import request from 'supertest';
import {openDb,seed} from '../../labs/roombook/server/src/db';
import {createApp} from '../../labs/roombook/server/src/app';
it('starter health/auth/rooms chạy; Booking còn TODO có chủ ý',async()=>{
 const db=openDb(':memory:');seed(db);const app=createApp(db);const agent=request.agent(app);
 try{expect((await agent.get('/health')).status).toBe(200);expect((await agent.get('/api/rooms')).status).toBe(401);
 const login=await agent.post('/api/session').set('Origin','http://127.0.0.1:5174').send({userId:'alice',password:'Classroom-Only-2026'});
 expect(login.status).toBe(200);expect(login.headers['set-cookie'][0]).toContain('HttpOnly');expect((await agent.get('/api/rooms')).body).toHaveLength(2);
 expect((await agent.get('/api/bookings')).status).toBe(501);
 expect((await agent.post('/api/bookings').set('Origin','http://evil.invalid').send({})).status).toBe(403);
 expect((await agent.post('/api/bookings').set('Origin','http://127.0.0.1:5174').send({})).status).toBe(403);
 }finally{db.close();}
});
