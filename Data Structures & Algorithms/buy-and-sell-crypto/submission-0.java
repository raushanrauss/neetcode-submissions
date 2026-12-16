class Solution {
    public int maxProfit(int[] prices) {
    //   10 1 5 6 7 1
    int max1=0;
     for(int i=0;i<prices.length-1;i++){
        int max=0;
        for(int j=i+1;j<prices.length;j++){
            if(prices[i]<prices[j]){
                int diff=prices[j]-prices[i];
                max=Math.max(max,diff);
            }
        }
        max1=Math.max(max1,max);

     }
     return max1;
    }
}
