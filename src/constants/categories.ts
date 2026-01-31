export const INCOME_CATEGORIES = ['工资', '奖金', '投资', '其他'] as const;
export const EXPENSE_CATEGORIES = ['餐饮', '交通', '购物', '娱乐', '医疗', '教育', '其他'] as const;

export const getCategoryOptions = (type: 'income' | 'expense') => {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
};
