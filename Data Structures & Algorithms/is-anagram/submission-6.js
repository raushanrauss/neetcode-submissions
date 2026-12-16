class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length!=t.length){
            return false;
        }
        let obj1={};
        let obj2={};
        for(let ch of s){
            if(obj1[ch]){
                obj1[ch]++;
            }
            else{
                obj1[ch]=1;
            }
        }
        for(let ch of t){
            if(obj2[ch]){
                obj2[ch]++;
            }
            else{
                obj2[ch]=1;
            }
        }
        for(let key in obj1){
            if(obj1[key]!=obj2[key]){
                return false;
            }
        }
        return true;
    }
    
    }
    //Space Complexity=O(n);
    //Time Complexity=O(s+t)

