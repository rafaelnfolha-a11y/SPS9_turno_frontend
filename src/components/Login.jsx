import React, { useState } from 'react';
import axios from 'axios';

export default function Login({onLogin}){
  const [email,setEmail]=useState('');
  const [senha,setSenha]=useState('');
  const [msg,setMsg]=useState('');

  async function submit(e){
    e.preventDefault();
    try{
      const resp = await axios.post((import.meta.env.VITE_API_URL||'') + '/api/usuarios/login', { email: email, senha: senha });
      const { token, user } = resp.data;
      onLogin(token, user);
    }catch(err){ setMsg(err.response?.data?.error || err.message); }
  }

  return (
    <div style={{maxWidth:360,margin:'60px auto'}} className="card">
      <h3>Login SPS9_turno</h3>
      <form onSubmit={submit}>
        <div style={{marginBottom:8}}><input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div style={{marginBottom:8}}><input type="password" className="input" placeholder="Senha" value={senha} onChange={e=>setSenha(e.target.value)} /></div>
        <div style={{textAlign:'right'}}><button className="btn" type="submit">Entrar</button></div>
        <div style={{color:'red',marginTop:8}}>{msg}</div>
      </form>
    </div>
  )
}
