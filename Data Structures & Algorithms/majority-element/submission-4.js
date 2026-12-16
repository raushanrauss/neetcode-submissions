class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        //Brute Force
        if(nums.length==1){
            return nums[0];
        }
       let count=0;
       let candidate=null
       for(let num of nums){
         if(count==0){
            candidate=num;
         }
         count+=(num==candidate?+1:-1)
       }
       return candidate;
    }
}
//Time Complexity=O(n)
//Space Complexity=O(n)
