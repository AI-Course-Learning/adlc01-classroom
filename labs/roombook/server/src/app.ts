import express,{type Request,type Response,type NextFunction} from 'express';
import {randomBytes,createHash,scryptSync,timingSafeEqual} from 'node:crypto';
import {resolve} from 'node:path';
import type {DB} from './db.js';
import {createBookingService,type ServiceFactory} from './booking-service.js';
import {HttpError} from './errors.js';
type Session={userId:string;displayName:string;csrf:string};
type Options={origin?:string;production?:boolean;staticDir?:string;serviceFactory?:ServiceFactory;trustProxy?:boolean};
const hash=(s:string)=>createHash('sha256').update(s).digest('hex');
function cookieToken(req:Request){return req.headers.cookie?.split(';').map(s=>s.trim()).find(s=>s.startsWith('session='))?.slice(8)||'';}
export function createApp(db:DB,options:Options={}){
 const app=express();const origin=options.origin??'http://127.0.0.1:5174';const service=(options.serviceFactory??createBookingService)(db);
 if(options.production&&!origin.startsWith('https://'))throw new Error('Production APP_ORIGIN must be HTTPS');
 app.disable('x-powered-by');if(options.trustProxy)app.set('trust proxy',1);
 app.use((_req,res,next)=>{res.set({'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'"});next();});
 app.use('/api',(_req,res,next)=>{res.set('Cache-Control','no-store');next();});
 app.use(express.json({limit:'16kb'}));
 app.get('/health',(_req,res)=>{try{db.prepare('SELECT 1').get();res.json({status:'ok'});}catch{res.status(503).json({status:'unavailable'});}});
 app.use('/api',(req,res,next)=>{
  if(!['GET','HEAD','OPTIONS'].includes(req.method)&&req.get('origin')!==origin)return next(new HttpError(403,'ORIGIN_REJECTED'));
  const token=cookieToken(req);const session=token?db.prepare('SELECT s.userId,s.csrf,u.displayName FROM sessions s JOIN users u ON u.id=s.userId WHERE tokenHash=? AND expiresAt>?').get(hash(token),Date.now()):undefined;
  res.locals.session=session;next();
 });
 const attempts=new Map<string,{count:number;until:number}>();
 app.post('/api/session',(req,res,next)=>{try{
  const key=req.ip??'unknown';const now=Date.now();if(attempts.size>1000){for(const[k,v]of attempts)if(v.until<now)attempts.delete(k);if(attempts.size>1000)throw new HttpError(429,'RATE_LIMIT');}
  const attempt=attempts.get(key);if(attempt&&attempt.until>now&&attempt.count>=10)throw new HttpError(429,'RATE_LIMIT');
  attempts.set(key,{count:attempt&&attempt.until>now?attempt.count+1:1,until:attempt&&attempt.until>now?attempt.until:now+60000});
  const {userId,password}=req.body??{};if(typeof userId!=='string'||typeof password!=='string'||password.length>200)throw new HttpError(400,'INVALID_LOGIN');
  const user=db.prepare('SELECT * FROM users WHERE id=?').get(userId) as {id:string;displayName:string;passwordHash:string}|undefined;
  const [salt,expected]=user?.passwordHash.split(':')??['invalid-salt','00'.repeat(32)];const actual=scryptSync(password,salt,32);
  if(!timingSafeEqual(actual,Buffer.from(expected,'hex'))||!user)throw new HttpError(401,'INVALID_LOGIN');
  db.prepare('DELETE FROM sessions WHERE expiresAt<=?').run(now);const old=cookieToken(req);if(old)db.prepare('DELETE FROM sessions WHERE tokenHash=?').run(hash(old));
  const token=randomBytes(32).toString('hex'),csrf=randomBytes(24).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?,?,?)').run(hash(token),user.id,csrf,now+4*3600000);
  res.cookie('session',token,{httpOnly:true,sameSite:'lax',secure:!!options.production,path:'/',maxAge:4*3600000});res.json({user:{id:user.id,displayName:user.displayName},csrf});
 }catch(e){next(e);}});
 app.use('/api',(_req,res,next)=>{if(!res.locals.session)return next(new HttpError(401,'LOGIN_REQUIRED'));next();});
 app.get('/api/session',(_req,res)=>{const s=res.locals.session as Session;res.json({user:{id:s.userId,displayName:s.displayName},csrf:s.csrf});});
 app.use('/api',(req,res,next)=>{if(!['GET','HEAD','OPTIONS'].includes(req.method)&&req.get('x-csrf-token')!==(res.locals.session as Session).csrf)return next(new HttpError(403,'CSRF_REJECTED'));next();});
 app.delete('/api/session',(req,res)=>{db.prepare('DELETE FROM sessions WHERE tokenHash=?').run(hash(cookieToken(req)));res.clearCookie('session',{httpOnly:true,sameSite:'lax',secure:!!options.production,path:'/'});res.status(204).end();});
 app.get('/api/rooms',(_req,res)=>res.json(db.prepare('SELECT * FROM rooms ORDER BY id').all()));
 app.get('/api/bookings',(req,res,next)=>{try{if(req.query.roomId!==undefined&&typeof req.query.roomId!=='string')throw new HttpError(400,'INVALID_ROOM');res.json(service.list(req.query.roomId as string|undefined));}catch(e){next(e);}});
 app.post('/api/bookings',(req,res,next)=>{try{res.status(201).json(service.create(res.locals.session.userId,req.body));}catch(e){next(e);}});
 app.post('/api/bookings/:id/cancel',(req,res,next)=>{try{res.json(service.cancel(res.locals.session.userId,String(req.params.id)));}catch(e){next(e);}});
 app.use('/api',(_req,res)=>res.status(404).json({error:'NOT_FOUND'}));
 if(options.staticDir){app.use(express.static(resolve(options.staticDir)));app.get('/{*path}',(_req,res)=>res.sendFile(resolve(options.staticDir!,'index.html')));}
 app.use((err:unknown,_req:Request,res:Response,_next:NextFunction)=>{if(err instanceof HttpError)return void res.status(err.status).json({error:err.code});if((err as {type?:string}).type==='entity.parse.failed')return void res.status(400).json({error:'INVALID_JSON'});if((err as {type?:string}).type==='entity.too.large')return void res.status(413).json({error:'BODY_TOO_LARGE'});console.error('request failed:',(err as Error).name);res.status(500).json({error:'INTERNAL_ERROR'});});
 return app;
}
