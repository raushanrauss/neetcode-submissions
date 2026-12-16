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
            console.log(w)
            let h=Math.min(heights[i],heights[j]);
            console.log(h)
            let area=w*h;
            console.log(area)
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
