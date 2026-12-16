class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        //[-1,0,2,4,6,8]
        let l=0;
        let r=nums.length-1;
        while(l<=r){
            let mid=Math.floor((l+r)/2);
            if(nums[mid]==target){
                return mid;         //-1,0,2,4,6,8    //6
            }
            else if(nums[mid]>target){
                r=mid-1
            }
            else{
                l=mid+1;
            }
        }
        return -1;
    }
}
