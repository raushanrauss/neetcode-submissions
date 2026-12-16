class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        
        //[-1,0,1,2,-1,-4]  i=0 left=1 right=5
        //[0,0,0,0]
        let arr=[]
       let sortedArr=nums.sort((a,b)=>a-b)
       let n=sortedArr.length;
        for(let i=0;i<n-2;i++){
            if(sortedArr[i]===sortedArr[i-1] && i>0){
                continue;
            }
            let left=i+1;
            let right=n-1;
            while(left<right){
               let sum=sortedArr[i]+sortedArr[left]+sortedArr[right]
               if(sum==0){
                arr.push([sortedArr[i],sortedArr[left],sortedArr[right]])
                left++;
                right--;
                while(left<right && sortedArr[left]==sortedArr[left-1]){
                   
                        left++
                    
                }
                 while(left<right && sortedArr[right]==sortedArr[right+1]){
                   right--;
                }
               }
               else if(sum>0){
                right--;
               }
               else{
                left++;
               }
            }
        }
        return arr;
         
       
    //    let arr=new Set()
    //     for(let i=0;i<n-2;i++){
    //         for(let j=i+1;j<n-1;j++){
    //             for(let k=j+1;k<n;k++){
    //                 if(nums[i]+nums[k]+nums[j]===0){
    //                     const triplet=[nums[i],nums[j],nums[k]].sort((a,b)=>a-b)
    //                     arr.add(triplet.toString())
    //                 }
    //             }
    //         }
    //         return arr;
    //     }
    }
}
