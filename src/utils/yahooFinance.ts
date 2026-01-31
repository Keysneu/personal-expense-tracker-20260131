import axios from 'axios';

// 使用 Yahoo Finance 的非官方 API（可能不稳定，建议使用 Finnubh 或 Alpha Vantage）
const YAHOO_API_BASE = 'https://query1.finance.yahoo.com/v8/finance/chart';

export interface YahooQuote {
  symbol: string;
  regularMarketPrice: number;
  previousClose: number;
  regularMarketChange: number;
  regularMarketChangePercent: number;
  regularMarketVolume: number;
  regularMarketOpen: number;
  regularMarketDayHigh: number;
  regularMarketDayLow: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  marketCap: number;
}

export interface YahooKlineData {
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
export const getStockQuote = async (symbol: string): Promise<YahooQuote | null> => {
  try {
    const response = await axios.get(
      `${YAHOO_API_BASE}/${symbol}?interval=1d&range=1d`,
      {
        timeout: 10000,
      }
    );

    const data = response.data.chart?.result?.[0];
    const meta = data?.meta;

    if (!meta) {
      console.error('No meta data found for symbol:', symbol);
      return null;
    }

    return {
      symbol,
      regularMarketPrice: meta.regularMarketPrice,
      previousClose: meta.previousClose,
      regularMarketChange: meta.regularMarketPrice - meta.previousClose,
      regularMarketChangePercent: ((meta.regularMarketPrice - meta.previousClose) / meta.previousClose) * 100,
      regularMarketVolume: meta.regularMarketVolume,
      regularMarketOpen: meta.regularMarketOpen,
      regularMarketDayHigh: meta.regularMarketDayHigh,
      regularMarketDayLow: meta.regularMarketDayLow,
      fiftyTwoWeekHigh: meta.fiftyTwoWeekHigh,
      fiftyTwoWeekLow: meta.fiftyTwoWeekLow,
      marketCap: meta.marketCap,
    };
  } catch (error) {
    console.error('Error fetching stock quote:', error);
    return null;
  }
};

/**
 * 获取股票K线数据
 */
export const getStockKline = async (symbol: string, days: number = 30): Promise<YahooKlineData[]> => {
  try {
    const range = days <= 7 ? '7d' : days <= 30 ? '1mo' : days <= 90 ? '3mo' : '1y';
    const interval = days <= 7 ? '1h' : '1d';

    const response = await axios.get(
      `${YAHOO_API_BASE}/${symbol}?interval=${interval}&range=${range}`,
      {
        timeout: 10000,
      }
    );

    const data = response.data.chart?.result?.[0];
    const timestamps = data?.timestamp || [];
    const quotes = data?.indicators?.quote?.[0] || {};

    if (timestamps.length === 0) {
      console.error('No kline data found for symbol:', symbol);
      return [];
    }

    const klineData: YahooKlineData[] = timestamps.map((timestamp: number, index: number) => {
      const date = new Date(timestamp * 1000).toISOString().split('T')[0];
      return {
        date,
        open: quotes.open?.[index] || 0,
        high: quotes.high?.[index] || 0,
        low: quotes.low?.[index] || 0,
        close: quotes.close?.[index] || 0,
        volume: quotes.volume?.[index] || 0,
      };
    });

    // 过滤掉无效数据
    return klineData.filter(k => k.close > 0);
  } catch (error) {
    console.error('Error fetching stock kline:', error);
    return [];
  }
};

/**
 * 获取热门股票列表
 */
export const getPopularStocks = async (): Promise<YahooQuote[]> => {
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
    return results.filter((quote): quote is YahooQuote => quote !== null);
  } catch (error) {
    console.error('Error fetching popular stocks:', error);
    return [];
  }
};
