import 'dotenv/config';
import {openDb,resetDemo} from './db.js';
if(process.env.NODE_ENV==='production')throw new Error('Reset bị khóa ở production. Dùng staging/demo DB riêng.');
if(!process.argv.includes('--confirm-demo-reset'))throw new Error('Thao tác xóa DB demo cần: npm run db:reset -- --confirm-demo-reset');
const db=openDb(process.env.DB_PATH??'./data/roombook.sqlite');try{resetDemo(db);console.log('Reset DEMO DB: 2 users / 2 rooms / 0 bookings');}finally{db.close();}
