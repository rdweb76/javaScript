function* gen(){
    yield 55;
    yield* [55,'hello','world'];

}
let a = gen()
console.log(a.next())
console.log(a.next())
console.log(a.next())
console.log(a.next())
console.log(a.next())