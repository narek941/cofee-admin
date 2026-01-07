import React, { useState } from 'react';
import type { Category } from '../types';
import './Form.css';

interface CategoryFormProps {
  category?: Category;
  onSubmit: (category: Partial<Category>) => Promise<void>;
  onCancel: () => void;
}

const CategoryForm: React.FC<CategoryFormProps> = ({ category, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Category>>({
    name: category?.name || '',
    name_hy: category?.name_hy || '',
    icon: category?.icon || '',
    display_order: category?.display_order || 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
    } catch (error) {
      alert('Failed to save category');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-group">
        <label>Name (Russian) *</label>
        <input
          type="text"
          value={formData.name || ''}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label>Name (Armenian)</label>
        <input
          type="text"
          value={formData.name_hy || ''}
          onChange={(e) => setFormData({ ...formData, name_hy: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Icon (emoji or text)</label>
        <input
          type="text"
          value={formData.icon || ''}
          onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
          placeholder="☕"
        />
      </div>

      <div className="form-group">
        <label>Display Order</label>
        <input
          type="number"
          value={formData.display_order || 0}
          onChange={(e) => setFormData({ ...formData, display_order: parseInt(e.target.value) || 0 })}
          min="0"
        />
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="secondary-button">
          Cancel
        </button>
        <button type="submit" className="primary-button">
          {category ? 'Update' : 'Create'} Category
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;

