export interface Product {
  id: string;
  name: string;
  name_hy?: string;
  description?: string;
  description_hy?: string;
  price: number;
  category_id?: string;
  category_name?: string;
  image_url?: string;
  sizes?: Array<{
    label: string;
    volume?: string;
    price: number;
    price_difference?: number;
  }> | string[];
  customizations?: {
    milk?: string[];
    sugar?: string[];
    extras?: string[];
    ice_version?: boolean;
    cheese_foam?: boolean;
  };
  nutritional_info?: {
    caffeine?: number;
    calories?: number;
    proteins?: number;
    fats?: number;
    carbs?: number;
  };
  composition?: string[];
  is_active?: boolean;
  is_featured?: boolean;
  stock_quantity?: number | null;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: string;
  name: string;
  name_hy?: string;
  icon?: string;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Order {
  id: string;
  user_id?: string;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'completed' | 'cancelled';
  total_amount: number;
  delivery_type: 'pickup' | 'delivery';
  pickup_location?: string;
  delivery_address?: string;
  payment_method?: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  notes?: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id?: string;
  product_name: string;
  product_image?: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  size?: string;
  customizations?: Record<string, any>;
}

export interface Banner {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  link?: string;
  is_active: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface Story {
  id: string;
  title: string;
  image_url: string;
  link_url?: string;
  is_active?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Heroblock {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  link_url?: string;
  link_type?: 'none' | 'product' | 'category' | 'url';
  link_target_id?: string;
  is_active?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Tab {
  id: string;
  label: string;
  category_id?: string;
  display_order?: number;
  is_active?: boolean;
  created_at?: string;
  updated_at?: string;
}

