import type {DB} from './db.js';
import type {Booking} from './transaction.js';
import {HttpError} from './errors.js';
export type BookingService={list:(roomId?:string)=>Booking[];create:(ownerId:string,body:unknown)=>Booking;cancel:(ownerId:string,id:string)=>Booking};
export type ServiceFactory=(db:DB)=>BookingService;
export const createBookingService:ServiceFactory=(_db)=>({
 list(_roomId){throw new HttpError(501,'TODO_US01_LIST');},
 create(_ownerId,_body){
  // TODO US-02: validate body, parseInterval, owner from session, call createAtomic.
  throw new HttpError(501,'TODO_US02_CREATE');
 },
 cancel(_ownerId,_id){
  // TODO US-03: transaction, 404/403, idempotent cancel. Keep DB unchanged on rejection.
  throw new HttpError(501,'TODO_US03_CANCEL');
 }
});
