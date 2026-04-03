import { useEffect, useState } from "react";
import { getItems, deleteItem, claimItem } from "../services/api";
import ItemCard from "../components/ItemCard";

function Home() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  // 🔍 FETCH + SEARCH
  useEffect(() => {
    getItems()
      .then((res) => {
        if (search) {
          const filtered = res.data.filter(item =>
            item.itemName.toLowerCase().includes(search.toLowerCase())
          );
          setItems(filtered);
        } else {
          setItems(res.data);
        }
      })
      .catch((err) => {
        console.error("Error:", err);
        setItems([]);
      });
  }, [search]);

  // 🗑️ DELETE
  const handleDelete = (id) => {
    deleteItem(id).then(() => {
      setItems(prev => prev.filter(item => item.id !== id));
    });
  };

  // 👤 CLAIM
  const handleClaim = (id) => {
    const name = prompt("Enter your name:");
    if (name) {
      claimItem(id, name).then(() => {
        alert("Item claimed!");
        getItems().then(res => setItems(res.data));
      });
    }
  };

  return (
    <div>
      <h1>Campus Lost & Found</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* ITEMS */}
      {items.length > 0 ? (
        items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onDelete={handleDelete}
            onClaim={handleClaim}
          />
        ))
      ) : (
        <p>No items found</p>
      )}
    </div>
  );
}

export default Home;