class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    majorityElement(nums) {
        //[5,2,3,2,2,2,2,5,5,5]
        //Brute Force
        let n=Math.floor(nums.length/3);
        let obj={}
       
        let arr=[]
        for(let num of nums){
            if(obj[num]){
                obj[num]++;
            }
            else{
                obj[num]=1;
            }
        }
       
        for(let key in obj){
            if(obj[key]>n){
                
              arr.push(Number(key));
            }
        }
        
        return arr;
            }
}
