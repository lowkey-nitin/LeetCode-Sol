var maxProfit = function(prices) {
    let left = 0;
    let maxProfit = 0;
    for (let right = 1; right < prices.length; right++) {
        if (prices[right] < prices[left]) {
            left = right;
        }
        else {
            let profit = prices[right] - prices[left];
            maxProfit = Math.max(maxProfit, profit);
        }
    }
    return maxProfit;
};