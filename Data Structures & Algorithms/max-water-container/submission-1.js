class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
//area=h*w;
//h=min height;
//wid=j-i
let i=0;
let j=heights.length-1;
let maxAmount=0;
while(i<j){
    let height=Math.min(heights[i],heights[j]);
    let width=j-i;
    let area= height*width;
   maxAmount=Math.max(maxAmount,area);
    if(heights[i]>heights[j]){
        j--;
    }
    else{
        i++;
    }
}
return maxAmount;
    }
}
