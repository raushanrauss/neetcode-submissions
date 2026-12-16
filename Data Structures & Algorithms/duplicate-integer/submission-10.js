class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //[1,2,3,1,2,3]
        if(nums.length<2){
            return false;
        }
       let obj={};
       for(let i=0;i<nums.length;i++){
        if(obj[nums[i]]){
            obj[nums[i]]++;
        }
        else{
            obj[nums[i]]=1;
        }
       }
       let flag=false
       for(let key in obj){
        if(obj[key]>1){
            flag=true;
        }
       }
       return flag;

    }
}
//Time Complexity-O(n)
//Space Complexity=O(n)