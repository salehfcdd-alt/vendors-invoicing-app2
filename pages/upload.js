
import { useState } from 'react'
export default function Upload(){
  const [msg, setMsg] = useState('');
  async function handle(e){
    e.preventDefault();
    const f = e.target.file.files[0];
    const fd = new FormData();
    fd.append('file', f);
    setMsg('در حال آپلود...');
    const res = await fetch('/api/import-excel', { method: 'POST', body: fd });
    const data = await res.json();
    setMsg(JSON.stringify(data));
  }
  return (
    <div dir='rtl' style={{padding:20,fontFamily:'Tahoma'}}>
      <h1>آپلود فایل اکسل</h1>
      <form onSubmit={handle}>
        <input name='file' type='file' accept='.xlsx,.xls' />
        <button type='submit'>آپلود و واردکردن</button>
      </form>
      <div style={{marginTop:10}}>پیام: {msg}</div>
    </div>
  )
}
