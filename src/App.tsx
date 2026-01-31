import { useState } from 'react';
import { Header } from './components/Header';
import { TransactionForm } from './components/TransactionForm';
import { TransactionList } from './components/TransactionList';
import { MonthlyStats } from './components/MonthlyStats';
import { StockPage } from './pages/StockPage';
import { useTransactions } from './hooks/useTransactions';
import { TransactionType, MonthlyStatsData } from './types';
import { format, parseISO } from 'date-fns';

type Page = 'home' | 'add' | 'stats' | 'stocks';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const { transactions, addTransaction, deleteTransaction, getMonthlyStats } = useTransactions();

  const handleAddTransaction = (data: {
    amount: number;
    type: TransactionType;
    category: string;
    note: string;
    date: string;
  }) => {
    addTransaction(data);
    setCurrentPage('home');
  };

  const sortedTransactions = [...transactions].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const currentMonth = format(new Date(), 'yyyy-MM');
  const monthlyStats = getMonthlyStats(currentMonth);

  const renderPage = () => {
    switch (currentPage) {
      case 'add':
        return (
          <TransactionForm
            onSubmit={handleAddTransaction}
            onCancel={() => setCurrentPage('home')}
          />
        );
      case 'stats':
        return <MonthlyStats stats={monthlyStats} month={currentMonth} />;
      case 'stocks':
        return <StockPage />;
      case 'home':
      default:
        return (
          <div className="min-h-screen bg-gray-50 pt-20 px-4 pb-8">
            <div className="max-w-2xl mx-auto">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 mb-6 text-white shadow-lg">
                <h2 className="text-lg opacity-90 mb-1">{currentMonth} 月结余</h2>
                <p className="text-4xl font-bold">
                  ¥{monthlyStats.balance.toFixed(2)}
                </p>
                <div className="flex gap-6 mt-4">
                  <div>
                    <span className="text-sm opacity-75">收入</span>
                    <p className="text-xl font-semibold">
                      ¥{monthlyStats.totalIncome.toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm opacity-75">支出</span>
                    <p className="text-xl font-semibold">
                      ¥{monthlyStats.totalExpense.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-800">收支记录</h3>
                <span className="text-sm text-gray-500">
                  共 {sortedTransactions.length} 条
                </span>
              </div>

              <TransactionList
                transactions={sortedTransactions}
                onDelete={deleteTransaction}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      {renderPage()}
    </>
  );
}

export default App;
