class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    majorityElement(nums) {
        //Brute Force
        if(nums.length==1){
            return nums[0];
        }
        let obj={}
        for(let i=0;i<nums.length;i++){
            let num=nums[i]
            if(obj.hasOwnProperty(num)){
                obj[num]++;
            }
            else{
                obj[num]=1;
            }
        }
        let max=0;
        let ans=0
        for(let key in obj){
            if(obj[key]>max){
                max=obj[key];
                ans=key
            }
        }
        console.log(max)
    return ans;
    }
}
//Time Complexity=O(n)
//Space Complexity=O(n)
