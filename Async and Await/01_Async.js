async function hello(){
    return 'hello'
}
console.log(hello());





async function hello1(){
    let hello = 'Hello1'
    return hello;
}
console.log(hello1());




let hello2 = async function (){
    let a = 'Hello2'
    return a ;
}
hello2()
.then(res => console.log(res))
.catch(err => console.log('This ',err))




let hello3 = async ()=> 'Hello3';

hello3()
    .then(res => console.log(res))
    .catch(err => console.log(err))
