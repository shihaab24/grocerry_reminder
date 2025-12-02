import { GroceryItem, Reminder } from '@/types';

export const MOCK_GROCERY_ITEMS: GroceryItem[] = [
  {
    id: '1',
    name: 'Milk',
    quantity: 1,
    unit: 'gallon',
    category: 'Dairy',
    expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'in-stock',
    lastPurchased: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Eggs',
    quantity: 2,
    unit: 'carton',
    category: 'Dairy',
    status: 'low',
    lastPurchased: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    name: 'Bread',
    quantity: 0,
    unit: 'loaf',
    category: 'Bakery',
    status: 'out-of-stock',
    lastPurchased: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    name: 'Apples',
    quantity: 5,
    unit: 'pcs',
    category: 'Produce',
    status: 'in-stock',
    lastPurchased: new Date().toISOString()
  }
];

export const MOCK_REMINDERS: Reminder[] = [
  {
    id: '1',
    itemId: '2',
    itemName: 'Eggs',
    message: 'You are running low on Eggs.',
    dueDate: new Date().toISOString(),
    isRead: false
  },
  {
    id: '2',
    itemId: '3',
    itemName: 'Bread',
    message: 'Bread is out of stock!',
    dueDate: new Date().toISOString(),
    isRead: false
  }
];