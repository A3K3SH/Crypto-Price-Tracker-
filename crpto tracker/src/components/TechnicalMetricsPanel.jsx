import { useState } from 'react';
import { Activity, BarChart3, Gauge } from 'lucide-react';
import TimeframeSelector from './TimeframeSelector';
import { calculateStochasticRSI, calculateMACD } from '../utils/technicalIndicators';

const TechnicalMetricsPanel = ({ candleData }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('4h');

  const timeframes = [
    { key: '1h', label: '1H' },
    { key: '4h', label: '4H' },
    { key: 'daily', label: 'Daily' }
  ];

  const currentData = candleData[selectedTimeframe] || [];

  // Calculate indicators
  const stochRSIData = currentData.length > 0 ? calculateStochasticRSI(currentData) : [];
  const macdData = currentData.length > 0 ? calculateMACD(currentData) : [];

  const latestStochRSI = stochRSIData.length > 0 ? stochRSIData[stochRSIData.length - 1] : null;
  const latestMACD = macdData.length > 0 ? macdData[macdData.length - 1] : null;

  // StochRSI status
  const getStochRSIStatus = (value) => {
    if (value >= 80) return { label: 'Overbought', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' };
    if (value <= 20) return { label: 'Oversold', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
    return { label: 'Neutral', color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30' };
  };

  // MACD status
  const getMACDStatus = (histogram) => {
    if (histogram > 0) return { label: 'Bullish', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' };
    if (histogram < 0) return { label: 'Bearish', color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' };
    return { label: 'Neutral', color: 'text-slate-400', bg: 'bg-slate-500/10', border: 'border-slate-500/30' };
  };

  const stochRSIValue = latestStochRSI?.stochRSI || 0;
  const stochRSIStatus = getStochRSIStatus(stochRSIValue);

  const macdHistogram = latestMACD?.histogram || 0;
  const macdStatus = getMACDStatus(macdHistogram);

  return (
    <div className="glass-card-hover rounded-2xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-450 flex items-center justify-center">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white">Technical Metrics</h3>
        </div>
        <TimeframeSelector
          timeframes={timeframes}
          selected={selectedTimeframe}
          onSelect={setSelectedTimeframe}
        />
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Stochastic RSI */}
        <div className="bg-slate-800/30 rounded-xl p-4 space-y-3 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Gauge className="w-5 h-5 text-purple-400" />
              <span className="font-semibold text-slate-200">Stoch RSI</span>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${stochRSIStatus.bg} ${stochRSIStatus.border} border`}>
              <span className={stochRSIStatus.color}>{stochRSIStatus.label}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-white price-display">{stochRSIValue.toFixed(1)}</span>
              <span className="text-slate-400 text-sm">/ 100</span>
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  stochRSIValue >= 80 ? 'bg-red-500' : stochRSIValue <= 20 ? 'bg-emerald-500' : 'bg-cyan-450'
                }`}
                style={{ width: `${stochRSIValue}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* MACD */}
        <div className="bg-slate-800/30 rounded-xl p-4 space-y-3 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <BarChart3 className="w-5 h-5 text-cyan-450" />
              <span className="font-semibold text-slate-200">MACD</span>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${macdStatus.bg} ${macdStatus.border} border`}>
              <span className={macdStatus.color}>{macdStatus.label}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-baseline space-x-2">
              <span className={`text-3xl font-bold price-display ${macdStatus.color}`}>
                {macdHistogram.toFixed(4)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-400">MACD:</span>
                <span className="ml-1 text-white font-mono">{latestMACD?.macd.toFixed(4) || '0'}</span>
              </div>
              <div>
                <span className="text-slate-400">Signal:</span>
                <span className="ml-1 text-white font-mono">{latestMACD?.signal.toFixed(4) || '0'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalMetricsPanel;