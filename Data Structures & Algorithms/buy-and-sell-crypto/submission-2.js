class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        //Brute Force
          let maxPro=0
            let max=0;
        for(let i=0;i<prices.length-1;i++){
            
          
            

            for(let j=i+1;j<prices.length;j++){
                
              let  profit=(prices[j]-prices[i]);
                 if(profit>max){
                    max=profit
                 }
          }
          
           
            // console.log(max)
        }
        console.log(max)
        return max;
    }
}
