class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        //[1,4,1,2]
        if(nums.length==0){
            return nums;
        }
       
        let j=0;
        let n=nums.length*2;
        for(let i=nums.length;i<n;i++){
            nums[i]=nums[j]
            j++;
        }
        return nums;

    }
}
