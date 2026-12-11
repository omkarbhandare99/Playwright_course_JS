class Person{
    constructor(name,age){
        this.name=name
        this.age=age
    }

    getDetails(){
        return `${this.name} person has ${this.age} age`
    }

}
module.exports=Person