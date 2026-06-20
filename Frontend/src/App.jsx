import { useState } from "react";
import UsersPage from "./pages/UsersPage";
import ProductsPage from "./pages/ProductsPage";
import OrdersPage from "./pages/OrdersPage";
import "./App.css";

export default function App(){
  const [page, setPage] = useState("users");
  
  return(
    <div className="app-container">
      <div className="navbar">
        <button 
          className={`nav-button ${page === "users" ? "active" : ""}`}
          onClick={() => setPage("users")}
        >
          👥 Users
        </button>
        <button 
          className={`nav-button ${page === "products" ? "active" : ""}`}
          onClick={() => setPage("products")}
        >
          📦 Products
        </button>
        <button 
          className={`nav-button ${page === "orders" ? "active" : ""}`}
          onClick={() => setPage("orders")}
        >
          📋 Orders
        </button>
      </div>
      
      <div className="content">
        {page === "users" && <UsersPage />}
        {page === "products" && <ProductsPage />}
        {page === "orders" && <OrdersPage />}
      </div>
    </div>
  )
}