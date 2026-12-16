class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let obj={}
        for(let num of nums){
           if(obj[num]){
            obj[num]++;
            // obj[num]=false;
           }
           else{
            obj[num]=1;
           }

        }
        let flag=false;
        for(let key in obj){
            if(obj[key]>1){
                flag=true;
            }
        }
        if(flag){
            return true;
        }
        else{
            return false;
        }
        
    }
}
