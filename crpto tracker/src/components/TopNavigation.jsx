import { Activity, Search } from 'lucide-react';

const TopNavigation = ({ tradingPairs, selectedSymbol, onSymbolChange, isLoading }) => {
  return (
    <nav className="glass-card sticky top-0 z-50 border-b border-cyan-450/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-450 to-purple-600 flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">CryptoTracker</h1>
              <p className="text-xs text-slate-400">Real-time Market Data</p>
            </div>
          </div>

          {/* Symbol Selector */}
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={selectedSymbol}
                onChange={(e) => onSymbolChange(e.target.value)}
                disabled={isLoading}
                className="pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white font-medium focus:outline-none focus:border-cyan-450 focus:ring-2 focus:ring-cyan-450/20 transition-all duration-200 cursor-pointer appearance-none"
                style={{ minWidth: '200px' }}
              >
                {tradingPairs.map(pair => (
                  <option key={pair} value={pair}>{pair}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default TopNavigation;