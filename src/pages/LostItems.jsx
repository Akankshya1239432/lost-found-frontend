import { useEffect, useState } from "react";
import { getLostItems } from "../services/api";
import ItemCard from "../components/ItemCard";

function LostItems() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getLostItems()
      .then(res => {
        console.log("DATA:", res.data); // debug
        setItems(res.data);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Lost Items</h2>

      {items.length === 0 ? (
        <p>No lost items found</p>
      ) : (
        items.map(item => (
          <ItemCard key={item.id} item={item} />
        ))
      )}
    </div>
  );
}

export default LostItems;