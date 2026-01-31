/**
 * 模拟股票API
 * 使用模拟数据确保K线图能正常显示
 */

export interface Quote {
  symbol: string;
  c: number; // 当前价格
  d: number; // 变化量
  dp: number; // 变化百分比
  h: number; // 今日最高价
  l: number; // 今日最低价
  o: number; // 开盘价
  pc: number; // 昨日收盘价
  t: number; // 时间戳
}

export interface KlineData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/**
 * 生成模拟K线数据
 */
const generateMockKlineData = (basePrice: number, days: number = 30): KlineData[] => {
  const data: KlineData[] = [];
  const now = new Date();

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const volatility = 0.02 + Math.random() * 0.02;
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
    if (i > 0) {
      basePrice = close;
    }
  }

  return data;
};

/**
 * 模拟股票价格数据
 */
const stockPrices: { [key: string]: number } = {
  'AAPL': 178.72,
  'GOOGL': 141.80,
  'MSFT': 378.91,
  'TSLA': 248.48,
  'NVDA': 495.22,
  'AMZN': 178.25,
  'META': 505.42,
  'NFLX': 628.34,
  'JPM': 195.43,
  'V': 280.65,
};

/**
 * 获取股票K线数据（模拟）
 */
export const getStockKline = async (
  symbol: string,
  days: number = 30
): Promise<KlineData[]> => {
  console.log(`Generating mock kline data for ${symbol} (${days} days)`);

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 500));

  const basePrice = stockPrices[symbol] || 100;
  const data = generateMockKlineData(basePrice, days);

  console.log(`Generated ${data.length} kline data points`);
  return data;
};

/**
 * 获取最新报价（模拟）
 */
export const getLatestQuote = async (symbol: string) => {
  console.log(`Generating mock quote for ${symbol}`);

  const klineData = await getStockKline(symbol, 2);
  if (klineData.length === 0) {
    return null;
  }

  const latest = klineData[klineData.length - 1];
  const previous = klineData.length > 1 ? klineData[klineData.length - 2] : latest;

  const quote = {
    symbol,
    c: latest.close,
    d: latest.close - previous.close,
    dp: ((latest.close - previous.close) / previous.close) * 100,
    h: latest.high,
    l: latest.low,
    o: latest.open,
    pc: previous.close,
    t: Date.now() / 1000,
  };

  console.log(`Generated quote for ${symbol}:`, quote);
  return quote;
};

/**
 * 获取热门股票列表（模拟）
 */
export const getPopularStocks = async (): Promise<Quote[]> => {
  console.log('Generating mock popular stocks...');

  // 模拟网络延迟
  await new Promise(resolve => setTimeout(resolve, 1000));

  const results: Quote[] = [];

  for (const symbol of Object.keys(stockPrices)) {
    const quote = await getLatestQuote(symbol);
    if (quote) {
      results.push(quote);
    }
    // 小延迟避免看起来太假
    await new Promise(resolve => setTimeout(resolve, 50));
  }

  console.log(`Generated ${results.length} stock quotes`);
  return results;
};
