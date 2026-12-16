class Solution {
    /**
     * @param {number} x
     * @return {number}
     */
    reverse(x) {
        let reverseInt = 0;
        let sign = x < 0 ? -1 : 1;  // Determine the sign of x
        x = Math.abs(x);  // Work with positive equivalent of x

        while (x > 0) {
            let digit = x % 10;  // Extract the last digit
            x = Math.floor(x / 10);  // Remove the last digit from x
            
            // Check for overflow/underflow
            if (reverseInt > (Math.pow(2, 31) - 1 - digit) / 10) {
                return 0;  // Return 0 if reversing causes overflow
            }
            
            reverseInt = reverseInt * 10 + digit;  // Build the reversed number
        }

        return reverseInt * sign;  // Apply the original sign to the result
    }
}
