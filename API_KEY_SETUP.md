# API Key 配置说明

## Twelve Data API（股票数据）

### 1. 注册获取 API Key

访问 https://twelvedata.com/ 免费注册账号。

### 2. 替换 API Key

编辑文件：`src/utils/twelveDataApi.ts`

```typescript
const TWELVE_DATA_API_KEY = 'your-api-key-here';
```

### 3. 免费额度

- 每日调用限制：800次 ✅
- 支持完整K线历史数据
- 支持美股、加密货币、外汇、指数等

### 4. API 功能

**支持的功能：**
- ✅ 实时股票报价
- ✅ 完整K线历史数据（1分钟到1个月）
- ✅ 多种时间间隔
- ✅ 全球股票、指数、ETF
- ✅ 加密货币数据

**时间间隔选项：**
- `1min` - 1分钟
- `5min` - 5分钟
- `15min` - 15分钟
- `30min` - 30分钟
- `1h` - 1小时
- `4h` - 4小时
- `1day` - 1天
- `1week` - 1周
- `1month` - 1月

### 5. 示例请求

```bash
# 获取AAPL的30天日K线
curl "https://api.twelvedata.com/time_series?symbol=AAPL&interval=1day&outputsize=30&apikey=your-api-key"

# 获取TSLA的实时数据
curl "https://api.twelvedata.com/time_series?symbol=TSLA&interval=1min&outputsize=1&apikey=your-api-key"
```

### 6. 使用限制

**免费计划：**
- 800次/天 API 调用
- 每8秒最多8次请求
- 支持所有功能

**升级计划：**
- Basic: $4.99/月, 8000次/天
- Standard: $29.99/月, 15000次/天
- Plus: $99.99/月, 100000次/天

### 7. 其他推荐（如果额度不够）

**Alpha Vantage**
- 注册：https://www.alphavantage.co/support/#api-key
- 免费额度：25次/天
- 支持：美股、加密货币、外汇

**Polygon.io**
- 注册：https://polygon.io/
- 免费额度：5次/分钟
- 支持：美股期权、股票、加密货币
