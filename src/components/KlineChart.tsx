import { KlineData } from '../types/finnhub';
import { ArrowUp, ArrowDown, Loader2, CandlestickChart } from 'lucide-react';

interface KlineChartProps {
  data: KlineData[];
  symbol: string;
  loading?: boolean;
}

export const KlineChart = ({ data, symbol, loading = false }: KlineChartProps) => {
  if (loading) {
    return (
      <div className="text-center py-12">
        <Loader2 className="animate-spin text-blue-600 mx-auto mb-4" size={32} />
        <p className="text-gray-500">加载K线数据...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-12">
        <div className="text-center">
          <CandlestickChart size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">暂无K线数据</p>
          <p className="text-sm text-gray-400 mt-2">请稍后重试或切换其他股票</p>
        </div>
      </div>
    );
  }

  const latest = data[data.length - 1];
  const previous = data.length > 1 ? data[data.length - 2] : data[0];
  const priceChange = latest.close - previous.close;
  const priceChangePercent = previous.close > 0 ? (priceChange / previous.close) * 100 : 0;

  // 计算数据范围
  const prices = data.flatMap(d => [d.open, d.high, d.low, d.close]).filter(p => p > 0);
  const minPrice = prices.length > 0 ? Math.min(...prices) * 0.95 : 0;
  const maxPrice = prices.length > 0 ? Math.max(...prices) * 1.05 : 100;
  const priceRange = maxPrice - minPrice || 1;

  const formatCurrency = (value: number) => `$${value.toFixed(2)}`;
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* 头部信息 */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{symbol}</h2>
          <p className="text-sm text-gray-500">实时行情（模拟数据）</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-gray-900">
            {formatCurrency(latest.close)}
          </p>
          <div
            className={`inline-flex items-center gap-1 ${
              priceChange >= 0 ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {priceChange >= 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
            <span className="font-medium">
              {priceChange >= 0 ? '+' : ''}{formatCurrency(priceChange)}
            </span>
            <span className="text-sm">
              ({priceChange >= 0 ? '+' : ''}{priceChangePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
      </div>

      {/* 统计信息 */}
      <div className="grid grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">开盘</p>
          <p className="font-semibold text-gray-900">{formatCurrency(latest.open)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">最高</p>
          <p className="font-semibold text-green-600">{formatCurrency(latest.high)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">最低</p>
          <p className="font-semibold text-red-600">{formatCurrency(latest.low)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">收盘</p>
          <p className="font-semibold text-gray-900">{formatCurrency(latest.close)}</p>
        </div>
      </div>

      {/* K线图 */}
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-3">📈 K线图（30天）</h3>
        <div className="h-80 relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200">
          {/* 价格轴 */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-white border-r border-gray-200 flex flex-col justify-between py-3 px-3 text-xs text-gray-500 z-10">
            <span className="text-right font-mono">{formatCurrency(maxPrice)}</span>
            <span className="text-right font-mono">{formatCurrency((minPrice + maxPrice) / 2)}</span>
            <span className="text-right font-mono">{formatCurrency(minPrice)}</span>
          </div>

          {/* K线区域 */}
          <div className="absolute left-24 right-0 top-0 bottom-0 overflow-x-auto custom-scrollbar">
            <div
              className="flex items-end h-full px-2"
              style={{
                minWidth: `${data.length * 40}px`,
                height: '100%',
                backgroundColor: '#f8fafc',
              }}
            >
              {data.map((candle, index) => {
                if (candle.close <= 0 || candle.open <= 0) return null;

                const isOpen = candle.close >= candle.open;
                const bgColor = isOpen ? 'bg-green-500' : 'bg-red-500';

                // 计算Y轴位置（0-100%，从底部开始）
                const openPct = ((candle.open - minPrice) / priceRange) * 100;
                const closePct = ((candle.close - minPrice) / priceRange) * 100;
                const highPct = ((candle.high - minPrice) / priceRange) * 100;
                const lowPct = ((candle.low - minPrice) / priceRange) * 100;

                // 实体
                const bodyTop = Math.min(openPct, closePct);
                const bodyBottom = Math.max(openPct, closePct);
                const bodyHeight = Math.max(4, bodyBottom - bodyTop);

                // 影线
                const wickTop = highPct;
                const wickBottom = lowPct;
                const wickHeight = Math.max(2, wickTop - wickBottom);

                return (
                  <div
                    key={index}
                    className="flex flex-col items-center relative"
                    style={{
                      width: '32px',
                      marginRight: '8px',
                      flexShrink: 0,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                    }}
                  >
                    {/* K线容器 */}
                    <div
                      style={{
                        position: 'relative',
                        height: '100%',
                        width: '100%',
                      }}
                    >
                      {/* 影线 */}
                      <div
                        className={`w-0.5 absolute ${bgColor}`}
                        style={{
                          height: `${wickHeight}%`,
                          top: `${100 - wickTop}%`,
                          left: '50%',
                          transform: 'translateX(-50%)',
                        }}
                      />

                      {/* 实体 */}
                      <div
                        className={`w-6 rounded-sm ${bgColor} hover:opacity-80 transition-opacity`}
                        style={{
                          height: `${bodyHeight}%`,
                          top: `${100 - bodyBottom}%`,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          position: 'absolute',
                        }}
                      />
                    </div>

                    {/* 日期标签 */}
                    {index % 5 === 0 && (
                      <span
                        className="text-[10px] text-gray-400 mt-1 whitespace-nowrap"
                        style={{ position: 'absolute', bottom: '0' }}
                      >
                        {formatDate(candle.date)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 价格区间提示 */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>价格区间: {formatCurrency(minPrice)} - {formatCurrency(maxPrice)}</span>
        <span>共 {data.length} 条数据</span>
      </div>
    </div>
  );
};
