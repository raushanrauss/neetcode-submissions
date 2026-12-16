class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str=[];
        for(let i=0;i<s.length;i++){
            let ch=s[i];
            if(/[a-zA-Z0-9]/.test(ch)){
                str.push(ch.toLowerCase());
            }
        }
        let i=0;
        let j=str.length-1;
        while(i<j){
            if(str[i]==str[j]){
                i++;
                j--;
            }
            else{
                return false;
            }
        }
        return true;
    }
}
