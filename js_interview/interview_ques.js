// Javascript interview questions =>

// 1. Find square nums
// function suqreNums(someArr){
//     const newArr=[]
//     for(let num of someArr){
//         newArr.push(num**2)
//     }
//     return newArr
// }

// console.log(suqreNums([1,2,3,4,5,6,7,8,9,10]))

// 2. Find odd even nums
// function oddEven(someArr){
//     const evens=[]
//     const odds=[]
//     const newArr=[evens,odds]
//     for(let num of someArr){
//         if(num%2===0){
//             evens.push(num)
//         }else{
//             odds.push(num)
//         }
//     }
//     return newArr
// }

// console.log(oddEven([1,2,3,4,5,6,7,8,9,10]))

// 3. Count each char from string
// function countEachChar(someStr){
//     const newObj={}
//     for(let char of someStr){
//         if(newObj[char]){
//             newObj[char]++
//         }else{
//             newObj[char]=1
//         }
//     }
//     return newObj
// }

// console.log(countEachChar('harshit'))

// 4. Find febonnaci series
// function febonacci(num){
//     let a=0
//     let b=1
//     if(num===1){
//         console.log(a)
//     }else if(num===2){
//         console.log(a)
//         console.log(b)
//     }else{
//         console.log(a)
//         console.log(b)
//         for(let i=2;i<num;i++){
//             let c=a+b
//             a=b
//             b=c
//             console.log(b)
//         }
//     }
// }

// febonacci(10)

// 5. Remove duplicates from string
// function removeDups(someStr){
//     let unqs=''
//     for(let char of someStr){
//         if(!unqs.includes(char)){
//             unqs=unqs+char
//         }
//     }
//     return unqs
// }

// console.log(removeDups('anikeatae'))

// 6. Find first non repeating char
// function findFirstNonRepeating(someStr){
//     const freuency={}
//     for(let char of someStr){
//         freuency[char]=(freuency[char] || 0)+1
//     }

//     for(let char of someStr){
//     if(freuency[char]===1){
//         return char
//     }
//     }

//     return null
// }

// console.log(findFirstNonRepeating('aabcbcde'))

// 7. Prime number program
// function checkPrime(someNum){
//     if(someNum<=1){
//         console.log('1 or less numbers are non prime numbers')
//     }

//     for(let i=2;i<someNum;i++){
//         if(someNum%i===0){
//             return `${someNum} is not a prime number`
//         }
//     }
//     return `${someNum} is prime number`

// }

// console.log(checkPrime(4))

// 8. Pelindrome check
// function isPelindrome(someStr){
//     return someStr === someStr.split('').reverse().join('')
// }

// console.log(isPelindrome('naman'))

// 9. Reverse string
// function revStr(someStr){
//     let newStr=''
//     for(let char of someStr){
//         newStr=char+newStr
//     }
//     return newStr
// }

// console.log(revStr('aniket'))

// 10. check if number pelindrome
// function checkNumPelindrome(num){
//     let orignal=num
//     let reverse=0

//     while(num>0){
//         let digit=num%10 // 1 2 1 // Get last digit
//         reverse=reverse*10+digit // 1 12 121 // builds reverse number
//         num=Math.floor(num/10) // 12 1 0 // Removes last digit
//     }

//     return orignal===reverse
// }

// console.log(checkNumPelindrome(121))

// 11. Calculate factorial
// function calFactorial(num){
//     let fact=1
//     for(let i=1;i<num+1;i++){
//         fact=fact*i
//     }
//     return fact
// }

// console.log(calFactorial(7))

// 12. Find dups in array
// function findDups(someArr){
//     const unq=[]
//     const dup=[]
//     const newArr=[unq,dup]
//     for(let item of someArr){
//         if(!unq.includes(item)){
//             unq.push(item)
//         }else{
//             dup.push(item)
//         }
//     }
//     return newArr
// }

// console.log(findDups([1,2,3,1,2,5,6,7,8]))

// 13. merge sorted arrays
// function mergeSortedArrays(array1,array2){
//     let i=0
//     let j=0
//     const result=[]
//     while(i<array1.length && j<array2.length){
//         if(array1[i]<array2[j]){
//             result.push(array1[i])
//             i++
//         }else{
//             result.push(array2[j])
//             j++
//         }
//     }
//     return result
// }

