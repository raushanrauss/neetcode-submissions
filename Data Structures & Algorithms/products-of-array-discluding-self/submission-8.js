class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        //[1,2,4,6]

        let n=nums.length;
        if(n==1){
            return nums;
        }
        let res=new Array(n);
        res[0]=1;
        for(let i=1;i<n;i++){
          res[i]=res[i-1]*nums[i-1]
        }
        let product=1;
       for(let i=n-1;i>=0;i--){
        res[i]=product*res[i];
        product *= nums[i]
       }
        return res;
    }
}

//Time Complexity=O(n);
//Space Complexity=O(1)
