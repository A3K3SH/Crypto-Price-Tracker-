/**
 * Smart price formatting utility
 */
import { getTokenDecimals } from './technicalIndicators';

export const formatPrice = (price, symbol = null) => {
  if (!price) return '0';
  
  const decimals = symbol ? getTokenDecimals(symbol) : 2;
  
  return price.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

export const formatPriceChange = (change, symbol = null) => {
  if (!change) return '0';
  
  const decimals = symbol ? getTokenDecimals(symbol) : 2;
  const sign = change >= 0 ? '+' : '';
  
  return sign + change.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

export const formatPercentage = (percentage) => {
  if (percentage === null || percentage === undefined) return '0.00';
  
  const sign = percentage >= 0 ? '+' : '';
  return sign + percentage.toFixed(2);
};