import React,{useEffect,useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const Marketplace = () => {
  const [items,setItems] = useState([]);
  const [filter,setFilter] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const fetchItems = async()=>{
    const res = await API.get('/items');
    setItems(res.data);
  };

  const handleDelete = async(id)=>{
    try{
      await API.delete(`/items/${id}`);
      alert('Deleted');
      fetchItems();
    }catch(err){ alert(err.response.data.message); }
  };

  useEffect(()=>{ fetchItems(); },[]);

  return (
    <div>
      <h1>Niet College (Send & Buy items that you don’t use)</h1>

      <select onChange={e=>setFilter(e.target.value)}>
        <option value=''>All Categories</option>
        <option value='books'>Books</option>
        <option value='electronics'>Electronics</option>
        <option value='essentials'>Essentials</option>
      </select>

      <div style={{display:'flex',flexWrap:'wrap'}}>
        {items.filter(i=>!filter||i.category===filter).map(item=>(
          <div key={item._id} style={{border:'1px solid gray',padding:'10px',margin:'10px',width:'220px'}}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <p>₹{item.price}</p>
            <p>Category: {item.category}</p>
            <p>Seller: {item.sellerId.name} ({item.sellerId.college})</p>

            {/* ✅ New Fields */}
            <p>Contact: {item.contact}</p>
            <p>Branch: {item.branch}</p>
            <p>Year: {item.year}</p>

            {item.images.map((img,i)=><img key={i} src={img} width="180" alt="item"/>)}

            {token && item.sellerId._id===JSON.parse(atob(token.split('.')[1])).id &&
              <>
                <button onClick={()=>handleDelete(item._id)}>Delete</button>
                <button onClick={()=>navigate(`/edit-item/${item._id}`)}>Edit</button>
              </>
            }
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
