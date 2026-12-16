class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        let i=0;
        let j=0;
        let mergeStr=""
        while(i<word1.length && j<word2.length){
                 mergeStr+=word1[i];
                 mergeStr+=word2[j];
                 i++;
                 j++;
        }
        
        while(i<word1.length){
            mergeStr+=word1[i];
            i++
        }
        while(j<word2.length){
            mergeStr+=word2[j];
            j++
        }
        return mergeStr
    }
    //Time Complexity=O(n)
    //Space Complexity=O(1)
}
