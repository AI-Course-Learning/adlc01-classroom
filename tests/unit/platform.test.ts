import {describe,it,expect} from 'vitest';
import {parseInterval} from '../../labs/roombook/server/src/time';
import {initialGroups} from '../../labs/wheel/src/groups';
describe('provided platform smoke, không tính là test SV',()=>{
 it('fixture có đúng 5 groupId duy nhất',()=>expect(new Set(initialGroups.map(g=>g.id)).size).toBe(5));
 it('chuẩn hóa offset về UTC epoch ms',()=>expect(parseInterval('2026-12-05T09:00:00+07:00','2026-12-05T10:00:00+07:00')).toEqual({startAt:Date.parse('2026-12-05T02:00:00Z'),endAt:Date.parse('2026-12-05T03:00:00Z')}));
 it.each([['2026-12-05T09:00:00','2026-12-05T10:00:00+07:00'],['2026-12-05T07:30:00+07:00','2026-12-05T08:30:00+07:00'],['2026-12-05T09:15:00+07:00','2026-12-05T10:00:00+07:00'],['2026-12-05T10:00:00+07:00','2026-12-05T09:00:00+07:00']])('từ chối thời gian sai %s',(a,b)=>expect(()=>parseInterval(a,b)).toThrow());
});
