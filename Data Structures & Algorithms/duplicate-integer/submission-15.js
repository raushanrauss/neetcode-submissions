class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //Brute Force
        //[1,2,3,1,2,3]
        if(nums.length<2){
            return false;
        }
        let obj={};
        for(let num of nums){
            if(obj[num]){
                return true;
            }
            else{
                obj[num]=1;
            }
        }
        return false;
      
    }
    //Time Complexity= O(n) 
    //Space Complexity=O(n)
}
