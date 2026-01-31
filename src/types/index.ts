export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string;
}

export interface MonthlyStatsData {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
