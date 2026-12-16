class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        let n=nums.length;
        let k= n/2;
        let obj={}
        for(let num of nums){
           if(obj[num]){
            obj[num]++;
           }
           else{
            obj[num]=1;
           }
        }
        console.log(k)
        let max=0;
        let keys;
        for(let key in obj){
            if(obj[key]>max && obj[key]>k){
                max=obj[key];
                keys=key
                
            }
        }
        return keys;
    }
}
