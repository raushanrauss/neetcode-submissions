class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        //[1,2,3,3]
         let obj={}
         for(let i=0;i<nums.length;i++){
            let num=nums[i]
            if(obj[num]){
                obj[num]++;
            }
            else{
                obj[num]=1
            }
         }
       
         for(let key in obj){
          
            if(obj[key]>1){
                return true;
            }
         }
         return false;
    }
}
