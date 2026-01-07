import { useEffect, useState } from "react";
import {
  fetchStories,
  deleteStory,
  createStory,
  updateStory,
} from "../lib/supabase-helpers";
import type { Story } from "../types";
import Modal from "../components/Modal";
import StoryForm from "../components/StoryForm";
import "./StoriesPage.css";

const StoriesPage = () => {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStory, setEditingStory] = useState<Story | undefined>();

  useEffect(() => {
    loadStories();
  }, []);

  const loadStories = async () => {
    try {
      const data = await fetchStories();
      setStories(data);
    } catch (error) {
      console.error("Error loading stories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this story?")) return;
    try {
      await deleteStory(id);
      await loadStories();
    } catch (error) {
      alert("Failed to delete story");
    }
  };

  const handleCreate = () => {
    setEditingStory(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (story: Story) => {
    setEditingStory(story);
    setIsModalOpen(true);
  };

  const handleSubmit = async (storyData: Partial<Story>) => {
    try {
      if (editingStory) {
        await updateStory(editingStory.id, storyData);
      } else {
        await createStory(storyData);
      }
      setIsModalOpen(false);
      setEditingStory(undefined);
      await loadStories();
    } catch (error) {
      throw error;
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="stories-page">
      <div className="page-header">
        <h1>Stories</h1>
        <button className="primary-button" onClick={handleCreate}>
          + Add Story
        </button>
      </div>
      <div className="stories-grid">
        {stories.map((story) => (
          <div key={story.id} className="story-card">
            {story.image_url && (
              <img
                src={story.image_url}
                alt={story.title}
                className="story-image"
              />
            )}
            <div className="story-content">
              <h3 className="story-title">{story.title}</h3>
              {story.link_url && (
                <p className="story-link">
                  <a
                    href={story.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {story.link_url}
                  </a>
                </p>
              )}
              <div className="story-meta">
                <span
                  className={`status-badge ${
                    story.is_active ? "active" : "inactive"
                  }`}
                >
                  {story.is_active ? "Active" : "Inactive"}
                </span>
                <span className="story-order">
                  Order: {story.display_order || 0}
                </span>
              </div>
              <div className="story-actions">
                <button
                  className="action-button"
                  onClick={() => handleEdit(story)}
                >
                  Edit
                </button>
                <button
                  className="action-button delete"
                  onClick={() => handleDelete(story.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {stories.length === 0 && (
          <div className="empty-state">No stories found</div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingStory(undefined);
        }}
        title={editingStory ? "Edit Story" : "Create Story"}
      >
        <StoryForm
          story={editingStory}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingStory(undefined);
          }}
        />
      </Modal>
    </div>
  );
};

export default StoriesPage;
