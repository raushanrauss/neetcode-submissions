class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
   
    findDuplicate(nums) {
         let obj={}
      for(let num of nums){
        if(obj[num]){
            return num;
        }
        else{
            obj[num]=1;
        }
      }
    }
}
