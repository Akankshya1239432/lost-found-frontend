import axios from "axios";

/* =========================
   ITEM API
========================= */
const ITEM_API = axios.create({
  baseURL: "http://localhost:8080/api/items"
});

// GET all items
export const getItems = () => ITEM_API.get("");

// GET LOST items
export const getLostItems = () => ITEM_API.get("/type/LOST");

// GET FOUND items
export const getFoundItems = () => ITEM_API.get("/type/FOUND");

// ADD item
export const addItem = (data) => ITEM_API.post("", data);

// 🔥 DELETE (UPDATED)
export const deleteItem = (id, role) =>
  ITEM_API.delete(`/${id}`, {
    params: { role }
  });

// 🔥 CLAIM (UPDATED)
export const claimItem = (id, name, role) =>
  ITEM_API.put(`/claim/${id}`, null, {
    params: { name, role }
  });


/* =========================
   AUTH API
========================= */
const AUTH_API = axios.create({
  baseURL: "http://localhost:8080/api/auth"
});

// LOGIN
export const loginUser = (data) =>
  AUTH_API.post("/login", data);

// REGISTER
export const registerUser = (data) =>
  AUTH_API.post("/register", data);

export default ITEM_API;