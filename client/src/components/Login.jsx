import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [data,setData] = useState({email:'',password:''});
  const navigate = useNavigate();

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      const res = await API.post('/auth/login',data);
      localStorage.setItem('token',res.data.token);
      alert('Login successful');
      navigate('/marketplace');
    }catch(err){ alert(err.response.data.message); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
