class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let obj={};
        for(let num of nums){
            if(obj[num]){
                obj[num]++;
            }
            else{
                obj[num]=1;
            }
        }
        let sorted=Object.keys(obj).sort((a,b)=>obj[b]-obj[a]);
         return sorted.slice(0,k).map(Number);
    }
}
//Time Complexity=O(n)
//Space Complexity=O(n)
