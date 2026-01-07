import React, { useState, useEffect } from 'react';
import type { Product, Category } from '../types';
import { fetchCategories } from '../lib/supabase-helpers';
import './Form.css';

interface ProductFormProps {
  product?: Product;
  onSubmit: (product: Partial<Product>) => Promise<void>;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({ product, onSubmit, onCancel }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    name_hy: '',
    description: '',
    description_hy: '',
    price: 0,
    category_id: '',
    image_url: '',
    sizes: [],
    customizations: { milk: [], sugar: [], extras: [] },
    nutritional_info: {},
    composition: [],
    is_active: true,
    is_featured: false,
    stock_quantity: null,
  });

  useEffect(() => {
    loadCategories();
    if (product) {
      // Normalize sizes to always be objects
      const normalizedSizes = (product.sizes || []).map((size) => {
        if (typeof size === 'string') {
          return { label: size, volume: '', price: 0, price_difference: 0 };
        }
        return size;
      }) as Array<{ label: string; volume?: string; price: number; price_difference?: number }>;
      
      setFormData({
        ...product,
        sizes: normalizedSizes,
        customizations: product.customizations || { milk: [], sugar: [], extras: [] },
        nutritional_info: product.nutritional_info || {},
        composition: product.composition || [],
      });
    }
  }, [product]);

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
      await onSubmit(formData);
    } catch (error) {
      alert('Failed to save product');
    }
  };

  const handleSizeChange = (index: number, field: string, value: any) => {
    const sizes = [...(formData.sizes || [])];
    // Ensure sizes are always objects
    const normalizedSizes = sizes.map((size) => {
      if (typeof size === 'string') {
        return { label: size, volume: '', price: 0, price_difference: 0 };
      }
      return size;
    }) as Array<{ label: string; volume?: string; price: number; price_difference?: number }>;
    
    const sizeObj: { label: string; volume?: string; price: number; price_difference?: number } = { ...normalizedSizes[index] };
    if (field === 'label') sizeObj.label = value;
    else if (field === 'volume') sizeObj.volume = value;
    else if (field === 'price') sizeObj.price = value;
    else if (field === 'price_difference') sizeObj.price_difference = value;
    
    normalizedSizes[index] = sizeObj;
    setFormData({ ...formData, sizes: normalizedSizes });
  };

  const addSize = () => {
    const sizes = [...(formData.sizes || [])];
    const normalizedSizes = sizes.map((size) => {
      if (typeof size === 'string') {
        return { label: size, volume: '', price: 0, price_difference: 0 };
      }
      return size;
    }) as Array<{ label: string; volume?: string; price: number; price_difference?: number }>;
    
    normalizedSizes.push({ label: '', volume: '', price: 0, price_difference: 0 });
    setFormData({ ...formData, sizes: normalizedSizes });
  };

  const removeSize = (index: number) => {
    const sizes = [...(formData.sizes || [])];
    const normalizedSizes = sizes.map((size) => {
      if (typeof size === 'string') {
        return { label: size, volume: '', price: 0, price_difference: 0 };
      }
      return size;
    }) as Array<{ label: string; volume?: string; price: number; price_difference?: number }>;
    
    normalizedSizes.splice(index, 1);
    setFormData({ ...formData, sizes: normalizedSizes });
  };

  const handleNutritionalChange = (field: string, value: number) => {
    setFormData({
      ...formData,
      nutritional_info: {
        ...(formData.nutritional_info || {}),
        [field]: value,
      },
    });
  };

  const handleCompositionChange = (value: string) => {
    const items = value.split(',').map(item => item.trim()).filter(Boolean);
    setFormData({ ...formData, composition: items });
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
        <label>Description (Russian)</label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>

      <div className="form-group">
        <label>Description (Armenian)</label>
        <textarea
          value={formData.description_hy || ''}
          onChange={(e) => setFormData({ ...formData, description_hy: e.target.value })}
          rows={3}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Price (₽) *</label>
          <input
            type="number"
            value={formData.price || 0}
            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
            required
            min="0"
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            value={formData.category_id || ''}
            onChange={(e) => setFormData({ ...formData, category_id: e.target.value || undefined })}
          >
            <option value="">None</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label>Image URL</label>
        <input
          type="url"
          value={formData.image_url || ''}
          onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
          placeholder="https://..."
        />
      </div>

      <div className="form-group">
        <label>Sizes</label>
        {(() => {
          const sizes = formData.sizes || [];
          const normalizedSizes = sizes.map((size) => {
            if (typeof size === 'string') {
              return { label: size, volume: '', price: 0, price_difference: 0 };
            }
            return size;
          }) as Array<{ label: string; volume?: string; price: number; price_difference?: number }>;
          
          return normalizedSizes.map((sizeObj, index) => (
            <div key={index} className="size-row">
              <input
                type="text"
                placeholder="Label (e.g., M)"
                value={sizeObj.label || ''}
                onChange={(e) => handleSizeChange(index, 'label', e.target.value)}
              />
              <input
                type="text"
                placeholder="Volume (e.g., 350 мл)"
                value={sizeObj.volume || ''}
                onChange={(e) => handleSizeChange(index, 'volume', e.target.value)}
              />
              <input
                type="number"
                placeholder="Price"
                value={sizeObj.price || ''}
                onChange={(e) => handleSizeChange(index, 'price', parseInt(e.target.value) || 0)}
              />
              <input
                type="number"
                placeholder="Price Diff"
                value={sizeObj.price_difference || ''}
                onChange={(e) => handleSizeChange(index, 'price_difference', parseInt(e.target.value) || 0)}
              />
              <button type="button" onClick={() => removeSize(index)}>Remove</button>
            </div>
          ));
        })()}
        <button type="button" onClick={addSize} className="add-button">+ Add Size</button>
      </div>

      <div className="form-group">
        <label>Nutritional Info</label>
        <div className="form-row">
          <input
            type="number"
            placeholder="Caffeine (mg)"
            value={(formData.nutritional_info as any)?.caffeine || ''}
            onChange={(e) => handleNutritionalChange('caffeine', parseInt(e.target.value) || 0)}
          />
          <input
            type="number"
            placeholder="Calories"
            value={(formData.nutritional_info as any)?.calories || ''}
            onChange={(e) => handleNutritionalChange('calories', parseInt(e.target.value) || 0)}
          />
          <input
            type="number"
            placeholder="Proteins (g)"
            value={(formData.nutritional_info as any)?.proteins || ''}
            onChange={(e) => handleNutritionalChange('proteins', parseFloat(e.target.value) || 0)}
            step="0.1"
          />
          <input
            type="number"
            placeholder="Fats (g)"
            value={(formData.nutritional_info as any)?.fats || ''}
            onChange={(e) => handleNutritionalChange('fats', parseFloat(e.target.value) || 0)}
            step="0.1"
          />
          <input
            type="number"
            placeholder="Carbs (g)"
            value={(formData.nutritional_info as any)?.carbs || ''}
            onChange={(e) => handleNutritionalChange('carbs', parseFloat(e.target.value) || 0)}
            step="0.1"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Composition (comma-separated)</label>
        <input
          type="text"
          value={(formData.composition || []).join(', ')}
          onChange={(e) => handleCompositionChange(e.target.value)}
          placeholder="Молоко коровье, Эспрессо, Сахар"
        />
      </div>

      <div className="form-row">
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
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={formData.is_featured ?? false}
              onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
            />
            Featured
          </label>
        </div>
      </div>

      <div className="form-group">
        <label>Stock Quantity (leave empty for unlimited)</label>
        <input
          type="number"
          value={formData.stock_quantity || ''}
          onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value ? parseInt(e.target.value) : null })}
          min="0"
        />
      </div>

      <div className="form-actions">
        <button type="button" onClick={onCancel} className="secondary-button">
          Cancel
        </button>
        <button type="submit" className="primary-button">
          {product ? 'Update' : 'Create'} Product
        </button>
      </div>
    </form>
  );
};

export default ProductForm;

