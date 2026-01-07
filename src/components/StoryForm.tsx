import React, { useState } from 'react';
import type { Story } from '../types';
import './Form.css';

interface StoryFormProps {
  story?: Story;
  onSubmit: (story: Partial<Story>) => Promise<void>;
  onCancel: () => void;
}

const StoryForm: React.FC<StoryFormProps> = ({ story, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Story>>({
    title: story?.title || '',
    image_url: story?.image_url || '',
    link_url: story?.link_url || '',
    is_active: story?.is_active ?? true,
    display_order: story?.display_order || 0,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await onSubmit(formData);
    } catch (error) {
      alert('Failed to save story');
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
        <label>Link URL (optional)</label>
        <input
          type="url"
          value={formData.link_url || ''}
          onChange={(e) => setFormData({ ...formData, link_url: e.target.value || undefined })}
          placeholder="https://..."
        />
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
          {story ? 'Update' : 'Create'} Story
        </button>
      </div>
    </form>
  );
};

export default StoryForm;

