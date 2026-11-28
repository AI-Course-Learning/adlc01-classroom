import 'dotenv/config';
import {openDb,seed} from './db.js';
import {createApp} from './app.js';
const db=openDb(process.env.DB_PATH??'./data/roombook.sqlite');seed(db);
const app=createApp(db,{origin:process.env.APP_ORIGIN??'http://127.0.0.1:5174',production:process.env.NODE_ENV==='production',staticDir:'./dist/client',trustProxy:process.env.TRUST_PROXY==='1'});
const server=app.listen(Number(process.env.PORT??3000),process.env.HOST??'127.0.0.1',()=>console.log(`RoomBook API port ${process.env.PORT??3000}`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>{db.close();process.exit(0);}));
