class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let i=0;
        let j=numbers.length-1;
        while(i<j){
            if(numbers[i]+numbers[j]==target){
                numbers[0]=i+1;
                numbers[1]=j+1
                break;
            }
           else if(numbers[i]+numbers[j]>target){
            j--
           }
           else{
            i++;
           }
        }
        
        console.log(numbers.slice(0,2))
        return numbers.slice(0,2)
    }
}
