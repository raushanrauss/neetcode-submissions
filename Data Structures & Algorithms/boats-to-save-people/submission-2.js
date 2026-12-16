class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people, limit) {
        //[3,3,4,5]  //5        //[1,2,2,3,3] //3
       let arr=people.sort((a,b)=>a-b);
       let boat=0;  //1
       let i=0;
       let j=arr.length-1;
       while(i<=j){
        if(arr[i]+arr[j]<=limit){
           
            i++;
            j--;
        }
        else {
            
            j--;
        }
         boat++;
       }
       return boat;
      
    }
}
