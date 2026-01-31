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
