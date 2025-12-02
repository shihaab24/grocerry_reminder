import { GroceryItem, Reminder } from '@/types';
import { MOCK_GROCERY_ITEMS, MOCK_REMINDERS } from './mockData';

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// LocalStorage keys
const ITEMS_KEY = 'grocery_items';
const REMINDERS_KEY = 'reminders';

// Initialize data if empty
if (!localStorage.getItem(ITEMS_KEY)) {
  localStorage.setItem(ITEMS_KEY, JSON.stringify(MOCK_GROCERY_ITEMS));
}
if (!localStorage.getItem(REMINDERS_KEY)) {
  localStorage.setItem(REMINDERS_KEY, JSON.stringify(MOCK_REMINDERS));
}

export const api = {
  getItems: async (): Promise<GroceryItem[]> => {
    await delay(500);
    const data = localStorage.getItem(ITEMS_KEY);
    return data ? JSON.parse(data) : [];
  },

  addItem: async (item: Omit<GroceryItem, 'id'>): Promise<GroceryItem> => {
    await delay(500);
    const items = JSON.parse(localStorage.getItem(ITEMS_KEY) || '[]');
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    localStorage.setItem(ITEMS_KEY, JSON.stringify([...items, newItem]));
    return newItem;
  },

  updateItem: async (id: string, updates: Partial<GroceryItem>): Promise<GroceryItem> => {
    await delay(300);
    const items = JSON.parse(localStorage.getItem(ITEMS_KEY) || '[]');
    const index = items.findIndex((i: GroceryItem) => i.id === id);
    if (index === -1) throw new Error('Item not found');
    
    const updatedItem = { ...items[index], ...updates };
    items[index] = updatedItem;
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    return updatedItem;
  },

  deleteItem: async (id: string): Promise<void> => {
    await delay(300);
    const items = JSON.parse(localStorage.getItem(ITEMS_KEY) || '[]');
    const filtered = items.filter((i: GroceryItem) => i.id !== id);
    localStorage.setItem(ITEMS_KEY, JSON.stringify(filtered));
  },

  getReminders: async (): Promise<Reminder[]> => {
    await delay(400);
    const data = localStorage.getItem(REMINDERS_KEY);
    return data ? JSON.parse(data) : [];
  },

  markReminderRead: async (id: string): Promise<void> => {
    await delay(200);
    const reminders = JSON.parse(localStorage.getItem(REMINDERS_KEY) || '[]');
    const updated = reminders.map((r: Reminder) => 
      r.id === id ? { ...r, isRead: true } : r
    );
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(updated));
  }
};