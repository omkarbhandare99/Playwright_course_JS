// let day=' monday '
// console.log(day.length)
// console.log(day.slice(1,5))
// console.log(day[1])
// let splitted_str=day.split('n')
// console.log(splitted_str[0])
// console.log(day.length)
// let removed_spaces=day.trim()
// console.log(removed_spaces.length)

// day1='23'
// day2='27'
// let diff=parseInt(day2)-parseInt(day1)
// console.log(diff)
// f_name='Omkar'
// l_name='Bhandare'
// let full_name=f_name+' '+l_name
// console.log(full_name)

let full_statement='Tuesday is funday day'

let cout_occ=0
function count_occu(some_statement){
    let val=full_statement.indexOf('day')
    while(val!==-1){
        cout_occ+=1
        val=full_statement.indexOf('day',val+1)
    }
    return cout_occ
}

console.log(count_occu(full_statement))















