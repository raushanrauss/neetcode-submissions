class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit=0
       if(prices.length==1){
        return profit;
       } 
       let smallestStock=prices[0];
       
       let maxProfit=0;
       for(let i=1;i<prices.length;i++){
          if(prices[i]<=smallestStock){
              smallestStock=prices[i]
          }
          else{
               profit=prices[i]-smallestStock;
               if(profit>maxProfit){
                maxProfit=profit;
               }
          }
       
        
       }
         return maxProfit;
    }
}
