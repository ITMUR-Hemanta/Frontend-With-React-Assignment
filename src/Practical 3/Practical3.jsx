
import React, { useEffect, useMemo, useState } from "react";
import "./Practical3.css";

const API_URL = "https://dummyjson.com/products?limit=100";
const STORAGE_KEY = "react_practical3_products";

const emptyForm = {
    title: "",
    price: "",
    category: "beauty",
    stock: "",
    thumbnail: "",
};

function Practical3() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [message, setMessage] = useState("");

    // Fetch products from REST API
    const fetchProducts = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Unable to fetch products from server.");
            }

            const data = await response.json();

            const savedProducts = localStorage.getItem(STORAGE_KEY);

            if (savedProducts) {
                setProducts(JSON.parse(savedProducts));
            } else {
                setProducts(data.products);
                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(data.products)
                );
            }
        } catch (err) {
            setError(err.message || "Something went wrong.");

            const savedProducts = localStorage.getItem(STORAGE_KEY);
            if (savedProducts) {
                setProducts(JSON.parse(savedProducts));
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Save products in Local Storage
    useEffect(() => {
        if (!loading) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        }
    }, [products, loading]);

    // Search and category filtering
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch = product.title
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesCategory =
                category === "all" || product.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [products, search, category]);

    const categories = [
        "all",
        ...new Set(products.map((product) => product.category)),
    ];

    const totalValue = products.reduce(
        (sum, product) => sum + product.price * product.stock,
        0
    );

    // Open Add Product form
    const openAddForm = () => {
        setEditingId(null);
        setForm(emptyForm);
        setShowForm(true);
    };

    // Open Edit Product form
    const openEditForm = (product) => {
        setEditingId(product.id);
        setForm({
            title: product.title,
            price: product.price,
            category: product.category,
            stock: product.stock,
            thumbnail: product.thumbnail || "",
        });
        setShowForm(true);
    };

    // Handle form input
    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Create and Update Product
    const handleSubmit = (event) => {
        event.preventDefault();

        if (!form.title.trim() || Number(form.price) <= 0 ||
            Number(form.stock) < 0) {
            setMessage("Please enter valid product details.");
            return;
        }

        if (editingId !== null) {
            setProducts((previous) =>
                previous.map((product) =>
                    product.id === editingId
                        ? {
                            ...product,
                            ...form,
                            price: Number(form.price),
                            stock: Number(form.stock),
                        }
                        : product
                )
            );

            setMessage("Product updated successfully!");
        } else {
            const newProduct = {
                id: Date.now(),
                ...form,
                price: Number(form.price),
                stock: Number(form.stock),
                rating: { rate: 0, count: 0 },
            };

            setProducts((previous) => [newProduct, ...previous]);
            setMessage("Product added successfully!");
        }

        setShowForm(false);
        setForm(emptyForm);
        setEditingId(null);
    };

    // Delete Product
    const deleteProduct = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        setProducts((previous) =>
            previous.filter((product) => product.id !== id)
        );

        setMessage("Product deleted successfully!");
    };

    return (
        <div className="pm-dashboard">
            <header className="pm-header">
                <div>
                    <span className="pm-eyebrow">UNIT 03 • REACT MINI PROJECT</span>
                    <h1>Product Management</h1>
                    <p>Manage your inventory with a modern React dashboard.</p>
                </div>

                <button className="pm-primary-btn" onClick={openAddForm}>
                    + Add Product
                </button>
            </header>

            {message && (
                <div className="pm-message">
                    {message}
                    <button onClick={() => setMessage("")}>×</button>
                </div>
            )}

            <section className="pm-stats">
                <div className="pm-stat-card">
                    <span>Total Products</span>
                    <strong>{products.length}</strong>
                    <small>Products in inventory</small>
                </div>

                <div className="pm-stat-card">
                    <span>Total Stock</span>
                    <strong>
                        {products.reduce(
                            (sum, product) => sum + Number(product.stock || 0),
                            0
                        )}
                    </strong>
                    <small>Units available</small>
                </div>

                <div className="pm-stat-card">
                    <span>Inventory Value</span>
                    <strong>${totalValue.toLocaleString("en-US", {
                        maximumFractionDigits: 2,
                    })}</strong>
                    <small>Estimated stock value</small>
                </div>

                <div className="pm-stat-card">
                    <span>Categories</span>
                    <strong>{categories.length - 1}</strong>
                    <small>Product categories</small>
                </div>
            </section>

            <section className="pm-products-section">
                <div className="pm-section-heading">
                    <div>
                        <h2>Inventory Overview</h2>
                        <p>Search, filter, edit and manage your products.</p>
                    </div>

                    <button
                        className="pm-refresh-btn"
                        onClick={() => {
                            localStorage.removeItem(STORAGE_KEY);
                            fetchProducts();
                        }}
                    >
                        ↻ Refresh API
                    </button>
                </div>

                <div className="pm-toolbar">
                    <input
                        type="search"
                        placeholder="Search products..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item === "all" ? "All Categories" : item}
                            </option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="pm-state">
                        <div className="pm-spinner"></div>
                        <h3>Loading Products...</h3>
                        <p>Connecting to the REST API.</p>
                    </div>
                ) : error && products.length === 0 ? (
                    <div className="pm-state pm-error">
                        <h3>Unable to Load Products</h3>
                        <p>{error}</p>
                        <button onClick={fetchProducts}>Try Again</button>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="pm-state">
                        <h3>No Products Found</h3>
                        <p>Try changing your search or category filter.</p>
                    </div>
                ) : (
                    <div className="pm-table-wrapper">
                        <table className="pm-table">
                            <thead>
                            <tr>
                                <th>PRODUCT</th>
                                <th>CATEGORY</th>
                                <th>PRICE</th>
                                <th>STOCK</th>
                                <th>STATUS</th>
                                <th>ACTIONS</th>
                            </tr>
                            </thead>

                            <tbody>
                            {filteredProducts.map((product) => (
                                <tr key={product.id}>
                                    <td>
                                        <div className="pm-product-info">
                                            <img
                                                src={
                                                    product.thumbnail ||
                                                    "https://placehold.co/60x60?text=Product"
                                                }
                                                alt={product.title}
                                            />
                                            <strong>{product.title}</strong>
                                        </div>
                                    </td>

                                    <td>
                      <span className="pm-category">
                        {product.category}
                      </span>
                                    </td>

                                    <td>${Number(product.price).toFixed(2)}</td>

                                    <td>{product.stock}</td>

                                    <td>
                      <span
                          className={
                              Number(product.stock) > 10
                                  ? "pm-status available"
                                  : "pm-status low"
                          }
                      >
                        {Number(product.stock) > 10
                            ? "In Stock"
                            : "Low Stock"}
                      </span>
                                    </td>

                                    <td>
                                        <div className="pm-actions">
                                            <button
                                                className="pm-edit"
                                                onClick={() => openEditForm(product)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="pm-delete"
                                                onClick={() => deleteProduct(product.id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="pm-footer">
                    Showing {filteredProducts.length} of {products.length} products
                </div>
            </section>

            {showForm && (
                <div className="pm-modal-overlay">
                    <form className="pm-form" onSubmit={handleSubmit}>
                        <div className="pm-form-heading">
                            <div>
                                <span className="pm-eyebrow">INVENTORY MANAGEMENT</span>
                                <h2>{editingId !== null ? "Edit Product" : "Add New Product"}</h2>
                            </div>

                            <button
                                type="button"
                                className="pm-close"
                                onClick={() => setShowForm(false)}
                            >
                                ×
                            </button>
                        </div>

                        <label>Product Name</label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter product name"
                            required
                        />

                        <label>Price ($)</label>
                        <input
                            name="price"
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={form.price}
                            onChange={handleChange}
                            placeholder="Enter price"
                            required
                        />

                        <label>Category</label>
                        <input
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            placeholder="Enter category"
                            required
                        />

                        <label>Stock Quantity</label>
                        <input
                            name="stock"
                            type="number"
                            min="0"
                            value={form.stock}
                            onChange={handleChange}
                            placeholder="Enter stock quantity"
                            required
                        />

                        <label>Image URL (optional)</label>
                        <input
                            name="thumbnail"
                            type="url"
                            value={form.thumbnail}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                        />

                        <div className="pm-form-actions">
                            <button
                                type="button"
                                className="pm-cancel-btn"
                                onClick={() => setShowForm(false)}
                            >
                                Cancel
                            </button>

                            <button type="submit" className="pm-primary-btn">
                                {editingId !== null ? "Save Changes" : "Add Product"}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

export default Practical3;
