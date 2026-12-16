

class Solution {
    public boolean isValid(String s) {
        Stack<Character> st = new Stack<>();
        
        // If the string length is 1, it's automatically invalid
        if (s.length() == 1) {
            return false;
        }
        
        // Iterate through each character in the string
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            
            // Push opening brackets onto the stack
            if (ch == '{' || ch == '(' || ch == '[') {
                st.push(ch);
            } 
            // Check for closing brackets
            else if (ch == '}' || ch == ')' || ch == ']') {
                // If stack is empty, there is no matching opening bracket
                if (st.isEmpty()) {
                    return false;
                }
                
                // Check if the top of the stack matches the closing bracket
                char top = st.pop();
                if ((ch == '}' && top != '{') ||
                    (ch == ')' && top != '(') ||
                    (ch == ']' && top != '[')) {
                    return false;
                }
            } else {
                // If it's not a bracket, continue (though problem description implies all characters are brackets)
                continue;
            }
        }
        
        // If the stack is empty at the end, all brackets are matched
        return st.isEmpty();
    }
}
