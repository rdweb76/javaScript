function* gen(){
    let arr = [yield ,yield] ;
    console.log(arr)
}

let  a = gen();
a.next(30)
a.next(20)
a.next(20)
a.next(20)