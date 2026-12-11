const Person = require('./person')
class Student extends Person{
    constructor(name,age,grade){
        super(name,age)
        this.grade=grade
    }
    

    getStudentDetails(){
        const parentDetails=super.getDetails()
        return `${parentDetails}, Grade:${this.grade}`
    }
}
module.exports=Student