function contains(str, substr) {
    return str.includes(substr);
}

console.log(contains("Welcome to helloworld", "Welcome")); 
console.log(contains("Welcome to happyworld", "python")); 



function countCharacters(str) {
    return str.replace(/\s/g, '').length;
}

console.log(countCharacters("strings have concatenation operators"));



function extractSubstring(str, start, end) {
    return str.substring(start, end);
}

console.log(extractSubstring("powerstar pawankalyan", 0, 6)); 



function isPalindrome(str) {
    const cleanStr = str.replace(/\s+/g, '').toLowerCase();
    return cleanStr === cleanStr.split('').reverse().join('');
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome("racecar"));



function repeatString(str, count) {
    return str.repeat(count);
}

console.log(repeatString("Hi jo ", 3)); 



function removeSpaces(str) {
    return str.replace(/\s+/g, '');
}

console.log(removeSpaces(" WELCOME TO JOSHI'S WORLD"));


function indexOfSubstring(str, substr) {
    return str.indexOf(substr);
}

console.log(indexOfSubstring("Hi friends whatsapp", "friends")); 
console.log(indexOfSubstring("happy birthday to me", "joshi")); 