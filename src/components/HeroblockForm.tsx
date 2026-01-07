import React, { useState, useEffect } from 'react';
import type { Heroblock, Category, Product } from '../types';
import { fetchCategories, fetchProducts } from '../lib/supabase-helpers';
import './Form.css';

interface HeroblockFormProps {
  heroblock?: Heroblock;
  onSubmit: (heroblock: Partial<Heroblock>) => Promise<void>;
  onCancel: () => void;
}

const HeroblockForm: React.FC<HeroblockFormProps> = ({ heroblock, onSubmit, onCancel }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [formData, setFormData] = useState<Partial<Heroblock>>({
    title: heroblock?.title || '',
    description: heroblock?.description || '',
    image_url: heroblock?.image_url || '',
    link_url: heroblock?.link_url || '',
    link_type: heroblock?.link_type || 'none',
    link_target_id: heroblock?.link_target_id || '',
    is_active: heroblock?.is_active ?? true,
    display_order: heroblock?.display_order || 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [cats, prods] = await Promise.all([fetchCategories(), fetchProducts()]);
      setCategories(cats);
      setProducts(prods);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        link_target_id: formData.link_type === 'none' ? undefined : formData.link_target_id,
      };
      await onSubmit(submitData);
    } catch (error) {
      alert('Failed to save heroblock');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label>Title *</label>
        <input
          type="text"
          value={formData.title || ''}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label>Description</label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>

      <div className="form-group">
        <label>Image URL *</label>
        <input
          type="url"
          value={formData.image_url || ''}
          onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
          required
          placeholder="https://..."
        />
      </div>

      <div className="form-group">
        <label>Link Type</label>
        <select
          value={formData.link_type || 'none'}
          onChange={(e) => setFormData({ ...formData, link_type: e.target.value as any, link_target_id: '' })}
        >
          <option value="none">None</option>
          <option value="category">Category</option>
          <option value="product">Product</option>
          <option value="url">URL</option>
        </select>
      </div>

      {formData.link_type === 'category' && (
        <div className="form-group">
          <label>Category</label>
          <select
            value={formData.link_target_id || ''}
            onChange={(e) => setFormData({ ...formData, link_target_id: e.target.value })}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {formData.link_type === 'product' && (
        <div className="form-group">
          <label>Product</label>
          <select
            value={formData.link_target_id || ''}
            onChange={(e) => setFormData({ ...formData, link_target_id: e.target.value })}
          >
            <option value="">Select Product</option>
            {products.map((prod) => (
              <option key={prod.id} value={prod.id}>
                {prod.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {formData.link_type === 'url' && (
        <div className="form-group">
          <label>Link URL</label>
          <input
            type="url"
            value={formData.link_url || ''}
            onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
            placeholder="https://..."
          />
        </div>
      )}

      <div className="form-row">
        <div className="form-group">
          <label>Display Order</label>
          <input
            type="number"
            value={formData.display_order || 0}
            onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
            min="0"
          />
        </div>
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={formData.is_active ?? true}
              onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
            />
            Active
          </label>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="secondary-button">
          Cancel
        </button>
        <button type="submit" className="primary-button">
          {heroblock ? 'Update' : 'Create'} Heroblock
        </button>
      </div>
    </form>
  );
};

export default HeroblockForm;

