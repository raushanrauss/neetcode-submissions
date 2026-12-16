class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let i=0;
        let j=numbers.length-1;
        let arr=[]
        while(i<j){
            if(numbers[i]+numbers[j]==target){
                arr[0]=i+1;
                arr[1]=j+1;
                break;
            }
           else if(numbers[i]+numbers[j]>target){
            j--
           }
           else{
            i++;
           }
        }
        
        console.log(arr)
        return arr;
    }
}
