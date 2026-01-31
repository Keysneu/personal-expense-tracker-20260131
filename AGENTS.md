# 记账应用 AI 开发指令

## 项目概述
这是一个简单的个人记账应用，使用 React + TypeScript 开发。

## 开发规范
- 使用 TypeScript，确保类型安全
- 组件使用函数式组件 + Hooks
- 使用 Tailwind CSS 编写样式
- 所有数据存储在 LocalStorage

## 代码风格
- 使用 ESLint 和 Prettier
- 组件名使用 PascalCase
- 函数名使用 camelCase
- 常量使用 UPPER_SNAKE_CASE

## 测试要求
- 每个功能完成后手动测试
- 确保数据正确存储和读取
- 测试各种边界情况

## 注意事项
- 保持代码简洁，避免过度设计
- 优先实现核心功能
- 确保移动端适配

## 开发步骤
1. 初始化 Vite + React + TypeScript 项目
2. 安装依赖（Tailwind CSS、date-fns等）
3. 定义数据类型（types/index.ts）
4. 创建工具函数（utils/storage.ts, utils/date.ts）
5. 创建自定义 Hooks（hooks/useTransactions.ts）
6. 开发组件
   - TransactionForm（添加记录表单）
   - TransactionList（记录列表）
   - MonthlyStats（月度统计）
   - Header（头部导航）
7. 组装页面
   - HomePage（首页 - 记录列表）
   - AddPage（添加页面）
   - StatsPage（统计页面）
8. 添加路由和导航
9. 测试功能
10. 优化样式和响应式设计
