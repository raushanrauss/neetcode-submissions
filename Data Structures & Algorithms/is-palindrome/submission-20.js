class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
       
        //"tab a cat"
      let arr=[]
      for(let i=0;i<s.length;i++){
        if(/[a-zA-Z0-9]/.test(s[i])){
            arr.push(s[i].toLowerCase());
        }
      }
      console.log(arr)
      let i=0;
      let j=arr.length-1;
      while(i<j){
        if(arr[i]!=arr[j]){
            return false;
        }
        else{
            i++;
            j--;
        }
      }
      console.log(arr)
      return true;
    }
}
//Time Complexity=O(n);
//Space Complexity=O(n)
