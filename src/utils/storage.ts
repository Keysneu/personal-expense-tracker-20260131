import { Transaction } from '../types';

const STORAGE_KEY = 'expense-tracker-transactions';

export const storage = {
  getTransactions: (): Transaction[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return [];
    }
  },

  saveTransactions: (transactions: Transaction[]): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  clearAll: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  },
};
