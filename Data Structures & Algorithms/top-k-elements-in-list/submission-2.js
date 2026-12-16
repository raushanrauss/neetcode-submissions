class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // 1,2,2,3,3,3
        let obj={};
        let res=[];
        for(let i=0;i<nums.length;i++){
            if(obj[nums[i]]){
                obj[nums[i]]+=1;
            }
            else{
                obj[nums[i]]=1;
            }
        }
      
       const sorted=Object.keys(obj).sort((a,b)=>obj[b]-obj[a])
  

          return sorted.slice(0,k).map(Number);
    }
}
