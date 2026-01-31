import { format, parseISO, startOfMonth, endOfMonth, isSameMonth } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const formatDate = (dateString: string): string => {
  return format(parseISO(dateString), 'yyyy-MM-dd');
};

export const formatDisplayDate = (dateString: string): string => {
  return format(parseISO(dateString), 'MM月dd日', { locale: zhCN });
};

export const formatCurrency = (amount: number): string => {
  return `¥${amount.toFixed(2)}`;
};

export const getCurrentMonthRange = () => {
  const now = new Date();
  return {
    start: startOfMonth(now).toISOString(),
    end: endOfMonth(now).toISOString(),
  };
};
