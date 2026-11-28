import {HttpError} from './errors.js';
export function parseInterval(start:unknown,end:unknown):{startAt:number;endAt:number}{
 const parse=(v:unknown)=>{if(typeof v!=='string'||!/^2026-12-05T\d{2}:\d{2}:00(?:\.000)?(?:Z|[+-]\d{2}:\d{2})$/.test(v))throw new HttpError(400,'INVALID_TIMESTAMP');
 const n=Date.parse(v);if(!Number.isSafeInteger(n))throw new HttpError(400,'INVALID_TIMESTAMP');return n;};
 const startAt=parse(start),endAt=parse(end);const open=Date.parse('2026-12-05T08:00:00+07:00'),close=Date.parse('2026-12-05T18:00:00+07:00');
 const duration=endAt-startAt;
 if(startAt<open||endAt>close||startAt%1800000!==0||endAt%1800000!==0||duration<1800000||duration>7200000)throw new HttpError(400,'INVALID_INTERVAL');
 return {startAt,endAt};
}
export function overlaps(a:number,b:number,c:number,d:number){return a<d&&b>c;}
