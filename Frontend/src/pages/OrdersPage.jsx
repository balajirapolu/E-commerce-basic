import { useEffect, useState } from "react";
import api from "../api";
import "./pages.css";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [form, setForm] = useState({
        customerName: "",
        product: "",
        quantity: "",
    });

    const fetchOrders = async () => {
        try {
            const res = await api.get("/orders");
            setOrders(res.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const createOrder = async () => {
        if (!form.customerName || !form.product || !form.quantity) {
            alert("Please fill in all fields");
            return;
        }
        try {
            const res = await api.post("/orders", {
                ...form,
                quantity: form.quantity === "" ? "" : Number(form.quantity),
            });
            setOrders([...orders, res.data]);
            setForm({ customerName: "", product: "", quantity: "" });
        } catch (error) {
            console.error("Error creating order:", error);
        }
    };

    const deleteOrder = async (id) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            try {
                await api.delete(`/orders/${id}`);
                setOrders(orders.filter((order) => order._id !== id));
            } catch (error) {
                console.error("Error deleting order:", error);
            }
        }
    };

    return (
        <div className="page-container">
            <h1 className="page-title">📋 Manage Orders</h1>
            
            <div className="form-section">
                <h2 style={{ marginBottom: "15px", color: "#333" }}>Create New Order</h2>
                <div className="form-group">
                    <input 
                        type="text" 
                        name="customerName" 
                        placeholder="Customer Name" 
                        value={form.customerName} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="text" 
                        name="product" 
                        placeholder="Product Name" 
                        value={form.product} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="number" 
                        name="quantity" 
                        placeholder="Quantity" 
                        value={form.quantity} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <button onClick={createOrder} className="btn-add">+ Create Order</button>
                </div>
            </div>

            <h2 style={{ marginBottom: "20px", color: "#333" }}>Orders List ({orders.length})</h2>
            {orders.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📋</div>
                    <p>No orders yet. Create one to get started!</p>
                </div>
            ) : (
                <div className="items-grid">
                    {orders.map((order) => (
                        <div key={order._id} className="item-card">
                            <h3>📦 {order.customerName}</h3>
                            <div className="item-info">
                                <span className="item-label">🛍️ Product:</span>
                                <span className="item-value">{order.product}</span>
                            </div>
                            <div className="item-info">
                                <span className="item-label">📊 Quantity:</span>
                                <span className="item-value" style={{ fontSize: "18px", fontWeight: "600", color: "#764ba2" }}>
                                    {order.quantity}x
                                </span>
                            </div>
                            <button onClick={() => deleteOrder(order._id)} className="btn-delete">
                                🗑️ Delete Order
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}