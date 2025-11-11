import React, { useState } from 'react'
import Dashboard from './components/Dashboard'
import Login from './components/Login'
import Admin from './components/Admin'

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('sps9_token')||null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('sps9_user')||'null'));

  if (!token) return <Login onLogin={(t,u)=>{ setToken(t); setUser(u); localStorage.setItem('sps9_token', t); localStorage.setItem('sps9_user', JSON.stringify(u)); }} />;
  return (
    <div>
      <Dashboard token={token} />
      {user && (user.cargo==='Admin' || user.cargo==='Supervisor') && <Admin token={token} />}
    </div>
  )
}
