// Problem 1
const reverseString = (string) => {
    const strArray = [...string]
    const reversedArr = []
    for (const el of strArray) {
        reversedArr.unshift(el)
    }
    const reversedSTR = reversedArr.join('')
    return reversedSTR
}
const result1 = reverseString("programming")
console.log(result1)


// problem 2
const countVowels = (word) => {
    let count = 0
    const vowels = 'aeiou'
    for (const el of word) {
        if (vowels.includes(el)) {
            count++
        }
    }
    return count
}

const result2 = countVowels("programming")
console.log(result2)


// problem 3
const checkPalindrome = (word) => {
    const reversedWord = [...word].reverse().join('')
    const isPalindrome = reversedWord === word
    return isPalindrome
}
const result3 = checkPalindrome("madam")
console.log(result3)


const findLargestNumber = (numbers) => {
    if (!Array.isArray(numbers)) return "please provide an array of numbers"

    let largestNumber = 0
    for (const number of numbers) {
        if (number > largestNumber) {
            largestNumber = number
        }
    }
    return largestNumber
}
const result4 = findLargestNumber([1, 2, 2, 3, 4, 4])
console.log(result4)


// problem 5
const removeDuplicate = (numbers) => {
    if (!Array.isArray(numbers)) return "please provide an array of numbers"

    const newArray = []
    for (const number of numbers) {
        if (!newArray.includes(number)) {
            newArray.push(number)
        }
    }
    return newArray
}
const result5 = removeDuplicate([1, 2, 2, 3, 4, 4])
console.log(result5)


// problem 6
const sum = (numbers) => {
    let sum = 0
    if (!Array.isArray(numbers)) return "please provide an array of numbers"

    for (const number of numbers) {
        sum += number
    }
    return sum
}
const result6 = sum([1, 2, 3, 4])
console.log(result6)


// problem 7
const findEvenNumbers = numbers => {
    const evenArray = []
    for (const number of numbers) {
        if (number % 2 === 0) {
            evenArray.push(number)
        }
    }
    return evenArray
}
const result7 = findEvenNumbers([1, 2, 3, 4, 5, 6])
console.log(result7)


// problem 8 
const capitalizedSentence = str => {
    const sentenceArray = str.split(" ")
    const result = []
    for (const el of sentenceArray) {
        const uppercaseWord = el.charAt(0).toUpperCase() + el.slice(1)
        result.push(uppercaseWord)
    }
    return result.join(" ")
}
const result8 = capitalizedSentence("hello world")
console.log(result8)


// problem 9
const findFactorial = number => {
    let sum = 1
    for (let i = 1; i <= number; i++) {
        sum = sum * i
    }
    return sum

}
const result9 = findFactorial(5)
console.log(result9)


// problem 10
const writePingPong = () => {
    const result = []
    for (let i = 1; i < 21; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            result.push("PingPong")
        } 
        else if (i % 3 === 0) {
            result.push("Ping")
        }
         else if (i % 5 === 0) {
            result.push("Pong")
        } 
        else {
            result.push(i)
        }
    }
    return result.join(",")
}
console.log(writePingPong())