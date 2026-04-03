import {useEffect,useState} from "react";
import {getFoundItems} from "../services/api";
import ItemCard from "../components/ItemCard";

function FoundItems(){

  const [items,setItems] = useState([]);

  useEffect(()=>{
    getFoundItems().then(res=>setItems(res.data));
  },[]);

  return(
    <div>
      <h2>Found Items</h2>
      {items.map(item => (
        <ItemCard key={item.id} item={item}/>
      ))}
    </div>
  );
}

export default FoundItems;