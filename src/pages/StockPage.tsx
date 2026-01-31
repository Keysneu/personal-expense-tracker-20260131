import { useState, useEffect } from 'react';
import { TrendingUp, RefreshCw, AlertCircle } from 'lucide-react';
import { StockList } from '../components/StockList';
import { KlineChart } from '../components/KlineChart';
import { getPopularStocks, getStockKline } from '../utils/mockApi';
import { KlineData } from '../types/finnhub';

export const StockPage = () => {
  const [stocks, setStocks] = useState<any[]>([]);
  const [selectedSymbol, setSelectedSymbol] = useState<string | null>(null);
  const [klineData, setKlineData] = useState<KlineData[]>([]);
  const [loading, setLoading] = useState(true);
  const [klineLoading, setKlineLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 加载股票列表
  const loadStocks = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPopularStocks();
      setStocks(data);
      if (data.length > 0 && !selectedSymbol) {
        setSelectedSymbol(data[0].symbol);
      }
    } catch (err) {
      setError('加载股票数据失败，请稍后重试');
      console.error('Error loading stocks:', err);
    } finally {
      setLoading(false);
    }
  };

  // 加载K线数据
  const loadKlineData = async (symbol: string) => {
    setKlineLoading(true);
    try {
      const data = await getStockKline(symbol, 30);
      setKlineData(data);
    } catch (err) {
      console.error('Error loading kline data:', err);
    } finally {
      setKlineLoading(false);
    }
  };

  // 初始化加载
  useEffect(() => {
    loadStocks();
  }, []);

  // 当选择股票时加载K线
  useEffect(() => {
    if (selectedSymbol) {
      loadKlineData(selectedSymbol);
    }
  }, [selectedSymbol]);

  const handleSelectStock = (symbol: string) => {
    setSelectedSymbol(symbol);
  };

  const handleRefresh = () => {
    loadStocks();
    if (selectedSymbol) {
      loadKlineData(selectedSymbol);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20 px-4 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="text-blue-600" size={24} />
            <h1 className="text-2xl font-bold text-gray-900">股票行情</h1>
          </div>
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            刷新
          </button>
        </div>

        {error && (
          <div className="mb-6 flex items-center gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-800">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左侧：股票列表 */}
          <div className="lg:col-span-1">
            <StockList
              stocks={stocks}
              onSelectStock={handleSelectStock}
              selectedSymbol={selectedSymbol}
              loading={loading}
            />
          </div>

          {/* 右侧：K线图 */}
          <div className="lg:col-span-2">
            {selectedSymbol && (
              <KlineChart
                data={klineData}
                symbol={selectedSymbol}
                loading={klineLoading}
              />
            )}
          </div>
        </div>

        {/* 温馨提示 */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <strong>📊 数据来源：</strong>模拟数据（演示用）
          </p>
          <p className="text-sm text-blue-700 mt-2">
            当前使用模拟数据进行演示，K线图可能不反映真实市场数据。
          </p>
          <p className="text-sm text-blue-600 mt-2">
            <strong>💡 真实数据：</strong>如需真实股票数据，请配置真实API后端（参见 stock_api/ 目录）。
          </p>
        </div>
      </div>
    </div>
  );
};
