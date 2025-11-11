import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard({token}){
  const [data,setData]=useState({turnos:{assinados:0,pendentes:0}, pendencias:{abertas:0,resolvidas:0,criticas:0}});

  useEffect(()=>{ fetchData(); }, []);

  async function fetchData(){
    try{
      const turnos = await axios.get((import.meta.env.VITE_API_URL||'') + '/api/turnos');
      const pend = await axios.get((import.meta.env.VITE_API_URL||'') + '/api/pendencias');
      const assinados = turnos.data.filter(t=>t.assinado_por).length;
      const pendentes = turnos.data.length - assinados;
      const abertas = pend.data.filter(p=>p.status === 'Aberto').length;
      const resolvidas = pend.data.filter(p=>p.status === 'Resolvido').length;
      const criticas = pend.data.filter(p=>{ const d = new Date(p.data_criacao); const dias = Math.floor((new Date()-d)/(1000*3600*24)); return dias > 3; }).length;
      setData({turnos:{assinados,pendentes}, pendencias:{abertas,resolvidas,criticas}});
    }catch(e){ console.log(e); }
  }

  return (
    <div className="container">
      <div className="header card"><h2>SPS9_turno – Dashboard</h2></div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:12}}>
        <div className="card"><h3>Turnos Assinados</h3><p style={{fontSize:24}}>{data.turnos.assinados}</p></div>
        <div className="card"><h3>Pendências Abertas</h3><p style={{fontSize:24}}>{data.pendencias.abertas}</p></div>
        <div className="card"><h3>Pendências Críticas</h3><p style={{fontSize:24}}>{data.pendencias.criticas}</p></div>
      </div>
    </div>
  )
}
