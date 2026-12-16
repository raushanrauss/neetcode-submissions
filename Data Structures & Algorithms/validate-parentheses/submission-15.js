class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let obj={
            ']':'[',
            '}':'{',
            ')':'('
        }
        let arr=[];
        for(let i=0;i<s.length;i++){
            if(s[i]=='{' || s[i]=='[' || s[i]=='('){
                arr.push(s[i])
            }
            else{
                console.log(arr[arr.length-1],obj[s[i]])
                if(arr[arr.length-1]==obj[s[i]]){
                    arr.pop();
                }
                else{
                    return false;
                }
            }
        }
        if(arr.length==0){
            return true;
        }
        else{
            return false;
        }
    }
}
