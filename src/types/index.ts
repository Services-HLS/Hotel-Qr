export type Category = 'starters' | 'mains' | 'desserts' | 'beverages';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  available: boolean;
  preparationTime?: number; // in minutes
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  specialInstructions?: string;
}

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';

export interface Order {
  id: string;
  roomNumber: string;
  guestName: string;
  contactNumber: string;
  items: CartItem[];
  status: OrderStatus;
  specialRequests?: string;
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery?: number; // minutes from now
  total: number;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
}

export const categories: CategoryInfo[] = [
  { id: 'starters', name: 'Starters', icon: '🥗' },
  { id: 'mains', name: 'Main Courses', icon: '🍽️' },
  { id: 'desserts', name: 'Desserts', icon: '🍰' },
  { id: 'beverages', name: 'Beverages', icon: '🍷' },
];
