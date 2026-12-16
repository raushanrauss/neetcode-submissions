class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let n=nums.length;
        let res=new Array(n);
        //product the left array
        res[0]=1;                        //[1,2,4,6]
                                            //res[1,1,2,8]
        for(let i=1;i<n;i++){
            res[i]=res[i-1]*nums[i-1]
        }
       
        //product the right array
        let rightProduct=1;
        for(let i=n-1;i>=0;i--){
            res[i]=res[i]*rightProduct;
            rightProduct=rightProduct*nums[i];
        }
        return res;
    }
}
//Time complexity=O(n)
//Space Complexity=O(n)
