// let, var and const scope
// var - global / function scope
// let - global / block scope
// const - block scope
const greet='Evening'

i=1
if(i===1){
    const greet='Afternoon'
    // console.log(greet)
}

function add_two(a,b){
    const greet='Morning'
    return a+b
}

console.log(greet)




















