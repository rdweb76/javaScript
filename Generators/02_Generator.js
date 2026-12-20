function* gen(){
    let num = 40;
    while(true){
        yield (num++)
    }
}
let a = gen()

console.log(a.next().value)
console.log(a.next().value)
console.log(a.next().value)