// console.log(mergeSortedArrays([1,3,5],[2,4,6]))


// 14. Find second largest number
// function findSecondLargest(someArr){
//     let first=-Infinity
//     let second=-Infinity
//     if(someArr.length<2){
//         return null
//     }

//     for(let num of someArr){
//         if(num>first){
//             second=first // -inf 10 20 45
//             first=num // 10 20 45
//         }else if(num>second && num!=first){
//             second=num
//         }
//     }
//     return second
// }

// console.log(findSecondLargest([10, 20, 4, 45, 99]))

// 15. Find char occurance
// function charOccurance(someStr,char){
//     count=0
//     for(let i=0;i<someStr.length;i++){
//         if(someStr[i]===char){
//             count++
//         }
//     }
//     return count
// }

// console.log(charOccurance('harshit','h'))

// 16. Check if anagram
// function anagramCheck(someStr1,someStr2){
//     return someStr1.split('').sort().join('') === someStr2.split('').sort().join('')
// }
// console.log(anagramCheck('listen', 'silent'))

// 17. Reverse array without inbuilt
// function revArray(someArr){
//     const reversedArray=[]
//     const ArrLength=someArr.length
//     for(let i=0;i<ArrLength;i++){
//         poppedItem=someArr.pop()
//         reversedArray.push(poppedItem)
//     }
//     return reversedArray
// }

// console.log(revArray([1,2,3,4,5,6,7]))

// 18. Find nearest pelindrome number
// function findNearestPelindrome(someNum){

//     function isPelindrome(someNum){
//         return String(someNum)===String(someNum).split('').reverse().join('')
//     }

//     if(isPelindrome(someNum)){
//         return `${someNum} itself is a pelindrome number`
//     }

//     let lower=someNum-1
//     let higher=someNum+1

//     while(true){
//         if(isPelindrome(lower)){
//             return lower
//         }
//         if(isPelindrome(higher)){
//             return higher
//         }
//         lower--
//         higher++
//     }
    

// }

// console.log(findNearestPelindrome(127))

// 19. Check if string contains digit / number
// function checkContainDigit(someStr){
//     for(let char of someStr){
//         if(!isNaN(char) && char !== ' '){
//             return char
//         }
//     }
// }

// console.log(checkContainDigit('ab1c'))

// 20. Add two lists / Arrays
// function addTwoLists(someArr1,someArr2){
//     const result=[]
//     let lenSomeArr1=someArr1.length
//     let lenSomeArr2=someArr2.length
//     if(lenSomeArr1 === lenSomeArr2){
//         for(let i=0;i<lenSomeArr1;i++){
//             result.push(someArr1[i]+someArr2[i])
//         }
//         return result
//     }else{
//         return 'Two arrays should be of equal length'
//     }
    
// }

// console.log(addTwoLists([1,2,3],[4,5,6]))

// 21. Swap two nums
// function swapNums(a,b){
//     let c=a
//     a=b
//     b=c
//     return `${a},${b}`
// }

// console.log(swapNums(3,4))

// 22. Find even odd nums with twist
// function findEvenTwist(someArr){
//     const evenNums=[]
//     for(let num of someArr){
//         if(num%2===0){
//             evenNums.push(num)
//         }
//     }

//     const result=[]
//     for(let num of evenNums){
//         if(num%3===0 && num%4===0){
//             result.push('green')
//         }else if(num%3===0){
//             result.push('red')
//         }else if(num%4===0){
//             result.push('blue')
//         }else{
//         result.push(num)
//         }
//     }
//     return result
// }

// console.log(findEvenTwist([1,2,3,4,5,6,7,8,9,10]))

// 23. Find even odd nums with twist_2
// function findEvenTwist2(someNum){
//     const evenNums=[]
//     const result=[]
//     for(i=1;i<someNum+1;i++){
//         if(i%2===0){
//             evenNums.push(i)
//         }
//     }

//     for(j of evenNums){
//         if(j%3===0 && j%4===0){
//             result.push('green')
//         }else if(j%3===0){
//             result.push('red')
//         }else if(j%4===0){
//             result.push('blue')
//         }else{
//             result.push(j)
//         }
//     }
//     return result

// }

// console.log(findEvenTwist2(30))

// 24. count occurance of substring in string
// let statement='tuesday is funday'
// let val=statement.indexOf('day')
// let count=0
// while(val!==-1){
//     count++
//     val=statement.indexOf('day',val+1)
// }

