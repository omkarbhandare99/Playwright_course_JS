// Can Javascript object hold a function as a property ? Explain with example
const userDetails={
    name:'Omkar',
    l_name:'Bhandare',
    greet: function(){
        console.log(`Hello I am ${this.name}`)
    }
}

console.log(userDetails.name)
userDetails.greet()

// What are anonymous functions in javascript ? Define their syntax and implementation
// Normal functions
function hello(){
    console.log('this is hello worlds')
}
// Anonymous functions
const add_two=function(a,b){
    return a+b
}
console.log(add_two(2,4))

// Explain diffrence between var,let and const explain with example
// 'var' is function scoped or globally scoped and can be redeclared and updated

function varExample(){
    var x=5
    if(true){
        x=7
        console.log(x)
    }
    console.log(x)
}

varExample()
// 'let' is block-scoped and can be updated but not redeclared within the same scope
function letExample(){
    let y=10
    // let y=13
    if(true){
        let y=12
        let alpha=43
        console.log(y)
    }
    console.log(y)
    // console.log(alpha)
}

letExample()

// 'const' is block-scoped and cannot be updated or re-declared.
function constExample(){
    const z=15
    if(true){
        const z=12
        console.log(z)
    }
    // z=14
    console.log(z)
}

constExample()

// Where are push, pop, slice, shift and unshift methods are used when accessing array elements ?
const someArr=[1,2,3,4,5]
// const someArr2=['apple','banana','orange']
// someArr.push(6)
// someArr.pop()
// someArr.unshift(88)
// someArr.shift()
// console.log(someArr.indexOf(2))
// console.log(someArr[1])
// console.log(someArr)
// someArr.splice(1,1)
// someArr.forEach((num,index)=>{
//     console.log(`${index}:${num}`)
// })
// for(let num of someArr){
//     console.log(num)
// }
// console.log(someArr)

// Is Javascript is asynchronous prove with example

console.log('hi i am 1st program')
console.log('hi i am 2nd program')
console.log('hi i am 3rd program')
console.log('hi i am 4th program')
setTimeout(()=>{
    console.log('hi i am 5th program')
},2000)
console.log('hi i am 6th program')

// What are callback functions ? -
// A callback functions are passed as an argument to another function and is executed after some operation
// has been completed. Callbacks are often used for asynchronous operations.

function fetchData(callback){
    // fetch data from server
    setTimeout(()=>{
        console.log('data fetched')
        const data='Sample Data'
        callback(data)
    },2000)
}

function processData(data){
    console.log(`processing ${data}`)
}

function modifyingData(data){
    console.log(`ModifyingData ${data}`)
}

// data=fetchData()
// processData(data)

fetchData(processData)
fetchData(modifyingData)

// Create an inheritance relationship between a parent and child class, Invoke the parent constructor from
// child class. create main.js to call parent class methods from a child class object
// From above code, explain how the super and this keywords help achieve the solution.


// What is difference between == and === ?  // == compares values, === compares values alongwith type
// console.log(5=='5')
// console.log(5==='5')

// What is difference between null and undefined ?
// let a=null // If you have requirement to initialize variable and later assign a value you can initialize with
// null (null is javascript object)
// console.log((a))

const students=[
    {name:'omkar',score:78},
    {name:'aniket',score:34},
    {name:'nitin',score:88}
]

const passed_students=students.filter(student => student.score>=36)
const capitalPassedStudents=passed_students.map(stu=>stu.name.toUpperCase())
console.log(capitalPassedStudents)
const totalScorePassedStu=passed_students.reduce(function(acc,stud){
    return acc+stud.score
},0)
console.log(totalScorePassedStu)


console.log("this is sample change")


<<<<<<< HEAD
let limit=300
=======
let limit=450
>>>>>>> origin/main

console.log(limit)















