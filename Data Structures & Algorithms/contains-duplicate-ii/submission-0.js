class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        //[1,2,3,1]
        //Frute Force
       let n=nums.length;
       for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            if(i!==j && nums[i]==nums[j] && Math.abs(i-j)<=k){
                return true;
            }
        }
       }
       return false;
        
    }
}
