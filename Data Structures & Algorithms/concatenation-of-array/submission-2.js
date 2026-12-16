class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        let n=nums.length;
        if(nums.length==0){
            return nums;
        }
        let j=0;
        for(let i=n;i<2*n;i++){
          nums[i]=nums[j]
         
          j++;  
        }
        return nums;
    }
}
