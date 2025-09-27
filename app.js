// 1. Print all elements of an array one by one.

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
    console.log(num[i])
}

// 2. Print all elements of an array in reverse order. 

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = num.length-1; i>=0; i--){
    console.log(num[i])
}

// 3. Find the sum of all numbers in an array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var sum = 0;

for(let i = 0; i<num.length; i++){
    sum = sum + num[i];
}

console.log(sum)

// 4. Find the average of numbers in an array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var sum = 0;
var avg = 0;

for(let i = 0; i<num.length; i++){
    sum = sum + num[i]
}

avg = sum/num.length
console.log(avg);

// 5. Count how many elements are in the array (without using .length). 

var num = [1,2,3,4,5,6,7,8,9,10]
var count = 0;

for(let i = 0; i<num.length; i++){
    count = i
}

console.log(count + 1)

// 6. Print only the even numbers from an array. 

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
     if (num[i]%2===0){
        console.log(num[i])
     }
}

// 7. Print only the odd numbers from an array. 

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
     if (num[i]%2===1){
        console.log(num[i])
     }
}

// 8. Double each number in an array and print the result. 

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
    console.log(num[i]*2)
}

// 9. Square each number in an array and print the result. 

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
    console.log(num[i]*num[i])
}

// 10. Create an array of 10 numbers and print only numbers greater than 5.

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
    if(num[i]>5){
        console.log(num[i])
    }
}

// 11. Find the largest number in an array.

var num = [44,888,34,555,65,766,76,845,345]
var largestNum = 0;

for(let i = 0; i<num.length; i++){
    if (num[i]>largestNum){
        largestNum = num[i]
    }
}

console.log(largestNum)

// 12. Find the smallest number in an array.

var num = [44,888,34,555,65,766,76,845,345]
var smallestNum = 1000

for(let i = 0; i<num.length; i++){
    if (num[i]<smallestNum){
        smallestNum = num [i]
    }
}

console.log(smallestNum)

// 13. Find both largest and smallest numbers in an array.

var num = [44,888,34,555,65,766,76,845,345]
var largestNum = 0;
var smallestNum = 1000;

for(let i = 0; i<num.length; i++){
    if (num[i]>largestNum){
        largestNum = num[i]
    }
     if (num[i]<smallestNum){
        smallestNum = num [i]
    }
}

console.log("Smallest number is: " + smallestNum)
console.log("Largest number is: " + largestNum)

// 14. Count how many numbers are even and how many are odd in an array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var countEven = 0;
var countOdd = 0;

for(let i = 0; i<num.length; i++){
    if (num[i]%2===0){
        countEven = countEven + 1;
    } else {
        countOdd = countOdd + 1
    }
}

console.log("The quantity of Even numbers is: " + countEven)
console.log("The quantity of Odd numbers is: " + countOdd)

// 15. Find how many times a given number appears in an array.

var num = [2,3,4,5,5,2,3,4,7,8,9,8,7,1,3];
var findNum = +prompt("Enter the number to find repeatitions:")
var count = 0;

for(let i = 0; i<num.length; i++){
    if(num[i]===findNum){
        count = count + 1
    }
}

console.log(count)

// 16. Find the first even number in an array. 

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = 0; i<num.length; i++){
    if (num[i]%2===0){
        console.log(num[i])
        i = num.length
    }
}

// 17. Find the last odd number in an array.

var num = [1,2,3,4,5,6,7,8,9,10]

for(let i = num.length-1; i>=0; i--){
    if (num[i]%2===1){
        console.log(num[i])
        i = -1
    }
}

// 18. Check if a given number exists in the array.

var num = [2, 3, 4, 5, 5, 2, 3, 4, 7, 8, 9, 8, 7, 3];
var findNum = +prompt("Enter the number to find:")

for (let i = 0; i < num.length; i++) {
    if (num[i] === findNum) {
        console.log("Yes, the number exists in the array!")
    }
}

// 19. Print the position (index) of a given number in the array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var findIndex = +prompt("Enter the number to find index of:")

for(let i = 0; i<num.length; i++){
    if (num[i]===findIndex){
        console.log(i)
    }
}

// 20. Count how many numbers are greater than 10 in an array. 

var num = [0,5,10,15,20]
count = 0;

for(let i = 0; i<num.length; i++){
    if (num[i]>10){
        count = count + 1
    }
}

console.log(count + " numbers are greater than 10")

// 21. Create a new array containing only the even numbers from the original array.

var num = [1,2,3,4,5,6,7,8,9,10]
var evenNum=[]

for(let i = 0; i<num.length; i++){
    if(num[i]%2===0){
        evenNum.push(num[i])
    }
}

console.log(evenNum)

// 22. Create a new array containing only the odd numbers from the original array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var oddNum=[]

for(let i = 0; i<num.length; i++){
    if(num[i]%2===1){
        oddNum.push(num[i])
    }
}

console.log(oddNum)

// 23. Create a new array where each element is increased by 1.

var num = [1,2,3,4,5,6,7,8,9,10]
var addNum=[]

for(let i = 0; i<num.length; i++){
    addNum.push(num[i]+1)
}

console.log(addNum)

// 24. Create a new array where each element is multiplied by 5. 

var num = [1,2,3,4,5,6,7,8,9,10]
var multiplyNum=[]

