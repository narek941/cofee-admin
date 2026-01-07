import { useEffect, useState } from "react";
import { fetchHeroblocks, deleteHeroblock, createHeroblock, updateHeroblock } from "../lib/supabase-helpers";
import type { Heroblock } from "../types";
import Modal from "../components/Modal";
import HeroblockForm from "../components/HeroblockForm";
import "./HeroblocksPage.css";

const HeroblocksPage = () => {
  const [heroblocks, setHeroblocks] = useState<Heroblock[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHeroblock, setEditingHeroblock] = useState<Heroblock | undefined>();

  useEffect(() => {
    loadHeroblocks();
  }, []);

  const loadHeroblocks = async () => {
    try {
      const data = await fetchHeroblocks();
      setHeroblocks(data);
    } catch (error) {
      console.error("Error loading heroblocks:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this heroblock?")) return;
    try {
      await deleteHeroblock(id);
      await loadHeroblocks();
    } catch (error) {
      alert("Failed to delete heroblock");
    }
  };

  const handleCreate = () => {
    setEditingHeroblock(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (heroblock: Heroblock) => {
    setEditingHeroblock(heroblock);
    setIsModalOpen(true);
  };

  const handleSubmit = async (heroblockData: Partial<Heroblock>) => {
    try {
      if (editingHeroblock) {
        await updateHeroblock(editingHeroblock.id, heroblockData);
      } else {
        await createHeroblock(heroblockData);
      }
      setIsModalOpen(false);
      setEditingHeroblock(undefined);
      await loadHeroblocks();
    } catch (error) {
      throw error;
    }
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="heroblocks-page">
      <div className="page-header">
        <h1>Heroblocks</h1>
        <button className="primary-button" onClick={handleCreate}>+ Add Heroblock</button>
      </div>
      <div className="heroblocks-grid">
        {heroblocks.map((heroblock) => (
          <div key={heroblock.id} className="heroblock-card">
            {heroblock.image_url && (
              <img
                src={heroblock.image_url}
                alt={heroblock.title}
                className="heroblock-image"
              />
            )}
            <div className="heroblock-content">
              <h3 className="heroblock-title">{heroblock.title}</h3>
              {heroblock.description && (
                <p className="heroblock-description">{heroblock.description}</p>
              )}
              {heroblock.link_type && heroblock.link_type !== 'none' && (
                <p className="heroblock-link">
                  Link: {heroblock.link_type} {heroblock.link_target_id ? `(${heroblock.link_target_id})` : ''}
                </p>
              )}
              {heroblock.link_url && (
                <p className="heroblock-link">
                  <a
                    href={heroblock.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {heroblock.link_url}
                  </a>
                </p>
              )}
              <div className="heroblock-meta">
                <span
                  className={`status-badge ${
                    heroblock.is_active ? "active" : "inactive"
                  }`}
                >
                  {heroblock.is_active ? "Active" : "Inactive"}
                </span>
                <span className="heroblock-order">
                  Order: {heroblock.display_order || 0}
                </span>
              </div>
              <div className="heroblock-actions">
                <button className="action-button" onClick={() => handleEdit(heroblock)}>Edit</button>
                <button
                  className="action-button delete"
                  onClick={() => handleDelete(heroblock.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {heroblocks.length === 0 && (
          <div className="empty-state">No heroblocks found</div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingHeroblock(undefined);
        }}
        title={editingHeroblock ? "Edit Heroblock" : "Create Heroblock"}
      >
        <HeroblockForm
          heroblock={editingHeroblock}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingHeroblock(undefined);
          }}
        />
      </Modal>
    </div>
  );
};

export default HeroblocksPage;

