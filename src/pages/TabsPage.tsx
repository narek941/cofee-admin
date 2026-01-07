import { useEffect, useState } from "react";
import { fetchTabs, deleteTab, fetchCategories, createTab, updateTab } from "../lib/supabase-helpers";
import type { Tab, Category } from "../types";
import Modal from "../components/Modal";
import TabForm from "../components/TabForm";
import "./TabsPage.css";

const TabsPage = () => {
  const [tabs, setTabs] = useState<Tab[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTab, setEditingTab] = useState<Tab | undefined>();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tabsData, categoriesData] = await Promise.all([
        fetchTabs(),
        fetchCategories(),
      ]);
      setTabs(tabsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error("Error loading tabs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this tab?")) return;
    try {
      await deleteTab(id);
      await loadData();
    } catch (error) {
      alert("Failed to delete tab");
    }
  };

  const handleCreate = () => {
    setEditingTab(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (tab: Tab) => {
    setEditingTab(tab);
    setIsModalOpen(true);
  };

  const handleSubmit = async (tabData: Partial<Tab>) => {
    try {
      if (editingTab) {
        await updateTab(editingTab.id, tabData);
      } else {
        await createTab(tabData);
      }
      setIsModalOpen(false);
      setEditingTab(undefined);
      await loadData();
    } catch (error) {
      throw error;
    }
  };

  const getCategoryName = (categoryId?: string) => {
    if (!categoryId) return "All Products";
    const category = categories.find((c) => c.id === categoryId);
    return category ? category.name : "Unknown";
  };

  if (loading) {
    return <div className="page-loading">Loading...</div>;
  }

  return (
    <div className="tabs-page">
      <div className="page-header">
        <h1>Tabs</h1>
        <button className="primary-button" onClick={handleCreate}>+ Add Tab</button>
      </div>
      <div className="tabs-table">
        <table>
          <thead>
            <tr>
              <th>Label</th>
              <th>Category</th>
              <th>Display Order</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tabs.map((tab) => (
              <tr key={tab.id}>
                <td>
                  <strong>{tab.label}</strong>
                </td>
                <td>{getCategoryName(tab.category_id)}</td>
                <td>{tab.display_order || 0}</td>
                <td>
                  <span
                    className={`status-badge ${
                      tab.is_active ? "active" : "inactive"
                    }`}
                  >
                    {tab.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="action-button" onClick={() => handleEdit(tab)}>Edit</button>
                    <button
                      className="action-button delete"
                      onClick={() => handleDelete(tab.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tabs.length === 0 && (
          <div className="empty-state">No tabs found</div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTab(undefined);
        }}
        title={editingTab ? "Edit Tab" : "Create Tab"}
      >
        <TabForm
          tab={editingTab}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingTab(undefined);
          }}
        />
      </Modal>
    </div>
  );
};

export default TabsPage;

