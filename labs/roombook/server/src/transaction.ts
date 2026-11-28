import {randomUUID} from 'node:crypto';
import type {DB} from './db.js';
import {HttpError} from './errors.js';
export type Booking={id:string;roomId:string;ownerId:string;startAt:number;endAt:number;status:'active'|'cancelled';createdAt:number};
export function transaction<T>(db:DB,body:()=>T):T{
 // Synchronous body: BEGIN IMMEDIATE reserves the writer before the overlap read.
 try{db.exec('BEGIN IMMEDIATE');}catch(e){throw mapBusy(e);}
 try{const result=body();db.exec('COMMIT');return result;}catch(e){if(db.isTransaction)db.exec('ROLLBACK');throw mapBusy(e);}
}
function mapBusy(e:unknown){const code=String((e as {code?:string}).code??'');const msg=String((e as Error).message??'');
 return code.includes('BUSY')||msg.includes('database is locked')?new HttpError(503,'DB_BUSY_RETRY'):e;}
export function createAtomic(db:DB,input:Pick<Booking,'roomId'|'ownerId'|'startAt'|'endAt'>):Booking{
 return transaction(db,()=>{
  if(!db.prepare('SELECT id FROM rooms WHERE id=?').get(input.roomId))throw new HttpError(400,'INVALID_ROOM');
  const conflict=db.prepare("SELECT id FROM bookings WHERE roomId=? AND status='active' AND startAt<? AND endAt>? LIMIT 1").get(input.roomId,input.endAt,input.startAt);
  if(conflict)throw new HttpError(409,'BOOKING_CONFLICT');
  const booking:Booking={id:randomUUID(),...input,status:'active',createdAt:Date.now()};
  db.prepare('INSERT INTO bookings VALUES(?,?,?,?,?,?,?)').run(booking.id,booking.roomId,booking.ownerId,booking.startAt,booking.endAt,booking.status,booking.createdAt);
  return booking;
 });
}