for(let i = 0; i<num.length; i++){
    multiplyNum.push(num[i]*5)
}

console.log(multiplyNum)

// 25. Reverse an array without using .reverse(). 

var num = [1,2,3,4,5,6,7,8,9,10]
var reverseNum=[]

for(let i = num.length-1; i>=0; i--){
    reverseNum.push(num[i])
}

console.log(reverseNum)

// 26. Copy all elements of one array into another array using a loop.

var num = [1,2,3,4,5,6,7,8,9,10]
var copyNum=[]

for(let i = 0; i<num.length; i++){
    copyNum.push(num[i])
}

console.log(copyNum)

// 27. Merge two arrays into one (without built-in methods).

var num = [1,2,3,4,5,6,7,8,9,10]
var num2=[11,12,13,14,15,16,17,18,19,20]
var merge = []

for(let i = 0; i<num.length; i++){
    merge.push(num[i])
}

for(let i = 0; i<num2.length; i++){
    merge.push(num2[i])
}

console.log(merge)

// 28. Find the sum of only even numbers in an array.

var num = [1,2,3,4,5,6,7,8,9,10]
var sum = 0;

for(let i = 0; i<num.length; i++){
    if(num[i]%2===0){
        sum = sum + num[i]
    }
}

console.log(sum)

// 29. Find the sum of only odd numbers in an array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var sum = 0;

for(let i = 0; i<num.length; i++){
    if(num[i]%2===1){
        sum = sum + num[i]
    }
}

console.log(sum)

// 30. Replace all negative numbers in an array with 0.

var num = [1,2,-1,-2,3,4,-6,7]

for (let i=0; i<num.length; i++){
    if (num[i]<0){
        num.splice(i,1,0)
    }
}

console.log(num)

// 31. Count how many positive and negative numbers are in an array. 

var num = [1,2,3,4,-1,-2,-3,8,9,-7]
var countPositive = 0;
var countNegative = 0;

for(let i=0; i<num.length; i++){
    if (num[i]<0){
            countNegative = countNegative + 1
    } else{
        countPositive = countPositive + 1
    }
}

console.log("Positive numbers are: " + countPositive)
console.log("Negative numbers are: " + countNegative)

// 32. Count how many numbers are divisible by 3 in an array.

var num = [1,2,3,4,5,6,7,8,9,10]
var count = 0;

for(let i=0; i<num.length; i++){
    if(num[i]%3===0){
        count = count + 1
    }
}

console.log(count + " numbers are divisible by 3")

// 33. Find the second largest number in an array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var largestNum = 0;
var secondLargestNum = 0;

for(let i=0; i<num.length; i++){
    if (num[i]>largestNum){
        secondLargestNum=largestNum
        largestNum=num[i]
    } else if (num[i]<largestNum && num[i]>secondLargestNum){
        secondLargestNum=num[i]
    }
}

console.log(secondLargestNum)

// 34. Find the second smallest number in an array.

var num = [1,2,3,4,5,6,7,8,9,10]
var smallestNum = 100;
var secondSmallestNum = 100;

for(let i=0; i<num.length; i++){
    if (num[i]<smallestNum){
        secondSmallestNum=smallestNum
        smallestNum=num[i]
    } else if (num[i]>smallestNum && num[i]<secondSmallestNum){
        secondSmallestNum=num[i]
    }
}

console.log(secondSmallestNum)

// 35. Find the difference between the largest and smallest numbers in an array.

var num = [1,2,3,4,5,6,7,8,9,10]
var largestNum = 0;
var smallestNum = 100;
var difference = 0;

for(let i=0; i<num.length; i++){
    if (num[i]>largestNum){
        largestNum=num[i]
    }
    if (num[i]<smallestNum){
        smallestNum=num[i]
    }
}

difference = largestNum-smallestNum

console.log(difference)

// 36. Swap the first and last elements of an array. 

var num = [1,2,3,4,5,6,7,8,9,10]
var firstNum = 0;

for(let i=0; i<num.length; i++){
    if (i===0){
        firstNum=num[i]
        num[i]=num[num.length-1]
        num[num.length-1]=firstNum
    }
}

console.log(num)

// 37. Rotate the array to the left by one position (e.g., [1,2,3,4] → [2,3,4,1]).

var num = [1,2,3,4,5]
var first = num[0];

for (let i = 0; i<num.length-1; i++){
     num[i] = num[i + 1];
}
num[num.length - 1] = first;
console.log(num)

// 38. Rotate the array to the right by one position (e.g., [1,2,3,4] → [4,1,2,3]).

var num = [1, 2, 3, 4, 5]
var last = num[num.length - 1]

for (var i = num.length - 1; i > 0; i--) {
    num[i] = num[i - 1]
}

num[0] = last

console.log(num)

// 39. Check if the array is sorted in ascending order

var num = [1, 2, 3, 4, 5]
var isSorted = true

for (var i = 0; i < num.length - 1; i++) {
    if (num[i] > num[i + 1]) {  
        isSorted = false
        break;
    }
}

if (isSorted) {
    console.log("The array is sorted in ascending order.")
} else {
    console.log("The array is NOT sorted in ascending order.")
}

// 40. Print the array elements in reverse without changing the array. 

var num = [1,2,3,4,5,6,7,8,9,10];

for (var i = num.length - 1; i >= 0; i--) {
    console.log(num[i]);
}