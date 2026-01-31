/**
 * Finnubh API 配置
 * 免费注册获取API Key: https://finnhub.io/register
 */
const FINNHUB_API_KEY = 'd5unub1r01qr4f89sh6gd5unub1r01qr4f89sh70';

const FINNHUB_API_BASE = 'https://finnhub.io/api/v1';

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

export interface Candle {
  c: number[]; // 收盘价数组
  h: number[]; // 最高价数组
  l: number[]; // 最低价数组
  o: number[]; // 开盘价数组
  t: number[]; // 时间戳数组
  v: number[]; // 成交量数组
  s: string; // 状态：ok/no_data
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
 * 获取股票实时报价
 */
export const getStockQuote = async (symbol: string): Promise<Quote | null> => {
  try {
    const response = await fetch(
      `${FINNHUB_API_BASE}/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (!data.c) {
      console.error('No quote data found for symbol:', symbol);
      return null;
    }

    return data;
  } catch (error) {
    console.error('Error fetching stock quote:', error);
    return null;
  }
};

/**
 * 生成模拟K线数据（当API不可用时）
 */
const generateMockKlineData = (basePrice: number, days: number = 30): KlineData[] => {
  const data: KlineData[] = [];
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
    if (i > 0) {
      basePrice = close;
    }
  }

  return data;
};

/**
 * 获取股票K线数据
 * @param symbol 股票代码
 * @param days 天数
 * @param resolution 时间间隔: D=日, W=周, M=月
 */
export const getStockKline = async (
  symbol: string,
  days: number = 30,
  resolution: string = 'D'
): Promise<KlineData[]> => {
  try {
    // 先获取当前价格作为基准
    const quote = await getStockQuote(symbol);
    if (!quote) {
      console.error('Cannot get quote for kline generation');
      return [];
    }

    const to = Math.floor(Date.now() / 1000);
    const from = to - (days * 24 * 60 * 60);

    const response = await fetch(
      `${FINNHUB_API_BASE}/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${FINNHUB_API_KEY}`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      console.warn(`Finnubh API returned ${response.status}, using mock data`);
      // 如果API失败，使用模拟数据
      return generateMockKlineData(quote.c, days);
    }

    const data: Candle = await response.json();

    if (data.s !== 'ok' || !data.t || data.t.length === 0) {
      console.warn(`Finnubh API returned no data for ${symbol}, using mock data`);
      // 如果API返回空数据，使用模拟数据
      return generateMockKlineData(quote.c, days);
    }

    const klineData: KlineData[] = data.t.map((timestamp, index) => ({
      date: new Date(timestamp * 1000).toISOString().split('T')[0],
      open: data.o[index],
      high: data.h[index],
      low: data.l[index],
      close: data.c[index],
      volume: data.v[index],
    }));

    return klineData;
  } catch (error) {
    console.error('Error fetching stock kline:', error);
    // 出错时返回空数据，让组件显示友好提示
    return [];
  }
};

/**
 * 获取热门股票列表
 */
export const getPopularStocks = async (): Promise<Quote[]> => {
  const symbols = [
    'AAPL', // Apple
    'GOOGL', // Google
    'MSFT', // Microsoft
    'TSLA', // Tesla
    'NVDA', // NVIDIA
    'AMZN', // Amazon
    'META', // Meta
    'NFLX', // Netflix
    'JPM', // JPMorgan
    'V', // Visa
  ];

  try {
    const promises = symbols.map(symbol => getStockQuote(symbol));
    const results = await Promise.all(promises);

    // 过滤掉获取失败的数据
    return results.filter((quote): quote is Quote => quote !== null);
  } catch (error) {
    console.error('Error fetching popular stocks:', error);
    return [];
  }
};
