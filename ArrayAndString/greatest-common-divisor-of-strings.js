/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
const gcdOfStrings = (str1, str2) =>{
    if (str1 + str2 !== str2 + str1) {
        return "";
    } 
};

const str1 = "ABCABC", str2 = "ABC"
const str3 = "ABABAB", str4 = "ABAB"
const str5 = "LEET", str6 = "CODE"
const str7 = "AAAAAB", str8 = "AAA"


console.log(gcdOfStrings(str3, str4)); // "ABC"