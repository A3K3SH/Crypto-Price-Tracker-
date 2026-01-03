import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { formatPrice, formatPriceChange, formatPercentage } from '../utils/priceFormatter';

const MarketOverviewCard = ({ priceData, selectedSymbol }) => {
  const [priceAnimation, setPriceAnimation] = useState(false);
  const [prevPrice, setPrevPrice] = useState(priceData.price);

  useEffect(() => {
    if (priceData.price !== prevPrice) {
      setPriceAnimation(true);
      setTimeout(() => setPriceAnimation(false), 500);
      setPrevPrice(priceData.price);
    }
  }, [priceData.price, prevPrice]);

  const isPositive = priceData.priceChangePercent >= 0;
  const changeColor = isPositive ? 'text-emerald-400' : 'text-red-400';
  const bgColor = isPositive ? 'bg-emerald-500/10' : 'bg-red-500/10';
  const borderColor = isPositive ? 'border-emerald-500/30' : 'border-red-500/30';
  const glowClass = isPositive ? 'glow-green' : 'glow-red';

  return (
    <div className="gradient-border">
      <div className="gradient-border-content p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${isPositive ? 'bg-emerald-400' : 'bg-red-400'} animate-pulse`}></div>
            <h2 className="text-2xl font-bold text-white">{selectedSymbol}</h2>
          </div>
          <div className={`px-4 py-2 rounded-full ${bgColor} border ${borderColor}`}>
            <span className="text-xs font-semibold text-slate-400">LIVE</span>
          </div>
        </div>

        {/* Price Display */}
        <div className="space-y-3">
          <div className={`price-display text-5xl font-bold text-white ${priceAnimation ? 'price-pulse' : ''}`}>
            ${formatPrice(priceData.price, selectedSymbol)}
          </div>

          {/* Change Indicators */}
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${bgColor} ${glowClass}`}>
              {isPositive ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
              <span className={`text-lg font-bold ${changeColor}`}>
                {formatPercentage(priceData.priceChangePercent)}%
              </span>
            </div>

            <div className={`px-4 py-2 rounded-lg ${bgColor}`}>
              <span className={`text-sm font-semibold ${changeColor}`}>
                {formatPriceChange(priceData.priceChange, selectedSymbol)}
              </span>
            </div>
          </div>

          {/* Last Update */}
          {priceData.lastUpdate && (
            <div className="flex items-center space-x-2 text-slate-400 text-sm">
              <Clock className="w-4 h-4" />
              <span>
                Updated: {new Date(priceData.lastUpdate).toLocaleTimeString('en-GB', {
                  hour12: false,
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketOverviewCard;