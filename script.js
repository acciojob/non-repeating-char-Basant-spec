function firstNonRepeatedChar(str) {
    const freq = {};

    // Count the frequency of each character
    for (const char of str) {
        freq[char] = (freq[char] || 0) + 1;
    }

    // Find the first character that appears only once
    for (const char of str) {
        if (freq[char] === 1) {
            return char;
        }
    }

    // If no non-repeated character found
    return null;
}

// Example usage with prompt/alert
const input = prompt("Enter a string");
alert(firstNonRepeatedChar(input));
