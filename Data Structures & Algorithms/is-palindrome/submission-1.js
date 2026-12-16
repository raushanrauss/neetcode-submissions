class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let updateStr=s.toLowerCase().split(" ").join("").replace(/[^a-zA-Z0-9]/g,"");
        let rev=s.toLowerCase().split(" ").join("").replace(/[^a-zA-Z0-9]/g,"").split("").reverse().join("")
        return rev===updateStr;
    }
}
