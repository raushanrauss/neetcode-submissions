class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
    let n=nums.length;
    let map={}
  
    for(let i=0;i<n;i++){
        let num=nums[i]
        if(num in map){
         if(i-map[num]<=k){
              return true;
             }
        }
          
            map[num]=i
    
        
    }
    return false;
    
    }
   

    //Time Complexity=O(n)
    //Space Complexity=O(n)
}
