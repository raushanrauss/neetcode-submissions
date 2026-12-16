class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        //[5,5,1,1,1,5,5]  //5,5,5,5,1,1,1
        //5  //max=2
        //[7]
        if(nums.length==1){
            return nums[0];
        }
        nums.sort();
        let k=Math.floor(nums.length/2)
         let max=1;
         for(let i=1;i<nums.length;i++){
            if(nums[i]==nums[i-1]){
                max++;
                if(max>k){
                    return nums[i];
                }
            }
         }
        return 2;
    }
}
