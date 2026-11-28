import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {scryptSync,randomBytes} from 'node:crypto';
export type DB=DatabaseSync;
export function openDb(path:string):DB{
 if(path!==':memory:')mkdirSync(dirname(path),{recursive:true});
 const db=new DatabaseSync(path);db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000; PRAGMA journal_mode=WAL;');
 db.exec(`CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,displayName TEXT NOT NULL,passwordHash TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS rooms(id TEXT PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS bookings(id TEXT PRIMARY KEY,roomId TEXT NOT NULL REFERENCES rooms(id),ownerId TEXT NOT NULL REFERENCES users(id),startAt INTEGER NOT NULL,endAt INTEGER NOT NULL,status TEXT NOT NULL CHECK(status IN ('active','cancelled')),createdAt INTEGER NOT NULL,CHECK(startAt<endAt));
 CREATE INDEX IF NOT EXISTS booking_overlap ON bookings(roomId,status,startAt,endAt);
 CREATE TABLE IF NOT EXISTS sessions(tokenHash TEXT PRIMARY KEY,userId TEXT NOT NULL REFERENCES users(id),csrf TEXT NOT NULL,expiresAt INTEGER NOT NULL);`);
 return db;
}
export function seed(db:DB){
 for(const [id,name]of [['alice','Alice · nhóm A'],['bob','Bob · nhóm B']]){
 const salt=randomBytes(16).toString('hex');const hash=scryptSync('Classroom-Only-2026',salt,32).toString('hex');
 db.prepare('INSERT OR IGNORE INTO users VALUES(?,?,?)').run(id,name,`${salt}:${hash}`);}
 for(const [id,name]of [['room-a','Phòng A · 6 chỗ'],['room-b','Phòng B · 8 chỗ']])db.prepare('INSERT OR IGNORE INTO rooms VALUES(?,?)').run(id,name);
}
export function resetDemo(db:DB){db.exec('BEGIN IMMEDIATE; DELETE FROM sessions; DELETE FROM bookings; DELETE FROM rooms; DELETE FROM users; COMMIT;');seed(db);}
