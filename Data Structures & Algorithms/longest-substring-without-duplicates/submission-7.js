class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        //zxyzxyz
        let set=new Set();
        let maxLength=0;
        let start=0;
        let end=0;
        while(end<s.length){
            let char=s[end];
            while(set.has(char)){
                set.delete(s[start]);
                start++;
            }
            set.add(char);
            maxLength=Math.max(maxLength,end-start+1)
            end++;
        }
        return maxLength;

    }
}
