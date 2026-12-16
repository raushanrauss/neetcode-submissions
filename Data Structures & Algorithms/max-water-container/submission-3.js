class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let i=0;
        let j=heights.length-1;
        let max=-Infinity;

        while(i<j){
            let w=j-i;
          
            let h=Math.min(heights[i],heights[j]);
         
            let area=w*h;
            
            max=Math.max(area,max);
           
            if(heights[i]>heights[j]){
                j--;
            }
            else{
                i++;
            }
        }
        return max;
    }
}
