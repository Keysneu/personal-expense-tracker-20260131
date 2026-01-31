/**
 * Twelve Data API 配置
 * 免费注册获取API Key: https://twelvedata.com/
 */
const TWELVE_DATA_API_KEY = 'e7028461af0640a4a7fd1839fed71023'; // 替换为你的API Key
const TWELVE_DATA_BASE = 'https://api.twelvedata.com';

export interface Quote {
  symbol: string;
  name: string;
  currency: string;
  exchange: string;
  mic_code: string;
  country: string;
  type: string;
}

export interface TimeSeriesData {
  meta?: {
    symbol: string;
    interval: string;
    currency: string;
    exchange_timezone: string;
    exchange: string;
    mic_code: string;
    type: string;
  };
  values?: {
    datetime: string;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
  }[];
  status?: string;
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
 * 获取股票K线数据（实时报价）
 * @param symbol 股票代码
 * @param days 天数
 * @param interval 时间间隔: 1min, 5min, 15min, 30min, 1h, 4h, 1day, 1week, 1month
 */
export const getStockKline = async (
  symbol: string,
  days: number = 30,
  interval: string = '1day'
): Promise<KlineData[]> => {
  try {
    const outputsize = days > 30 ? 90 : days;

    const response = await fetch(
      `${TWELVE_DATA_BASE}/time_series?symbol=${symbol}&interval=${interval}&outputsize=${outputsize}&apikey=${TWELVE_DATA_API_KEY}`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: TimeSeriesData = await response.json();

    if (data.status === 'error' || !data.values || data.values.length === 0) {
      console.error('No kline data found for symbol:', symbol, data);
      return [];
    }

    // Twelve Data 返回的数据是按时间倒序排列的，需要反转
    const klineData: KlineData[] = data.values
      .reverse()
      .map((item) => ({
        date: item.datetime.split(' ')[0], // 只取日期部分
        open: parseFloat(item.open),
        high: parseFloat(item.high),
        low: parseFloat(item.low),
        close: parseFloat(item.close),
        volume: parseInt(item.volume),
      }));

    return klineData;
  } catch (error) {
    console.error('Error fetching stock kline:', error);
    return [];
  }
};

/**
 * 从K线数据中获取最新报价
 */
export const getLatestQuote = async (symbol: string) => {
  const klineData = await getStockKline(symbol, 2);

  if (klineData.length === 0) {
    return null;
  }

  const latest = klineData[klineData.length - 1];
  const previous = klineData.length > 1 ? klineData[klineData.length - 2] : latest;

  return {
    symbol,
    c: latest.close,        // 当前价格
    d: latest.close - previous.close,  // 变化量
    dp: ((latest.close - previous.close) / previous.close) * 100,  // 变化百分比
    h: latest.high,        // 今日最高价
    l: latest.low,        // 今日最低价
    o: latest.open,        // 开盘价
    pc: previous.close,    // 昨日收盘价
    t: Date.now() / 1000, // 时间戳
  };
};

/**
 * 获取热门股票列表
 */
export const getPopularStocks = async (): Promise<any[]> => {
  const symbols = [
    'AAPL',  // Apple
    'GOOGL', // Alphabet
    'MSFT',  // Microsoft
    'TSLA',  // Tesla
    'NVDA',  // NVIDIA
    'AMZN',  // Amazon
    'META',  // Meta
    'NFLX',  // Netflix
    'JPM',   // JPMorgan
    'V',     // Visa
  ];

  try {
    // 串行请求以避免限流
    const results = [];
    for (const symbol of symbols) {
      const quote = await getLatestQuote(symbol);
      if (quote) {
        results.push(quote);
      }
      // 添加小延迟避免限流
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    return results;
  } catch (error) {
    console.error('Error fetching popular stocks:', error);
    return [];
  }
};
