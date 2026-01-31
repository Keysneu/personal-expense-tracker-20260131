import { Home, Plus, BarChart3, TrendingUp } from 'lucide-react';

interface HeaderProps {
  currentPage: 'home' | 'add' | 'stats' | 'stocks';
  onPageChange: (page: 'home' | 'add' | 'stats' | 'stocks') => void;
}

export const Header = ({ currentPage, onPageChange }: HeaderProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg z-50">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-xl font-bold">💰 记账本</h1>
          <nav className="flex gap-2">
            <button
              onClick={() => onPageChange('home')}
              className={`p-2 rounded-lg transition-all ${
                currentPage === 'home'
                  ? 'bg-white/20 shadow-inner'
                  : 'hover:bg-white/10'
              }`}
              title="首页"
            >
              <Home size={20} />
            </button>
            <button
              onClick={() => onPageChange('add')}
              className={`p-2 rounded-lg transition-all ${
                currentPage === 'add'
                  ? 'bg-white/20 shadow-inner'
                  : 'hover:bg-white/10'
              }`}
              title="添加"
            >
              <Plus size={20} />
            </button>
            <button
              onClick={() => onPageChange('stats')}
              className={`p-2 rounded-lg transition-all ${
                currentPage === 'stats'
                  ? 'bg-white/20 shadow-inner'
                  : 'hover:bg-white/10'
              }`}
              title="统计"
            >
              <BarChart3 size={20} />
            </button>
            <button
              onClick={() => onPageChange('stocks')}
              className={`p-2 rounded-lg transition-all ${
                currentPage === 'stocks'
                  ? 'bg-white/20 shadow-inner'
                  : 'hover:bg-white/10'
              }`}
              title="股票"
            >
              <TrendingUp size={20} />
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};
