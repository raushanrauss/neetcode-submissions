class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
       
      let obj={
        '}':'{',
        ']':'[',
        ')':'('
        
      }  
      let arr=[];
      for(let char of s){
        if(char==='[' || char==='{'||char==='('){
            console.log(char)
            arr.push(char)
        }
        else if(obj[char]===arr[arr.length-1]){
            arr.pop()
        }
        else{
            arr.push(char)
        }
      }
      console.log(arr);
      if(arr.length==0){
        return true
      }
      else{
      return false;
      }
      
    }
}
