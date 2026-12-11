class Person{
    age=25
    get location(){
        return 'canada'
    }

    constructor(movies,song){
        this.movies=movies
        this.song=song
    }

    full_name(){
        console.log(this.movies+this.song)
    }

    // constructor is a method executes as soon as you crate a object of class
}
module.exports=Person

// let p1=new Person('M1','S1')
// let p2=new Person('M2','S2')
// console.log(p1.movies)
// console.log(p1.age)
// p1.full_name()
// p2.full_name()
// console.log(p1.location)