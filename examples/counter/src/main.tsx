import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
function App(){const [count,setCount]=useState(0);return <main><p>ADLC01 / DEMO SLOT 1</p><h1>Bộ đếm có kiểm chứng</h1><output aria-live="polite">{count}</output><div><button onClick={()=>setCount(v=>v+1)}>Tăng 1</button><button onClick={()=>setCount(0)}>Đặt lại</button></div><p>Quan sát state → đọc diff → kiểm kết quả. Demo này không giải bài vòng quay.</p></main>}
createRoot(document.getElementById('root')!).render(<App/>);
