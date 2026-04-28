function countVowels(str) {
    let c = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            c++;
        }
    }
    return c;
}
console.log(countVowels("Star Agile")); // Output: 4
