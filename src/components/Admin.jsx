import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Admin({token}){
  const [users,setUsers]=useState([]);
  const [msg,setMsg]=useState('');

  useEffect(()=>{ fetchUsers(); }, []);

  async function fetchUsers(){
    try{
      const resp = await axios.get((import.meta.env.VITE_API_URL||'') + '/api/admin/users', { headers: { Authorization: 'Bearer ' + token } });
      setUsers(resp.data);
    }catch(e){ setMsg('Erro ao carregar usuários'); }
  }

  async function changeRole(id, cargo){
    try{
      await axios.put((import.meta.env.VITE_API_URL||'') + '/api/admin/users/' + id + '/role', { cargo }, { headers: { Authorization: 'Bearer ' + token } });
      fetchUsers();
    }catch(e){ setMsg('Erro ao alterar cargo'); }
  }

  async function delUser(id){
    if (!confirm('Excluir usuário?')) return;
    try{ await axios.delete((import.meta.env.VITE_API_URL||'') + '/api/admin/users/' + id, { headers: { Authorization: 'Bearer ' + token } }); fetchUsers(); }catch(e){ setMsg('Erro ao excluir'); }
  }

  return (
    <div style={{marginTop:20}} className="container">
      <div className="card"><h3>Admin - Usuários</h3>
        {msg && <div style={{color:'red'}}>{msg}</div>}
        <table style={{width:'100%',marginTop:8}}>
          <thead><tr><th>ID</th><th>Nome</th><th>Email</th><th>Cargo</th><th>Ações</th></tr></thead>
          <tbody>
            {users.map(u=> (<tr key={u.id}><td>{u.id}</td><td>{u.nome}</td><td>{u.email}</td><td>{u.cargo}</td>
              <td>
                <button className="btn" onClick={()=>changeRole(u.id, u.cargo==='Admin'?'Operador':'Admin')}>Toggle Admin</button>
                &nbsp;
                <button style={{background:'#e53935',color:'#fff'}} onClick={()=>delUser(u.id)}>Excluir</button>
              </td></tr>))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