// console.log(count)



//25. Group anagrams

function groupAnagrams(words) {
    const map = new Map()

    for (let word of words) {
        const key = word.split('').sort().join('')

        if (!map.has(key)) {
            map.set(key, [])
        }

        map.get(key).push(word)
    }

    return Array.from(map.values())
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))

//26. most freq char in str
function findMostFreq(someStr){
    freq={}
    max_char=''
    max_count=0

    for(let char of someStr){
        freq[char]=(freq[char]||0)+1

        if(freq[char]>max_count){
            max_count=freq[char]
            max_char=char
        }
    }
    return max_char

}

console.log(findMostFreq('harashiaata'))

//27. most freq num in arr
function mostFreqList(someArr){
    freq={}
    max_num=null
    max_count=0
    for(let char of someArr){
        freq[char]=(freq[char]||0)+1

        if(freq[char]>max_count){
            max_count=freq[char]
            max_num=char
        }
    }

    return max_num
}
console.log(mostFreqList([1,2,3,4,3,3,6,7]))

//28. most freq len word in arr
function max_len_word(someState){
    max_word=''
    newArr=someState.split(' ')
    for(let word of newArr){
        if(word.length>max_word.length){
            max_word=word
        }
    }
    return max_word
}

console.log(max_len_word('omkar is an automation guy'))

// 29. Find vowels and consonant count
function findVowelsConsonantCount(someStr){
    let vowels='AEIOUaeiou'
    let vowelCount=0
    let consonantCount=0
    for(let char of someStr){
        if(vowels.includes(char)){
            vowelCount++
        }else{
            consonantCount++
        }
    }
    console.log(vowelCount)
    console.log(consonantCount)
}

findVowelsConsonantCount('hello world')

//30. sort Array without inbuilt
function sortArrayWithoutInbuilt(someArr){
    n=someArr.length
    for(let i=0;i<n;i++){
        for(let j=i+1;j<n;j++){
            if(someArr[i]>someArr[j]){
                let temp=someArr[i]
                someArr[i]=someArr[j]
                someArr[j]=temp
            }
        }
    }
    return someArr
}

console.log(sortArrayWithoutInbuilt([3,4,1,2,6,7]))

//29. Find Max and min
function findMaxMin(someArr){
    let max=someArr[0]
    let min=someArr[0]
    for(let num of someArr){
        if(num>max){
            max=num
        }
        if(num<min){
            min=num
        }
    }
    return [max, min]
}
console.log(findMaxMin([3, 4, 6, 1, 2]))

//30. Num of digits in string
function findnumOfDigits(someStr){
    let count=0
    for(let char of someStr){
        if(!isNaN(char) && char!==' '){
            count++
        }
    }
    return count
}
console.log(findnumOfDigits('an1ik23et'))

//31. find Missing Number
function findMissingNum(someArr){
    n=someArr.length+1
    actualSum=0
    for(let num of someArr){
        actualSum+=num
    }
    expectedSum=n*(n+1)/2
    return expectedSum-actualSum
}

console.log(findMissingNum([1, 2, 3, 5, 6]))


//32. Remove white spaces
function removeWhiteSpaces(someStr){
    return someStr.replace(/ /g,'')
}

console.log(removeWhiteSpaces('A U T O M A T I O N'))

//33. Check armstrong number
function checkArmstrongNumber(num){
    let total=0
    let strNum=String(num)
    let power=strNum.length
    for(let i of strNum){
        total+=(Number(i))**power
    }
    return total===num
}
console.log(checkArmstrongNumber(153))

//34. count digits in num
function countDigits(num){
    count=0
    while(num>0){
        num=Math.floor(num/10)
        count++
    }
    return count
}
console.log(countDigits(12345))

// 35. Reverse string without special chars
function revStrwithoutSplChars(someStr){
    let letters=[]
    for(let char of someStr){
        if(/[a-zA-Z]/.test(char)){
            letters.push(char)
        }
    }
    letters.reverse()
    let result=[]
    let index=0

    for(char of someStr){
        if(/[a-zA-Z]/.test(char)){
            result.push(letters[index])
            index++
        }else{
            result.push(char)
        }
    }

    return result.join('')
}

console.log(revStrwithoutSplChars('C@P#E%N!'))

