class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //Brute Force
        //[1,2,3,1,2,3]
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
}
