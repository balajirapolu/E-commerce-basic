import { useEffect, useState } from "react";
import api from "../api";
import "./pages.css";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({
        name: "",
        price: "",
        description: "",
    });

    const fetchProducts = async () => {
        try {
            const res = await api.get("/products");
            setProducts(res.data);
        } catch (error) {
            console.error("Error fetching products:", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const createProduct = async () => {
        if (!form.name || !form.price || !form.description) {
            alert("Please fill in all fields");
            return;
        }
        try {
            const res = await api.post("/products", {
                ...form,
                price: form.price === "" ? "" : Number(form.price),
            });
            setProducts([...products, res.data]);
            setForm({ name: "", price: "", description: "" });
        } catch (error) {
            console.error("Error creating product:", error);
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await api.delete(`/products/${id}`);
                setProducts(products.filter((product) => product._id !== id));
            } catch (error) {
                console.error("Error deleting product:", error);
            }
        }
    };

    return (
        <div className="page-container">
            <h1 className="page-title">📦 Manage Products</h1>
            
            <div className="form-section">
                <h2 style={{ marginBottom: "15px", color: "#333" }}>Add New Product</h2>
                <div className="form-group">
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Product Name" 
                        value={form.name} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="number" 
                        name="price" 
                        placeholder="Price (₹)" 
                        value={form.price} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="text" 
                        name="description" 
                        placeholder="Description" 
                        value={form.description} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <button onClick={createProduct} className="btn-add">+ Add Product</button>
                </div>
            </div>

            <h2 style={{ marginBottom: "20px", color: "#333" }}>Products List ({products.length})</h2>
            {products.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">📦</div>
                    <p>No products yet. Add one to get started!</p>
                </div>
            ) : (
                <div className="items-grid">
                    {products.map((product) => (
                        <div key={product._id} className="item-card">
                            <h3>{product.name}</h3>
                            <div className="item-info">
                                <span className="item-label">💰 Price:</span>
                                <span className="item-value" style={{ fontSize: "18px", fontWeight: "600", color: "#764ba2" }}>
                                    ₹{product.price.toLocaleString()}
                                </span>
                            </div>
                            <div className="item-info">
                                <span className="item-label">📝 Description:</span>
                                <span className="item-value">{product.description}</span>
                            </div>
                            <button onClick={() => deleteProduct(product._id)} className="btn-delete">
                                🗑️ Delete Product
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}