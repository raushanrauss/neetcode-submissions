class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    missingNumber(nums) {
        //1,2,3
        let n=nums.length;
        let sum1=(n*(n+1))/2
        let actualSum=nums.reduce((acc,curr)=>acc+curr,0);
        return sum1-actualSum;
    }
}
