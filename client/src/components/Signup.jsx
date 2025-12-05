import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [data, setData] = useState({ name:'', email:'', password:'', college:'' });
  const navigate = useNavigate();

  const handleSubmit = async (e)=>{
    e.preventDefault();
    try{
      const res = await API.post('/auth/signup', data);
      localStorage.setItem('token', res.data.token);
      alert('Signup successful');
      navigate('/');
    }catch(err){ alert(err.response.data.message); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input placeholder="Password" type="password" onChange={e=>setData({...data,password:e.target.value})}/>
      <input placeholder="Contact Details" onChange={e=>setData({...data,college:e.target.value})}/>
      <button type="submit">Signup</button>
    </form>
  );
};

export default Signup;
