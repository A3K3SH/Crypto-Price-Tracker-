/**
 * Fear & Greed Index API utilities
 */

export const fetchFearGreedIndex = async () => {
  try {
    const response = await fetch('https://api.alternative.me/fng/?limit=1');
    const data = await response.json();
    
    if (data && data.data && data.data.length > 0) {
      return {
        value: parseInt(data.data[0].value),
        classification: data.data[0].value_classification,
        timestamp: parseInt(data.data[0].timestamp)
      };
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching Fear & Greed Index:', error);
    return null;
  }
};