/**
 * 本地股票 API（调用 Python 后端）
 * 后端使用 yfinance 获取真实数据
 */

const LOCAL_API_BASE = 'http://localhost:5001';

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
 * 检查后端是否运行
 */
export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${LOCAL_API_BASE}/health`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    const data = await response.json();
    return data.status === 'ok';
  } catch (error) {
    console.error('Backend health check failed:', error);
    return false;
  }
};

/**
 * 获取股票K线数据
 */
export const getStockKline = async (
  symbol: string,
  days: number = 30
): Promise<KlineData[]> => {
  try {
    console.log(`Fetching kline data for ${symbol} from local backend...`);

    const response = await fetch(
      `${LOCAL_API_BASE}/api/stock/kline?symbol=${symbol}&days=${days}`,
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

    if (data.error) {
      console.error('Backend error:', data.error);
      return [];
    }

    console.log(`Fetched ${data.length} kline data points`);
    return data;
  } catch (error) {
    console.error('Error fetching stock kline:', error);
    return [];
  }
};

/**
 * 获取单个股票报价
 */
export const getLatestQuote = async (symbol: string) => {
  try {
    console.log(`Fetching quote for ${symbol} from local backend...`);

    const response = await fetch(
      `${LOCAL_API_BASE}/api/stock/quote?symbol=${symbol}`,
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

    if (data.error) {
      console.error('Backend error:', data.error);
      return null;
    }

    console.log(`Quote for ${symbol}:`, data);
    return data;
  } catch (error) {
    console.error('Error fetching quote:', error);
    return null;
  }
};

/**
 * 获取热门股票列表
 */
export const getPopularStocks = async (): Promise<any[]> => {
  try {
    console.log('Fetching popular stocks from local backend...');

    const response = await fetch(
      `${LOCAL_API_BASE}/api/stocks/popular`,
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

    if (data.error) {
      console.error('Backend error:', data.error);
      return [];
    }

    console.log(`Fetched ${data.length} stocks`);
    return data;
  } catch (error) {
    console.error('Error fetching popular stocks:', error);
    return [];
  }
};
