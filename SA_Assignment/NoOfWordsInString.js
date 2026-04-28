function countWords(str) {
    if (!str || str.trim() === "") {
        return 0;
    }

    return str.trim().split(/\s+/).length;
}
console.log(countWords("Java Script Star Agile is Good")); // Output: 6

