import { supabase } from "./supabase";
import type { Product, Category, Order, Story, Heroblock, Tab } from "../types";

// Products
export const fetchProducts = async (): Promise<Product[]> => {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
};

export const createProduct = async (
  product: Partial<Product>
): Promise<Product> => {
  const { data, error } = await supabase
    .from("products")
    .insert([product])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateProduct = async (
  id: string,
  updates: Partial<Product>
): Promise<Product> => {
  const { data, error } = await supabase
    .from("products")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
};

// Categories
export const fetchCategories = async (): Promise<Category[]> => {
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return data || [];
};

export const createCategory = async (
  category: Partial<Category>
): Promise<Category> => {
  const { data, error } = await supabase
    .from("categories")
    .insert([category])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateCategory = async (
  id: string,
  updates: Partial<Category>
): Promise<Category> => {
  const { data, error } = await supabase
    .from("categories")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteCategory = async (id: string): Promise<void> => {
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
};

// Orders
export const fetchOrders = async (): Promise<Order[]> => {
  const { data: orders, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;

  // Fetch order items for each order
  const ordersWithItems = await Promise.all(
    (orders || []).map(async (order) => {
      const { data: items } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", order.id);
      return { ...order, items: items || [] };
    })
  );

  return ordersWithItems;
};

export const updateOrderStatus = async (
  id: string,
  status: Order["status"]
): Promise<Order> => {
  const { data, error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

// Banners (if you create a banners table)
export const fetchBanners = async () => {
  // This would require a banners table in Supabase
  // For now, return empty array
  return [];
};

// Stories
export const fetchStories = async (): Promise<Story[]> => {
  const { data, error } = await supabase
    .from("stories")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return data || [];
};

export const createStory = async (story: Partial<Story>): Promise<Story> => {
  const { data, error } = await supabase
    .from("stories")
    .insert([story])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateStory = async (
  id: string,
  updates: Partial<Story>
): Promise<Story> => {
  const { data, error } = await supabase
    .from("stories")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteStory = async (id: string): Promise<void> => {
  const { error } = await supabase.from("stories").delete().eq("id", id);
  if (error) throw error;
};

// Heroblocks
export const fetchHeroblocks = async (): Promise<Heroblock[]> => {
  const { data, error } = await supabase
    .from("heroblocks")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return data || [];
};

export const createHeroblock = async (
  heroblock: Partial<Heroblock>
): Promise<Heroblock> => {
  const { data, error } = await supabase
    .from("heroblocks")
    .insert([heroblock])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateHeroblock = async (
  id: string,
  updates: Partial<Heroblock>
): Promise<Heroblock> => {
  const { data, error } = await supabase
    .from("heroblocks")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteHeroblock = async (id: string): Promise<void> => {
  const { error } = await supabase.from("heroblocks").delete().eq("id", id);
  if (error) throw error;
};

// Tabs
export const fetchTabs = async (): Promise<Tab[]> => {
  const { data, error } = await supabase
    .from("tabs")
    .select("*")
    .order("display_order", { ascending: true });
  if (error) throw error;
  return data || [];
};

export const createTab = async (tab: Partial<Tab>): Promise<Tab> => {
  const { data, error } = await supabase
    .from("tabs")
    .insert([tab])
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const updateTab = async (
  id: string,
  updates: Partial<Tab>
): Promise<Tab> => {
  const { data, error } = await supabase
    .from("tabs")
    .update(updates)
    .eq("id", id)
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deleteTab = async (id: string): Promise<void> => {
  const { error } = await supabase.from("tabs").delete().eq("id", id);
  if (error) throw error;
};
