function reverseString(str) {
    // Base case: if the string has 0 or 1 character, return it as is
    if (str.length <= 1) {
        return str;
    }
    // Recursive case: take the last character and concatenate with reversed remainder
    return str[str.length - 1] + reverseString(str.slice(0, str.length - 1));
}

// Test cases
console.log(reverseString("hello"));       // "olleh"
console.log(reverseString("recursion"));   // "noisrucer"
console.log(reverseString("a"));           // "a"
console.log(reverseString(""));            // ""
console.log(reverseString("LaunchCode"));  // "edoC hcnuaL"
