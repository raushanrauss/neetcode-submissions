class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target, nums) {
        //  [2,1,5,1,5,3]
           let min=Infinity;
        for(let i=0;i<nums.length;i++){
             let sum=0;
            
            for(let j=i;j<nums.length;j++){
                 let count=0
                sum+=nums[j]
                if(sum>=target){
                   count+=(j-i+1)
                    if(min>count){
                        min=count;
                        
                    }
                   
                   break;
                }
               
            }
        }
        if(min===Infinity){
            return 0;
        }
        return min
    }
}
//Time Complexity=O(n2)
//Space Complexity=O(1)