class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {    // [[7,1,5,3,6,4]]
        let max=prices[0];
        let maxProfit=0;
        let profit=0;
        for(let i=1;i<prices.length;i++){          //i=2 max=1
            // console.log("max",max)
            if(max>prices[i]){
                max=prices[i];
                // /console.log("max",max)
            }
            else{
                 profit=prices[i]-max;
                
                 
            }
            maxProfit=Math.max(profit,maxProfit);
           
            
          
          
           
        }
        return maxProfit;
    }
}
