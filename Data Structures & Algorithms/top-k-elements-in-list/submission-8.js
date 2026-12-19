class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // 1. Count frequencies of each number
        const freqMap = new Map();
        for (const num of nums) {
            freqMap.set(num, (freqMap.get(num) || 0) + 1);
        }

        // 2. Group numbers into buckets where index = frequency
        const buckets = Array.from({ length: nums.length + 1 }, () => []);
        for (const [num, count] of freqMap.entries()) {
            buckets[count].push(num);
        }

        // 3. Collect top k elements starting from the highest frequency
        const result = [];
        for (let i = buckets.length - 1; i > 0; i--) {
            for (const num of buckets[i]) {
                result.push(num);
                if (result.length === k) {
                    return result;
                }
            }
        }

        return result;
    }
}

