import {useState} from "react";
import {addItem} from "../services/api";

function ItemForm(){

  const [item,setItem] = useState({
    itemName:"",
    description:"",
    location:"",
    type:"",
    category:"",
    contact:""
  });

  const handleChange = (e)=>{
    setItem({...item,[e.target.name]:e.target.value});
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    await addItem(item);
    alert("Item reported successfully");
  }

  return(
    <form onSubmit={handleSubmit}>
      <input name="itemName" placeholder="Item Name" onChange={handleChange}/>
      <input name="description" placeholder="Description" onChange={handleChange}/>
      <input name="location" placeholder="Location" onChange={handleChange}/>
      <input name="type" placeholder="LOST / FOUND" onChange={handleChange}/>
      <input name="category" placeholder="Category" onChange={handleChange}/>
      <input name="contact" placeholder="Contact" onChange={handleChange}/>
      <button type="submit">Submit</button>
    </form>
  );
}

export default ItemForm;