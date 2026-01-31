import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Loader2 } from 'lucide-react';
import { formatNumber, formatPercent } from '../utils/format';

interface StockData {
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

interface StockListProps {
  stocks: StockData[];
  onSelectStock: (symbol: string) => void;
  selectedSymbol: string | null;
  loading?: boolean;
}

export const StockList = ({ stocks, onSelectStock, selectedSymbol, loading = false }: StockListProps) => {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-blue-600" size={32} />
        <span className="ml-3 text-gray-500">加载中...</span>
      </div>
    );
  }

  if (stocks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>暂无股票数据</p>
        <p className="text-sm mt-2">请稍后重试</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-bold text-gray-800 mb-4">🔥 热门股票</h3>
      {stocks.map((stock) => {
        const isUp = stock.d >= 0;

        return (
          <button
            key={stock.symbol}
            onClick={() => onSelectStock(stock.symbol)}
            className={`w-full bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all ${
              selectedSymbol === stock.symbol ? 'ring-2 ring-blue-500 shadow-md' : ''
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="text-left flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-800">{stock.symbol}</span>
                </div>
                <p className="text-2xl font-bold mt-1 text-gray-900">
                  ${formatNumber(stock.c)}
                </p>
              </div>

              <div className="text-right">
                <div
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg font-medium ${
                    isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  {isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  {formatPercent(stock.dp)}
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {isUp ? '+' : ''}${formatNumber(stock.d)}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
              <span>开: ${formatNumber(stock.o)}</span>
              <span>高: ${formatNumber(stock.h)}</span>
              <span>低: ${formatNumber(stock.l)}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
};
