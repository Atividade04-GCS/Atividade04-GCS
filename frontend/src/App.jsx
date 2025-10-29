import React, {useEffect, useState} from 'react';
import axios from 'axios';
export default function App(){
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  useEffect(()=>{ fetchTodos(); },[]);
  async function fetchTodos(){ const res = await axios.get('/api/todos'); setTodos(res.data); }
  async function add(){ if(!title) return; await axios.post('/api/todos',{title}); setTitle(''); fetchTodos(); }
  return (<div style={{padding:20,fontFamily:'Arial'}}><h1>Atividade04-GCS — Todos</h1>
    <div><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="novo todo"/><button onClick={add}>Adicionar</button></div>
    <ul>{todos.map(t=> <li key={t.id}>{t.title} — {t.done? '✓':'—'}</li>)}</ul>
  </div>);
}
