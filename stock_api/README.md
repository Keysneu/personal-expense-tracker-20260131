# 使用 Python + yfinance 获取真实股票数据

这个后端服务使用 yfinance（完全免费）来获取真实股票数据。

## 安装依赖

```bash
pip install flask flask-cors yfinance
```

## 运行后端服务

```bash
python stock_api.py
```

后端将在 http://localhost:5000 运行

## API 端点

### 获取股票K线数据
```
GET /api/stock/kline?symbol=AAPL&days=30
```

### 获取热门股票列表
```
GET /api/stocks/popular
```

### 获取股票报价
```
GET /api/stock/quote?symbol=AAPL
```

## 优势

- ✅ 完全免费（yfinance 是开源库）
- ✅ 真实股票数据
- ✅ 绕过 CORS 限制
- ✅ 无需 API Key
- ✅ 支持所有美股
