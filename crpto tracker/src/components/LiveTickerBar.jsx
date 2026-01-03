import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const LiveTickerBar = ({ pairs, onSelectPair }) => {
  const [tickerData, setTickerData] = useState([]);

  useEffect(() => {
    if (!pairs || pairs.length === 0) return;

    // Create WebSocket connections for top pairs
    const topPairs = pairs.slice(0, 10);
    const connections = [];

    topPairs.forEach(symbol => {
      const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@ticker`);
      
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        setTickerData(prev => {
          const existing = prev.find(item => item.symbol === data.s);
          const newData = {
            symbol: data.s,
            price: parseFloat(data.c),
            change: parseFloat(data.P)
          };
          
          if (existing) {
            return prev.map(item => item.symbol === data.s ? newData : item);
          } else {
            return [...prev, newData];
          }
        });
      };

      connections.push(ws);
    });

    return () => {
      connections.forEach(ws => ws.close());
    };
  }, [pairs]);

  // Duplicate ticker data for seamless loop
  const duplicatedData = [...tickerData, ...tickerData];

  return (
    <div className="bg-slate-900/80 border-b border-cyan-450/20 overflow-hidden">
      <div className="ticker-tape py-3">
        <div className="ticker-content">
          {duplicatedData.map((item, index) => (
            <div
              key={`${item.symbol}-${index}`}
              onClick={() => onSelectPair && onSelectPair(item.symbol)}
              className="inline-flex items-center px-6 cursor-pointer hover:bg-slate-800/50 transition-colors duration-200"
            >
              <span className="font-semibold text-slate-200 mr-2">{item.symbol}</span>
              <span className="price-display text-white mr-2">
                ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 8 })}
              </span>
              <span className={`flex items-center text-sm font-medium ${item.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {item.change >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                {Math.abs(item.change).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTickerBar;