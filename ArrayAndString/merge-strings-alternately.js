/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
const mergeAlternately = (word1, word2) => {
  // Step 1: Store the length of both input strings
  const w1Length = word1.length;
  const w2Length = word2.length;

  // Step 2: Initialize an empty string to store the merged result
  let result = "";

  // Step 3: Find the minimum length between the two strings
  // This tells us how many pairs we can merge alternately
  const minLength = Math.min(w1Length, w2Length);

  // Step 4: Loop through characters up to the minimum length
  // In each iteration, take one character from word1 and one from word2
  // Example: word1 = "ab", word2 = "pqrs"
  //   i=0: result = "ap" (word1[0] + word2[0])
  //   i=1: result = "apbq" (word1[1] + word2[1])
  for (let i = 0; i < minLength; i++) {
    result += word1[i] + word2[i];
  }

  // Step 5: After the loop, one string might still have remaining characters
  // Check if word1 is longer and append its remaining characters
  if (w1Length > w2Length) {
    result += word1.substring(minLength);
  }
  // Check if word2 is longer and append its remaining characters
  else if (w2Length > w1Length) {
    result += word2.substring(minLength);
  }

  // Step 6: Return the final merged string
  return result;
};
const word1 = "abc";
const word2 = "pqr";
console.log(mergeAlternately(word1, word2)); // "apbqcr"

const word3 = "ab";
const word4 = "pqrs";
console.log(mergeAlternately(word3, word4)); // "apbqrs"

const word5 = "abcd";
const word6 = "pq";
console.log(mergeAlternately(word5, word6)); // "apbqcd"
