class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length!=t.length){
            return false
        }
        let str="abcdefghijklmnopqrstuvwxyz"
        function getCharIndex(ch){
             for(let i=0;i<26;i++){
                if(str[i]==ch){
                    return i;
                }
             }
             return -1;
        }
        let arr=new Array(26).fill(0)
        for(let i=0;i<s.length;i++){
            arr[getCharIndex(s[i])]++
            arr[getCharIndex(t[i])]--;
        }
        for(let i=0;i<26;i++){
              if(arr[i]!=0){
                return false;
              }
        }
        return true;

    }
}
