import { useState, useEffect } from 'react';
import { Transaction, MonthlyStats } from '../types';
import { storage } from '../utils/storage';
import { getCurrentMonthRange, isSameMonth, parseISO } from 'date-fns';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // 从 localStorage 加载交易记录
  useEffect(() => {
    const loaded = storage.getTransactions();
    setTransactions(loaded);
  }, []);

  // 保存到 localStorage
  const saveTransactions = (newTransactions: Transaction[]) => {
    setTransactions(newTransactions);
    storage.saveTransactions(newTransactions);
  };

  // 添加交易记录
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    saveTransactions([...transactions, newTransaction]);
  };

  // 删除交易记录
  const deleteTransaction = (id: string) => {
    saveTransactions(transactions.filter(t => t.id !== id));
  };

  // 获取月度统计
  const getMonthlyStats = (month: string): MonthlyStatsData => {
    const monthDate = parseISO(month + '-01');
    const monthTransactions = transactions.filter(t => {
      const tDate = parseISO(t.date);
      return isSameMonth(tDate, monthDate);
    });

    const totalIncome = monthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = monthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    };
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    getMonthlyStats,
  };
};
