class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {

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
//Time Complexity=O(n)
//Space Complexity=O(1)
