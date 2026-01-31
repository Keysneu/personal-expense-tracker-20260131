# 💰 个人记账应用

一个简单易用的个人记账应用，帮助养成记账习惯。

## 功能特性

- ✅ 快速添加收支记录
- ✅ 查看历史记录（按日期排序）
- ✅ 月度统计分析
- ✅ 数据本地存储（LocalStorage）
- ✅ 响应式设计，支持移动端
- ✅ 📈 **股票行情实时查看（Finnubh API）**
- ✅ 📊 **热门股票K线图展示（AAPL、GOOGL、MSFT等）**
- ✅ 🔄 实时刷新股票数据

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 获取 Twelve Data API Key（重要！）

**免费注册：** https://twelvedata.com/

**替换API Key：**
编辑 `src/utils/twelveDataApi.ts`，替换 `TWELVE_DATA_API_KEY`

```typescript
const TWELVE_DATA_API_KEY = 'your-api-key-here';
```

> 💡 **提示：** 使用 `demo` key可以获取有限的测试数据，注册后可获得800次/天的免费额度！

### 3. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 打开

### 4. 构建生产版本

```bash
npm run build
```

### 5. 预览生产构建

```bash
npm run preview
```

## 技术栈

- React 18 + TypeScript
- Vite
- Tailwind CSS
- date-fns
- Lucide React (图标库)

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:5173 打开

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 项目结构

```
src/
├── components/        # 组件
│   ├── Header.tsx           # 顶部导航
│   ├── TransactionForm.tsx  # 添加记录表单
│   ├── TransactionList.tsx   # 记录列表
│   └── MonthlyStats.tsx     # 月度统计
├── hooks/            # 自定义 Hooks
│   └── useTransactions.ts   # 交易记录管理
├── utils/            # 工具函数
│   ├── storage.ts           # LocalStorage 操作
│   └── date.ts              # 日期格式化
├── types/            # 类型定义
│   └── index.ts             # TypeScript 类型
├── constants/        # 常量
│   └── categories.ts        # 分类配置
├── App.tsx           # 主应用组件
├── main.tsx          # 应用入口
└── index.css         # 全局样式
```

## 功能说明

### 1. 添加记录

点击顶部导航的 `+` 按钮，填写：
- 收支类型（收入/支出）
- 金额
- 分类（餐饮、交通、工资等）
- 日期
- 备注（可选）

### 2. 查看记录

首页显示所有记录，按日期倒序排列：
- 显示金额、类型、分类、备注
- 点击删除图标可删除记录

### 3. 月度统计

点击顶部导航的统计图标查看：
- 当月总收入
- 当月总支出
- 当月结余

### 4. 股票行情 🆕

点击顶部导航的股票图标查看：
- 📊 **真实数据来源**：Twelve Data API
- 🔥 **热门股票**：AAPL、GOOGL、MSFT、TSLA、NVDA、AMZN、META、NFLX、JPM、V
- 📈 **实时报价**：当前价格、涨跌幅、成交量
- 📊 **完整K线图**：30天真实历史数据，支持横向滚动
- 🔄 **一键刷新**：手动刷新获取最新数据
- 💡 **数据信息**：开盘价、最高价、最低价、收盘价

**✅ 数据来源：**
- **实时报价**：Twelve Data API ✅ 真实数据
- **K线图**：Twelve Data API ✅ 真实历史数据
- 免费计划：800次/天
- 股票数据来自公开市场信息，仅供参考，不构成投资建议

## 数据来源

- **股票数据**：Twelve Data API（免费注册：https://twelvedata.com/）
- **K线历史**：Twelve Data API（完整支持）
- **记账数据**：LocalStorage（本地浏览器存储）

## 数据存储

所有数据存储在浏览器 LocalStorage 中，无需后端服务器。
存储键：`expense-tracker-transactions`

## 注意事项

- 清除浏览器缓存会丢失所有记账数据
- 建议定期导出数据备份（后续功能）
- 金额精确到小数点后两位

## 后续开发计划

- [ ] 数据导出功能
- [ ] 图表可视化
- [ ] 预算设置和提醒
- [ ] 多账户管理
- [ ] 云端同步
- [ ] 股票价格提醒
- [ ] 自定义股票关注列表

## API使用

### Finnubh API（股票数据）

**免费注册：** https://finnhub.io/register

**免费额度：**
- 每日API调用：60次（免费计划）
- 限制：仅支持部分功能

**替换API Key：**
编辑 `src/utils/finnhubApi.ts` 文件，将 `FINNHUB_API_KEY` 替换为你自己的API Key。

```typescript
const FINNHUB_API_KEY = 'your-api-key-here';
```

## License

MIT
