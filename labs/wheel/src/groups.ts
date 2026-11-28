export type Group={id:string;name:string};
export const initialGroups:Group[]=Array.from({length:5},(_,i)=>({id:`group-${i+1}`,name:`Nhóm ${i+1}`}));
