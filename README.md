# 💰 个人记账应用

一个简单易用的个人记账应用，帮助养成记账习惯。

## ✨ 功能特性

### 记账功能
- ✅ 快速添加收支记录
- ✅ 查看历史记录（按日期排序）
- ✅ 月度统计分析
- ✅ 数据本地存储
- ✅ 响应式设计，支持移动端

### 股票行情
- ✅ 股票实时查看（模拟数据）
- ✅ 10只热门美股（AAPL、GOOGL、MSFT、TSLA等）
- ✅ K线图可视化（30天数据）
- ✅ 涨跌幅显示
- ✅ 支持横向滚动

## 🚀 快速开始

### 在线体验

项目已部署到 GitHub：
👉 https://github.com/Keysneu/personal-expense-tracker-20260131

### 本地运行

```bash
# 1. 克隆仓库
git clone https://github.com/Keysneu/personal-expense-tracker-20260131.git
cd personal-expense-tracker-20260131

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev
```

访问：http://localhost:5173

### 一键启动

```bash
./start.sh
```

## 🎨 技术栈

- **前端**: React 18 + TypeScript + Vite
- **样式**: Tailwind CSS
- **图标**: Lucide React
- **存储**: LocalStorage
- **构建**: Vite

## 📱 使用说明

### 记账功能

1. **添加记录**
   - 点击顶部导航的 `+` 按钮
   - 输入金额、选择类型（收入/支出）
   - 选择分类（餐饮、交通、工资等）
   - 添加备注（可选）
   - 选择日期
   - 点击保存

2. **查看记录**
   - 首页显示所有记录列表
   - 按日期倒序排列
   - 点击删除图标可删除记录

3. **月度统计**
   - 点击顶部导航的统计图标
   - 查看当月总收入、总支出、结余

### 股票行情

1. **查看股票**
   - 点击顶部导航的股票图标
   - 左侧显示热门股票列表
   - 右侧显示选中股票的K线图

2. **K线图说明**
   - 绿色实体：上涨（收盘价 ≥ 开盘价）
   - 红色实体：下跌（收盘价 < 开盘价）
   - 细线：影线（最高价到最低价）
   - 粗线：实体（开盘价到收盘价）

## 📊 项目结构

```
src/
├── components/      # 组件
│   ├── Header.tsx
│   ├── TransactionForm.tsx
│   ├── TransactionList.tsx
│   ├── StockList.tsx
│   ├── KlineChart.tsx
│   └── MonthlyStats.tsx
├── pages/          # 页面
│   └── StockPage.tsx
├── hooks/          # 自定义 Hooks
│   └── useTransactions.ts
├── utils/          # 工具函数
│   ├── storage.ts
│   ├── date.ts
│   ├── format.ts
│   └── mockApi.ts
├── types/          # 类型定义
│   └── index.ts
└── constants/      # 常量配置
    └── categories.ts
```

## 💾 数据说明

**当前状态：**
- **记账数据**: ✅ 真实数据（LocalStorage）
- **股票数据**: ⚠️ 模拟数据（演示用）

**如需真实股票数据：**
1. 启动 Python 后端（`stock_api/` 目录）
2. 使用 yfinance 获取真实数据
3. 详见 `stock_api/README.md`

## 📱 功能截图

### 记账功能
- 首页概览
- 添加记录表单
- 记录列表
- 月度统计

### 股票功能
- 股票列表
- K线图展示
- 价格详情

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 License

MIT License

---

## 🐴 关于开发者

小马 (Xiao Ma) - 开发者

**联系方式**: oem159357@2925.com

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**
