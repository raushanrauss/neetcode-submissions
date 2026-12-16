class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        //zxyzxyz
        //Brute Force
        let longest=0;
        for(let i=0;i<s.length;i++){
           
            let obj={}
            let count=0;
            for(let j=i;j<s.length;j++){
              if(!obj[s[j]]){
                count++;
              }
              else{
                count=0;
              }
              obj[s[j]]=true;
              if(count>longest){
                longest=count;
              }
            }
        }
        return longest;
        
    }
}
