function *gen(){
    yield "Hello 01"
    console.log("hello World");
    yield "Hello 02"
    console.log("hello World1");
    yield "Hello 03"
    console.log("hello World2");
}

    let a = gen()
    a.next()

    for(let x of a){
        console.log(x)
    }