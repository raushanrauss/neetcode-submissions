class Solution {
    /**
     * @param {number[]} nums1
     * @param {number} m
     * @param {number[]} nums2
     * @param {number} n
     * @return {void} Do not return anything, modify nums1 in-place instead.
     */
    merge(nums1, m, nums2, n) {
//Merge sorted Arr;
  //nums1=[10,20,20,40,0,0] [1,2]
     
      let k=(m+n)-1;
      let i=m-1;
      let j=n-1;
      while(i>=0 && j>=0 && k>=0){
        if(nums1[i]>nums2[j]){
            nums1[k]=nums1[i];
            i--;
        }
        else if(nums1[i]<nums2[j]){
            nums1[k]=nums2[j];
            j--;
        }
        else{
            nums1[k]=nums2[j];
            j--;
            i--;
        }
        k--;
      }
      while(k>=0 && j>=0){
        nums1[k]=nums2[j];
        k--;
        j--;
      }
     
    }
}
