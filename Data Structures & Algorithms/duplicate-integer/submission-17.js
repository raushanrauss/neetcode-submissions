class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        if(nums.length<2){
            return false;
        }
        // nums=[1,2,3,1,2,3]
        let obj={}
        let i=0;
        let n=nums.length;
        while(i<n){
            if(obj[nums[i]]){
                return true;
            }
            else {
                obj[nums[i]]=true;
                i++;
            }
        }
        return false;

    }
}
