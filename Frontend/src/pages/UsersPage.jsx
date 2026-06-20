import { useEffect, useState } from "react";
import api from "../api";
import "./pages.css";

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        phone: "",
    });

    const fetchUsers = async () => {
        try {
            const res = await api.get("/users");
            setUsers(res.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const createUser = async () => {
        if (!form.name || !form.email || !form.phone || !form.address) {
            alert("Please fill in all fields");
            return;
        }
        try {
            const res = await api.post("/users", form);
            setUsers([...users, res.data]);
            setForm({ name: "", email: "", address: "", phone: "" });
        } catch (error) {
            console.error("Error creating user:", error);
        }
    };

    const deleteUser = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                await api.delete(`/users/${id}`);
                setUsers(users.filter(user => user._id !== id));
            } catch (error) {
                console.error("Error deleting user:", error);
            }
        }
    };

    return (
        <div className="page-container">
            <h1 className="page-title">👥 Manage Users</h1>
            
            <div className="form-section">
                <h2 style={{ marginBottom: "15px", color: "#333" }}>Add New User</h2>
                <div className="form-group">
                    <input 
                        type="text" 
                        name="name" 
                        placeholder="Full Name" 
                        value={form.name} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="email" 
                        name="email" 
                        placeholder="Email Address" 
                        value={form.email} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="tel" 
                        name="phone" 
                        placeholder="Phone Number" 
                        value={form.phone} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <input 
                        type="text" 
                        name="address" 
                        placeholder="Address" 
                        value={form.address} 
                        onChange={handleChange}
                        className="form-input"
                    />
                    <button onClick={createUser} className="btn-add">+ Add User</button>
                </div>
            </div>

            <h2 style={{ marginBottom: "20px", color: "#333" }}>Users List ({users.length})</h2>
            {users.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">👤</div>
                    <p>No users yet. Add one to get started!</p>
                </div>
            ) : (
                <div className="items-grid">
                    {users.map((user) => (
                        <div key={user._id} className="item-card">
                            <h3>{user.name}</h3>
                            <div className="item-info">
                                <span className="item-label">📧 Email:</span>
                                <span className="item-value">{user.email}</span>
                            </div>
                            <div className="item-info">
                                <span className="item-label">📞 Phone:</span>
                                <span className="item-value">{user.phone}</span>
                            </div>
                            <div className="item-info">
                                <span className="item-label">📍 Address:</span>
                                <span className="item-value">{user.address}</span>
                            </div>
                            <button onClick={() => deleteUser(user._id)} className="btn-delete">
                                🗑️ Delete User
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

