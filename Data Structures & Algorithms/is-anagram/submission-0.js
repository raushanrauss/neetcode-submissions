class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        let a=s.toLowerCase().split("").sort().join("")
        let b=t.toLowerCase().split("").sort().join("")
        return a==b;
    }
}
