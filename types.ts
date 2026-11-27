export type Language = 'ta' | 'si' | 'en';

export type TabId = 'home' | 'menu' | 'snacks' | 'orders' | 'comments' | 'tables';

export type DishCategory = 'main' | 'snacks';

export type DishBadge = 'chefs_pick' | 'popular';

export type OrderType = 'table' | 'takeaway';

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'completed';

export type TasteTagId =
  | 'less_spicy'
  | 'medium_spicy'
  | 'extra_spicy'
  | 'no_onion'
  | 'less_cheese';

export interface LocalizedText {
  ta: string;
  si: string;
  en: string;
}

export interface QuickAddOn {
  id: string;
  name: LocalizedText;
  price: number;
}

export interface Dish {
  id: string;
  category: DishCategory;
  badge?: DishBadge;
  name: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
  soldOut: boolean;
}

export interface TableItem {
  id: string;
  number: number;
  seats: number;
  status: 'free' | 'occupied';
}

export interface Order {
  id: string;
  dishId: string;
  dishName: LocalizedText;
  quantity: number;
  unitPrice: number;
  addOns?: QuickAddOn[];
  totalPrice: number;
  tasteTags: TasteTagId[];
  tasteNote: string;
  orderType: OrderType;
  tableId?: string;
  tableNumber?: number;
  tableSeats?: number;
  customerName?: string;
  customerPhone?: string;
  pickupNote?: string;
  status: OrderStatus;
  createdAt: number;
}

export interface TasteComment {
  id: string;
  dishId: string;
  author: string;
  text: string;
  createdAt: number;
}
