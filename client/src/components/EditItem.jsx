import React, { useEffect, useState } from 'react';
import API from '../api';
import { useParams, useNavigate } from 'react-router-dom';

const EditItem = () => {
  const {id} = useParams();
  const navigate = useNavigate();
  const [data,setData] = useState({title:'',description:'',category:'books',price:''});

  useEffect(()=>{
    const fetchItem = async()=>{
      const res = await API.get(`/items/${id}`);
      setData(res.data);
    };
    fetchItem();
  },[id]);

  const handleSubmit = async(e)=>{
    e.preventDefault();
    try{
      await API.put(`/items/${id}`,data);
      alert('Item updated');
      navigate('/');
    }catch(err){ alert(err.response.data.message); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={data.title} onChange={e=>setData({...data,title:e.target.value})}/>
      <input placeholder="Description" value={data.description} onChange={e=>setData({...data,description:e.target.value})}/>
      <select value={data.category} onChange={e=>setData({...data,category:e.target.value})}>
        <option value="books">Books</option>
        <option value="electronics">Electronics</option>
        <option value="essentials">Essentials</option>
      </select>
      <input placeholder="Price" type="number" value={data.price} onChange={e=>setData({...data,price:e.target.value})}/>
      <button type="submit">Update Item</button>
    </form>
  );
};

export default EditItem;
