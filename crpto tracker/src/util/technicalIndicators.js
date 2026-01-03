/**
 * Technical indicators calculations for crypto tracker
 * Implementing exact formulas as used in TradingView and Binance
 */

// Store actual decimals from Binance API response
let symbolDecimalsCache = {};

// Set decimals for a symbol based on actual price precision from Binance
export const setSymbolDecimals = (symbol, price) => {
  if (!symbol || !price) return;
  
  const priceStr = price.toString();
  const decimalIndex = priceStr.indexOf('.');
  
  if (decimalIndex === -1) {
    symbolDecimalsCache[symbol] = 0;
    return;
  }
  
  // Count significant decimal places (ignore trailing zeros)
  const decimalPart = priceStr.substring(decimalIndex + 1);
  const significantDecimals = decimalPart.replace(/0+$/, '').length;
  
  // Ensure minimum of 2 decimals for better readability, max 8
  const finalDecimals = Math.max(2, Math.min(8, significantDecimals));
  symbolDecimalsCache[symbol] = finalDecimals;
};

// Get token decimals based on cached Binance precision or fallback
export const getTokenDecimals = (symbol) => {
  if (!symbol) return 2;
  
  // Return cached decimals from actual Binance data
  if (symbolDecimalsCache[symbol] !== undefined) {
    return symbolDecimalsCache[symbol];
  }
  
  return 2; // Default to 2 if not in cache
};

// Calculate Simple Moving Average (SMA)
export const calculateSMA = (data, period) => {
  const sma = [];
  
  // Need at least 'period' data points to calculate SMA
  if (data.length < period) {
    return [];
  }
  
  // Calculate SMA for each window of size 'period'
  for (let i = period - 1; i < data.length; i++) {
    const slice = data.slice(i - period + 1, i + 1);
    const sum = slice.reduce((total, candle) => total + candle.close, 0);
    sma.push({
      time: data[i].time,
      value: sum / period
    });
  }
  
  return sma;
};

// Calculate Exponential Moving Average (EMA) - TradingView/Binance compatible
export const calculateEMA = (data, period) => {
  const ema = [];
  
  // Need at least 'period' data points
  if (data.length < period) {
    return [];
  }
  
  // TradingView/Binance EMA calculation
  const alpha = 2 / (period + 1);
  
  // First EMA value is the first price
  let previousEMA = data[0].close;
  
  // Start from the first data point
  for (let i = 0; i < data.length; i++) {
    if (i === 0) {
      ema.push({
        time: data[i].time,
        value: previousEMA
      });
    } else {
      const currentEMA = alpha * data[i].close + (1 - alpha) * previousEMA;
      ema.push({
        time: data[i].time,
        value: currentEMA
      });
      previousEMA = currentEMA;
    }
  }
  
  return ema;
};

// Calculate RSI (Relative Strength Index)
export const calculateRSI = (data, period = 14) => {
  if (!data || data.length < period + 1) {
    return [];
  }

  const rsiData = [];
  let gains = [];
  let losses = [];
  
  // Calculate price changes
  for (let i = 1; i < data.length; i++) {
    const change = data[i].close - data[i - 1].close;
    gains.push(change > 0 ? change : 0);
    losses.push(change < 0 ? Math.abs(change) : 0);
  }
  
  // Calculate first average gain/loss (SMA)
  let avgGain = 0;
  let avgLoss = 0;
  
  for (let i = 0; i < period; i++) {
    avgGain += gains[i];
    avgLoss += losses[i];
  }
  
  avgGain /= period;
  avgLoss /= period;
  
  // Calculate first RSI
  const rs = avgGain / (avgLoss === 0 ? 0.0001 : avgLoss);
  const rsi = 100 - (100 / (1 + rs));
  
  rsiData.push({
    ...data[period],
    rsi: rsi
  });
  
  // Calculate subsequent RSI values using Wilder's smoothing
  for (let i = period + 1; i < data.length; i++) {
    const change = data[i].close - data[i - 1].close;
    const gain = change > 0 ? change : 0;
    const loss = change < 0 ? Math.abs(change) : 0;
    
    // Wilder's smoothing
    avgGain = ((avgGain * (period - 1)) + gain) / period;
    avgLoss = ((avgLoss * (period - 1)) + loss) / period;
    
    const newRs = avgGain / (avgLoss === 0 ? 0.0001 : avgLoss);
    const newRsi = 100 - (100 / (1 + newRs));
    
    rsiData.push({
      ...data[i],
      rsi: newRsi
    });
  }

  return rsiData;
};

