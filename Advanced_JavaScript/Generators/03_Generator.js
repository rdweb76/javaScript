function* gen(){
    let a = 0;
    while(a < 4){
        yield a++;
    }
}

let a = gen();
console.log(a.next())
console.log(a.next())
console.log(a.next())
console.log(a.next())
console.log(a.next())
console.log(a.next())