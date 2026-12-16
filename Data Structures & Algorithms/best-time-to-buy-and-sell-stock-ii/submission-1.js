class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minPrice=Infinity;
        let profit=0;
        for(let price of prices){
            if(minPrice>price){
                minPrice=price
            }
            else{
                profit+=(price-minPrice)
                 minPrice=price;
            }
        }
        return profit;
    }
}
