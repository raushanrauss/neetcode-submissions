class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let set=new Set();
        let maxLength=0;
        let left=0;
        for(let i=0;i<s.length;i++){
            let char=s[i]
            while(set.has(char)){
                set.delete(s[left])
                left++;
            }
            set.add(char);
            maxLength=Math.max(maxLength,i-left+1)
        }
        return maxLength;
    }
}
//Time Complexity=O(n);
//Space Complexity=O(n);