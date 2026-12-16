class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        
        //[2,10,10,30,30,30]
        let j=0;
        for(let i=1;i<nums.length;i++){
            if(nums[i]==nums[j]){
                continue;
            }
            else{
                j++;
                nums[j]=nums[i]
            }
        }
        return j+1;
       
        
    }
}
//Time Complexity=O(n)
//Space Complexity=O(1)
