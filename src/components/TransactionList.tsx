import { Transaction } from '../types';
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react';
import { formatDisplayDate, formatCurrency } from '../utils/date';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList = ({ transactions, onDelete }: TransactionListProps) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">📝</div>
        <p className="text-gray-500 text-lg">暂无记录</p>
        <p className="text-gray-400 text-sm mt-2">点击上方 + 号添加第一笔记录</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {transaction.category}
                </span>
                <span className="text-xs text-gray-400">
                  {formatDisplayDate(transaction.date)}
                </span>
              </div>
              {transaction.note && (
                <p className="text-sm text-gray-500 mt-1">{transaction.note}</p>
              )}
            </div>

            <div className="flex items-center gap-4">
              <div
                className={`text-right ${
                  transaction.type === 'income'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                <div className="flex items-center gap-1">
                  {transaction.type === 'income' ? (
                    <TrendingUp size={16} />
                  ) : (
                    <TrendingDown size={16} />
                  )}
                  <span className="font-bold text-lg">
                    {formatCurrency(transaction.amount)}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  if (window.confirm('确定要删除这条记录吗？')) {
                    onDelete(transaction.id);
                  }
                }}
                className="p-2 hover:bg-red-50 rounded-full transition-colors text-gray-400 hover:text-red-500"
                title="删除"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
