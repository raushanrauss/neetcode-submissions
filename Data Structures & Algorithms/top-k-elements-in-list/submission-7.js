class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        //[1,2,2,3,3,3]  //{1:1,2:2,3:3}
        //Brute force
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
      console.log("sorted",sorted)
      let res=[]
      for(let i=0;i<k;i++){
        res.push(sorted[i]);
      }
        
        return res;
        
    }
}
