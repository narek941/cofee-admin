import { useEffect, useState } from "react";
import {
  fetchProducts,
  deleteProduct,
  createProduct,
  updateProduct,
} from "../lib/supabase-helpers";
import type { Product } from "../types";
import Modal from "../components/Modal";
import ProductForm from "../components/ProductForm";
import "./ProductsPage.css";

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await fetchProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error loading products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (error) {
      alert("Failed to delete product");
    }
  };

  const handleCreate = () => {
    setEditingProduct(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (productData: Partial<Product>) => {
    try {
      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
      } else {
        await createProduct(productData);
      }
      setIsModalOpen(false);
      setEditingProduct(undefined);
      await loadProducts();
    } catch (error) {
      throw error;
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <h1>Products</h1>
        <button className="primary-button" onClick={handleCreate}>
          + Add Product
        </button>
      </div>
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  {product.image_url && (
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="product-thumb"
                    />
                  )}
                </td>
                <td>{product.name}</td>
                <td>{product.category_name || "-"}</td>
                <td>{product.price} ₽</td>
                <td>
                  <span
                    className={`status-badge ${
                      product.is_active ? "active" : "inactive"
                    }`}
                  >
                    {product.is_active ? "Active" : "Inactive"}
                  </span>
                  {product.is_featured && (
                    <span className="status-badge featured">Featured</span>
                  )}
                </td>
                <td>
                  <button
                    className="action-button"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-button delete"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && (
          <div className="empty-state">No products found</div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(undefined);
        }}
        title={editingProduct ? "Edit Product" : "Create Product"}
      >
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingProduct(undefined);
          }}
        />
      </Modal>
    </div>
  );
};

export default ProductsPage;
