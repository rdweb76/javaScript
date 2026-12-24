// Str/arr --> function --> object

let number = [38,48,29,44];

let iter = number[Symbol.iterator]();

let a = iter.next()

while(!(a.done)){
    console.log(a.value)
    a = iter.next()
}

let str = "ardj";

let strw =  str[Symbol.iterator]();
let b = strw.next();

while(!(b.done)){
    console.log(b.value)
    b = strw.next()
}

for( let char of str){
    console.log(char)
}