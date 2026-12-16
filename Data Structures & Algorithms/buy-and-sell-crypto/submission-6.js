class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice=prices[0];
        let max=0;
        let profit;
        for(let i=1;i<prices.length;i++){
            if(prices[i]<=minPrice){
                minPrice=prices[i]
            }
            else{
              profit=prices[i]-minPrice;
              if(max<profit){
                max=profit;
              }
            }
        }
        return max;
    }
}
