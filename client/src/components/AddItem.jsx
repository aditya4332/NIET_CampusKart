// import React, { useState } from 'react';
// import API from '../api';
// import { useNavigate } from 'react-router-dom';

// const AddItem = () => {
//   const [data,setData] = useState({title:'',description:'',category:'books',price:''});
//   const [images,setImages] = useState([]);
//   const navigate = useNavigate();

//   const handleSubmit = async(e)=>{
//     e.preventDefault();
//     const formData = new FormData();
//     for(const key in data) formData.append(key,data[key]);
//     for(const file of images) formData.append('images',file);

//     try{
//       await API.post('/items',formData);
//       alert('Item added');
//       navigate('/');
//     }catch(err){ alert(err.response.data.message); }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input placeholder="Title" onChange={e=>setData({...data,title:e.target.value})}/>
//       <input placeholder="Description" onChange={e=>setData({...data,description:e.target.value})}/>
//       <select onChange={e=>setData({...data,category:e.target.value})}>
//         <option value="books">Books</option>
//         <option value="electronics">Electronics</option>
//         <option value="essentials">Essentials</option>
//       </select>
//       <input placeholder="Price" type="number" onChange={e=>setData({...data,price:e.target.value})}/>
//       <input type="file" multiple onChange={e=>setImages(e.target.files)}/>
//       <button type="submit">Add Item</button>
//     </form>
//   );
// };

// export default AddItem;





import React, { useState } from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

const AddItem = () => {
  const [data, setData] = useState({
    title: '',
    description: '',
    category: 'books',
    price: '',
    contact: '',
    branch: '',   // new
    year: ''      // new
  });
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    for (const key in data) formData.append(key, data[key]);
    for (const file of images) formData.append('images', file);

    try {
      await API.post('/items', formData);
      alert('Item added');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || "Error adding item");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" onChange={e => setData({ ...data, title: e.target.value })} />
      <input placeholder="Description" onChange={e => setData({ ...data, description: e.target.value })} />
      
      <select onChange={e => setData({ ...data, category: e.target.value })}>
        <option value="books">Books</option>
        <option value="electronics">Electronics</option>
        <option value="essentials">Essentials</option>
      </select>
      
      <input placeholder="Price" type="number" onChange={e => setData({ ...data, price: e.target.value })} />
      <input placeholder="Contact Details (Phone/Email)" onChange={e => setData({ ...data, contact: e.target.value })} />

      {/* New Inputs */}
      <input placeholder="Branch (e.g., CSE, ECE)" onChange={e => setData({ ...data, branch: e.target.value })} />
      <input placeholder="Year (e.g., 2nd Year)" onChange={e => setData({ ...data, year: e.target.value })} />

      <input type="file" multiple onChange={e => setImages(e.target.files)} />
      <button type="submit">Add Item</button>
    </form>
  );
};

export default AddItem;
