class Solution {
    public int maxProfit(int[] prices) {
        //10 1 5 6 7 1 //[7,1,5,3,6,4]
         int max=0;
        for(int i=0;i<prices.length;i++){
           
          for(int j=i+1;j<prices.length;j++){
            if(prices[i]<prices[j]){
               int diff=prices[j]-prices[i];
                if(max<diff){
                    max=diff;
                }
            }
          }
         
        }
        return max;
    }
}
