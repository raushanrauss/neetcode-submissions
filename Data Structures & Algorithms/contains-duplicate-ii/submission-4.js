class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        const map = {};  // Stores last seen index of each number

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];
            if (map.hasOwnProperty(num)) {
                if (i - map[num] <= k) {
                    return true;  // Found a nearby duplicate
                }
            }
            map[num] = i;  // Update the latest index of the number
        }

        return false;  // No nearby duplicates found
    }
}
