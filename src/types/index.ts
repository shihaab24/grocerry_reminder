export interface GroceryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  category: string;
  expiryDate?: string;
  status: 'in-stock' | 'low' | 'out-of-stock';
  lastPurchased: string;
}

export interface Reminder {
  id: string;
  itemId: string;
  itemName: string;
  message: string;
  dueDate: string;
  isRead: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}