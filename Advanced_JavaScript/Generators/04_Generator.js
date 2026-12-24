function* gen(){
    let a = 10;
    while(a<13){
        yield a++
    }
}
let b = gen()


for(let x of b){
    console.log(x)
}