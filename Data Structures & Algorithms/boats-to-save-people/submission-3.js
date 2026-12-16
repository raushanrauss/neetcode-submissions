class Solution {
    /**
     * @param {number[]} people
     * @param {number} limit
     * @return {number}
     */
    numRescueBoats(people, limit) {
        let sortedPeople=people.sort((a,b)=>a-b);
        let i=0;
        let j=sortedPeople.length-1;
        let boat=0;
        while(i<=j){
            if(sortedPeople[i]+sortedPeople[j]<=limit){
                i++;
                j--;
            }
            else{
                j--;

            }
            boat++;
        }
        return boat;
    }
}
