class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
//Brute Force
    //[0,1,2,2,3,0,4,2]  val=3
    let j=0;
    for(let i=0;i<nums.length;i++){
        if(nums[i]==val){
            continue;
        }
        else{
            nums[j]=nums[i]
            j++;
        }

    }
   return j;
    }
}
