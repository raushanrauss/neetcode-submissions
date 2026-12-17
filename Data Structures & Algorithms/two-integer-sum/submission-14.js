class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        let map=new Map()
      
        for(let i=0;i<nums.length;i++){
           let  checkTarget=target-nums[i]
            if(map.has(checkTarget)){
                return [map.get(checkTarget),i]
            }
            else{
                map.set(nums[i],i);
            }
        }
    }
}
