const Person=require('./js_practice_7')
class Pet extends Person{
    constructor(movies,song){
        super(movies,song)
    }
    get location(){
        return 'bluecross'
    }


   
}

let pet=new Pet('sam','minerva')
pet.full_name()
console.log(pet.location)