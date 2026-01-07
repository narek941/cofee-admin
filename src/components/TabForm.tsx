import React, { useState, useEffect } from 'react';
import type { Tab, Category } from '../types';
import { fetchCategories } from '../lib/supabase-helpers';
import './Form.css';

interface TabFormProps {
  tab?: Tab;
  onSubmit: (tab: Partial<Tab>) => Promise<void>;
  onCancel: () => void;
}

const TabForm: React.FC<TabFormProps> = ({ tab, onSubmit, onCancel }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<Partial<Tab>>({
    label: tab?.label || '',
    category_id: tab?.category_id || '',
    display_order: tab?.display_order || 0,
    is_active: tab?.is_active ?? true,
  });

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit({
        ...formData,
        category_id: formData.category_id || undefined,
      });
    } catch (error) {
      alert('Failed to save tab');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label>Label *</label>
        <input
          type="text"
          value={formData.label || ''}
          onChange={(e) => setFormData({ ...formData, label: e.target.value })}
          required
          placeholder="All, Coffee, Tea, etc."
        />
      </div>

      <div className="form-group">
        <label>Category (optional - leave empty for "All")</label>
        <select
          value={formData.category_id || ''}
          onChange={(e) => setFormData({ ...formData, category_id: e.target.value || undefined })}
        >
          <option value="">None (All Products)</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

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
          {tab ? 'Update' : 'Create'} Tab
        </button>
      </div>
    </form>
  );
};

export default TabForm;

