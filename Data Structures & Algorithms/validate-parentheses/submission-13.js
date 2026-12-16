class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {   //([{}])
        let obj={
            '}':'{',
            ')':'(',
            ']':'['
        }
        let arr=[]
        for(let i=0;i<s.length;i++){
            if(s[i]=='(' || s[i]=='{' || s[i]=='['){
                arr.push(s[i]);
            }
            else{
                if(arr[arr.length-1]==obj[s[i]]){
                    arr.pop();
                }
                else{
                    arr.push(s[i]);
                    break;
                }
            }

        }
        ;
        return arr.length==0;
    }
}