// Calculate Stochastic RSI
export const calculateStochasticRSI = (data, rsiPeriod = 14, stochPeriod = 14, kSmooth = 3, dSmooth = 3) => {
  const minDataPoints = rsiPeriod + stochPeriod + Math.max(kSmooth, dSmooth);
  
  if (!data || data.length < minDataPoints) {
    return [];
  }

  // First calculate RSI
  const rsiData = calculateRSI(data, rsiPeriod);
  
  if (!rsiData || rsiData.length < stochPeriod) {
    return [];
  }
  
  const stochRSIResults = [];
  
  // Calculate raw Stochastic RSI
  for (let i = stochPeriod - 1; i < rsiData.length; i++) {
    const rsiSlice = rsiData.slice(i - stochPeriod + 1, i + 1);
    const rsiValues = rsiSlice.map(d => d.rsi);
    
    const minRSI = Math.min(...rsiValues);
    const maxRSI = Math.max(...rsiValues);
    const currentRSI = rsiData[i].rsi;

    // Calculate raw StochRSI
    const stochRSI = maxRSI - minRSI === 0 ? 0 : ((currentRSI - minRSI) / (maxRSI - minRSI)) * 100;
    
    stochRSIResults.push({
      ...rsiData[i],
      rawStochRSI: stochRSI
    });
  }
  
  // Apply K smoothing (SMA of raw StochRSI)
  const kValues = [];
  for (let i = kSmooth - 1; i < stochRSIResults.length; i++) {
    const slice = stochRSIResults.slice(i - kSmooth + 1, i + 1);
    const kValue = slice.reduce((sum, item) => sum + item.rawStochRSI, 0) / kSmooth;
    kValues.push({
      ...stochRSIResults[i],
      k: kValue
    });
  }
  
  // Apply D smoothing (SMA of K values)
  const finalResults = [];
  for (let i = dSmooth - 1; i < kValues.length; i++) {
    const slice = kValues.slice(i - dSmooth + 1, i + 1);
    const dValue = slice.reduce((sum, item) => sum + item.k, 0) / dSmooth;
    
    finalResults.push({
      ...kValues[i],
      stochRSI: kValues[i].k, // %K
      stochRSID: dValue       // %D
    });
  }
  
  return finalResults;
};

// Calculate MACD
export const calculateMACD = (data, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) => {
  const minDataPoints = Math.max(fastPeriod, slowPeriod) + signalPeriod;
  
  if (!data || data.length < minDataPoints) {
    return [];
  }

  // Calculate EMAs
  const fastEMA = calculateEMA(data, fastPeriod);
  const slowEMA = calculateEMA(data, slowPeriod);
  
  if (!fastEMA || !slowEMA || fastEMA.length === 0 || slowEMA.length === 0) {
    return [];
  }

  // Calculate MACD line (fast EMA - slow EMA)
  const macdLine = [];
  const minLength = Math.min(fastEMA.length, slowEMA.length);
  
  for (let i = 0; i < minLength; i++) {
    if (fastEMA[i] && slowEMA[i] && fastEMA[i].time === slowEMA[i].time) {
      macdLine.push({
        time: fastEMA[i].time,
        close: fastEMA[i].value - slowEMA[i].value
      });
    }
  }

  if (macdLine.length < signalPeriod) {
    return [];
  }

  // Calculate Signal line (EMA of MACD line)
  const signalEMA = calculateEMA(macdLine, signalPeriod);
  
  if (!signalEMA || signalEMA.length === 0) {
    return [];
  }

  // Combine MACD, Signal, and Histogram
  const result = [];
  
  for (let i = 0; i < signalEMA.length; i++) {
    if (i < macdLine.length) {
      const macdValue = macdLine[i].close;
      const signalValue = signalEMA[i].value;
      const histogram = macdValue - signalValue;
      
      result.push({
        time: macdLine[i].time,
        timestamp: macdLine[i].time,
        macd: macdValue,
        signal: signalValue,
        histogram: histogram
      });
    }
  }

  return result;
};