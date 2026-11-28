import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {initialGroups} from './groups';
import {chooseWinner} from './wheel';
import './style.css';
function App(){const [message,setMessage]=useState('Starter: logic quay đang để TODO cho Lab 1.');return <main><header><span>ADLC01 · LAB 01 / 02</span><h1>Ai sẽ là người<br/>kể câu chuyện tiếp theo?</h1><p>Vòng quay chọn nhóm thuyết trình. Hãy làm đúng trước khi làm đẹp.</p></header><section className="arena"><div className="pointer" aria-hidden="true">▼</div><div className="wheel" aria-label="Vòng quay mẫu chưa có logic">{initialGroups.map((g,i)=><span key={g.id} style={{transform:`rotate(${i*72}deg) translateY(-95px)`}}>{g.name}</span>)}<b>5<br/><small>NHÓM</small></b></div><button onClick={()=>{const g=chooseWinner(initialGroups);setMessage(g?`Đã chọn: ${g.name}`:'Chưa triển khai chooseWinner. Đọc đề Lab 1 và lập plan trước khi sửa.')}}>Quay chọn nhóm</button><p role="status">{message}</p></section><aside><h2>Danh sách mẫu</h2><ol>{initialGroups.map(g=><li key={g.id}>{g.name} <small>{g.id}</small></li>)}</ol><p>Slot 1: quay nhất quán. Slot 2: danh sách, lịch sử và context.</p></aside></main>}
createRoot(document.getElementById('root')!).render(<App/>);
