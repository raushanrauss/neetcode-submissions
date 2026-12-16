class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrices=prices[0];
        let maxProfit=0;
        for(let i=1;i<prices.length;i++){
            let profit=0;
            if(minPrices>prices[i]){
                minPrices=prices[i];
            }
            else{
                profit=prices[i]-minPrices
                maxProfit=Math.max(maxProfit,profit);
            }
        }
        return maxProfit;
    }
}
