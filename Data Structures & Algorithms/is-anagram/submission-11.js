class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        //  racecar
        // carrace
        if(s.length!==t.length){
            return false;
        }
        // Brute force
        let obj1={}
        let obj2={}
        for(let i=0;i<s.length;i++){
            if(obj1[s[i]]){
               obj1[s[i]]++;
            }
            else{
                obj1[s[i]]=1;
            }
        }
         for(let i=0;i<t.length;i++){
            if(obj2[t[i]]){
               obj2[t[i]]++;
            }
            else{
                obj2[t[i]]=1;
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
