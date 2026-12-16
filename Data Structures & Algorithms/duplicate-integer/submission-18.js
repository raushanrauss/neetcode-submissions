class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let findDuplicate={};
        let i=0;
        let n=nums.length;
        if(n==1){
            return false
        }
        while(i<n){
            if(findDuplicate[nums[i]]){
                return true;
            }
            else{
                findDuplicate[nums[i]]=1;
            }
            i++;
        }
        return false;
    }
}
