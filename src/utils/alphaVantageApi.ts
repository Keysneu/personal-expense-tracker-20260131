/**
 * Alpha Vantage API 配置
 * 免费注册获取API Key: https://www.alphavantage.co/support/#api-key
 */
const ALPHA_VANTAGE_API_KEY = 'demo';
const ALPHA_VANTAGE_BASE = 'https://www.alphavantage.co/query';

export interface Quote {
  symbol: string;
  c: number;
  d: number;
  dp: number;
  h: number;
  l: number;
  o: number;
  pc: number;
  t: number;
}

export interface TimeSeriesData {
  'Meta Data': {
    '1. Information': string;
    '2. Symbol': string;
    '3. Last Refreshed': string;
    '4. Interval': string;
    '5. Output Size': string;
    '6. Time Zone': string;
  };
  'Time Series (Daily)'?: {
    [date: string]: {
      '1. open': string;
      '2. high': string;
      '3. low': string;
      '4. close': string;
      '5. volume': string;
    };
  };
  'Time Series (Daily) (Open/High/Low/Close)'?: {
    [date: string]: {
      '1. open': string;
      '2. high': string;
      '3. low': string;
      '4. close': string;
    };
  };
  'Error Message'?: string;
  'Note'?: string;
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
 * 获取股票K线数据
 */
export const getStockKline = async (
  symbol: string,
  days: number = 30
): Promise<KlineData[]> => {
  try {
    console.log(`Fetching kline data for ${symbol}, days: ${days}`);

    const response = await fetch(
      `${ALPHA_VANTAGE_BASE}?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}&outputsize=compact`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      console.error('HTTP error:', response.status, response.statusText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: TimeSeriesData = await response.json();
    console.log('API Response:', data);

    // 检查错误
    if (data['Error Message']) {
      console.error('API Error:', data['Error Message']);
      return [];
    }

    if (data['Note']) {
      console.warn('API Note:', data['Note']);
      // 可能是限流，返回空数据
      return [];
    }

    // 获取时间序列数据
    const timeSeries = data['Time Series (Daily)'] || data['Time Series (Daily) (Open/High/Low/Close)'];

    if (!timeSeries) {
      console.error('No time series data found');
      return [];
    }

    // 转换数据格式
    const klineData: KlineData[] = Object.keys(timeSeries)
      .sort() // 按日期排序（从早到晚）
      .slice(-days) // 取最近N天
      .map(date => {
        const item = timeSeries[date];
        return {
          date,
          open: parseFloat(item['1. open']),
          high: parseFloat(item['2. high']),
          low: parseFloat(item['3. low']),
          close: parseFloat(item['4. close']),
          volume: parseInt(item['5. volume'] || '0'),
        };
      });

    console.log(`Converted kline data: ${klineData.length} items`);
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
  try {
    console.log(`Fetching quote for ${symbol}`);

    const klineData = await getStockKline(symbol, 2);

    if (klineData.length === 0) {
      console.warn(`No kline data for ${symbol}`);
      return null;
    }

    const latest = klineData[klineData.length - 1];
    const previous = klineData.length > 1 ? klineData[klineData.length - 2] : latest;

    const quote = {
      symbol,
      c: latest.close,
      d: latest.close - previous.close,
      dp: previous.close > 0 ? ((latest.close - previous.close) / previous.close) * 100 : 0,
      h: latest.high,
      l: latest.low,
      o: latest.open,
      pc: previous.close,
      t: Date.now() / 1000,
    };

    console.log(`Quote for ${symbol}:`, quote);
    return quote;
  } catch (error) {
    console.error('Error getting latest quote:', error);
    return null;
  }
};

/**
 * 获取热门股票列表
 */
export const getPopularStocks = async (): Promise<any[]> => {
  const symbols = [
    'IBM',      // IBM (demo key 支持)
    'AAPL',     // Apple
    'MSFT',     // Microsoft
  ];

  try {
    const results = [];

    for (const symbol of symbols) {
      console.log(`Fetching stock ${symbol}...`);

      const quote = await getLatestQuote(symbol);

      if (quote) {
        results.push(quote);
      }

      // 添加延迟避免限流（Alpha Vantage 限流：每5分钟最多5次请求）
      console.log(`Waiting before next request...`);
      await new Promise(resolve => setTimeout(resolve, 15000));
    }

    console.log(`Fetched ${results.length} stocks`);
    return results;
  } catch (error) {
    console.error('Error fetching popular stocks:', error);
    return [];
  }
};
