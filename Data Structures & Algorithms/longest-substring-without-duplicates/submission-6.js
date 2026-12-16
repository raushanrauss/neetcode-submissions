class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let set=new Set();
        let maxLength=0;
        let left=0;
        for(let right=0;right<s.length;right++){
            let char=s[right]
            while(set.has(char)){
                set.delete(s[left])
                left++;
            }
            set.add(char);
            maxLength=Math.max(maxLength,right-left+1)
        }
        return maxLength;
    }
}
//Time Complexity=O(n);
//Space Complexity=O(n);