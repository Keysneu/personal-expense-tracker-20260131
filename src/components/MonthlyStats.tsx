import { MonthlyStatsData } from '../types';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../utils/date';

interface MonthlyStatsProps {
  stats: MonthlyStatsData;
  month: string;
}

export const MonthlyStats = ({ stats, month }: MonthlyStatsProps) => {
  return (
    <div className="max-w-4xl mx-auto pt-20 px-4 pb-8">
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl mb-8">
        <h2 className="text-2xl font-bold mb-6">📊 {month} 月度统计</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-400/30 rounded-lg">
                <TrendingUp size={24} />
              </div>
              <span className="text-sm opacity-90">总收入</span>
            </div>
            <p className="text-3xl font-bold">
              {formatCurrency(stats.totalIncome)}
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-red-400/30 rounded-lg">
                <TrendingDown size={24} />
              </div>
              <span className="text-sm opacity-90">总支出</span>
            </div>
            <p className="text-3xl font-bold">
              {formatCurrency(stats.totalExpense)}
            </p>
          </div>

          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-yellow-400/30 rounded-lg">
                <Wallet size={24} />
              </div>
              <span className="text-sm opacity-90">结余</span>
            </div>
            <p
              className={`text-3xl font-bold ${
                stats.balance >= 0 ? 'text-green-200' : 'text-red-200'
              }`}
            >
              {formatCurrency(stats.balance)}
            </p>
          </div>
        </div>
      </div>

      {/* 详情列表 */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">💡 小贴士</h3>
        <div className="space-y-3 text-gray-600">
          <p>• 坚持记账，了解钱的去向</p>
          <p>• 定期回顾，优化消费习惯</p>
          <p>• 合理规划，实现财务自由</p>
        </div>
      </div>
    </div>
  );
};
