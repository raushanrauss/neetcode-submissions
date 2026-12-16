class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        let n=nums.length;
        if(n==1){
            return n;
        }
       let i=0;
       let j=i+1;
       let k=1;
       while(i<n && j<n){
        if(nums[i]==nums[j]){
            j++;
        }
        else{
            i++;
            nums[i]=nums[j];
            k++;
        }
       }
       return k;
    }
}
