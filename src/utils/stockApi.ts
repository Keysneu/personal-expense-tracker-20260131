import { StockInfo, KlineData } from '../types/stock';

// 热门股票列表（模拟数据，实际应用中应从API获取）
const HOT_STOCKS: StockInfo[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 178.72,
    change: 2.34,
    changePercent: 1.33,
    volume: 52340000
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 141.80,
    change: -0.89,
    changePercent: -0.62,
    volume: 21400000
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.91,
    change: 3.21,
    changePercent: 0.85,
    volume: 22100000
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 248.48,
    change: -5.23,
    changePercent: -2.06,
    volume: 98500000
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 495.22,
    change: 8.67,
    changePercent: 1.78,
    volume: 45200000
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 178.25,
    change: 1.98,
    changePercent: 1.12,
    volume: 38700000
  },
  {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    price: 505.42,
    change: 4.56,
    changePercent: 0.91,
    volume: 15600000
  },
  {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 628.34,
    change: -2.15,
    changePercent: -0.34,
    volume: 5200000
  }
];

// 生成模拟K线数据
export const generateKlineData = (symbol: string, days: number = 30): KlineData[] => {
  const data: KlineData[] = [];
  const basePrice = HOT_STOCKS.find(s => s.symbol === symbol)?.price || 100;
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const volatility = 0.02 + Math.random() * 0.03;
    const dayChange = (Math.random() - 0.5) * 2 * volatility;
    const open = basePrice * (1 + dayChange);
    const high = open * (1 + Math.random() * 0.02);
    const low = open * (1 - Math.random() * 0.02);
    const close = low + Math.random() * (high - low);

    data.push({
      date: date.toISOString().split('T')[0],
      open,
      high,
      low,
      close,
      volume: Math.floor(Math.random() * 50000000) + 5000000
    });

    // 更新基准价格
    data[data.length - 1].open = basePrice;
  }

  return data;
};

export const stockApi = {
  getHotStocks: (): StockInfo[] => {
    // 模拟实时波动
    return HOT_STOCKS.map(stock => ({
      ...stock,
      price: stock.price * (1 + (Math.random() - 0.5) * 0.01),
      change: stock.change * (1 + (Math.random() - 0.5) * 0.2)
    }));
  },

  getKlineData: generateKlineData
};
