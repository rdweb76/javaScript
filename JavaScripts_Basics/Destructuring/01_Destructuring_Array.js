let arr = ["Rajat", "Kumar" , 25 ,  ];

let [first , last , age , course = "B.sc"] = arr ;

console.log(first)
console.log(last)
console.log(age)
console.log(course)

    // __________ Nested Array _____________


let array = ["Rajat", "Kumar", ["Male", 20000]];

let [fname , lname , [gender , salary]] = array ;

console.log(fname)
console.log(lname)
console.log(gender)
console.log(salary)

    //  ______ With Rest ____

let data = ['Rajat', 'Aman','Ritesh'];
let [mname , ...args] = data;

console.log(mname)
console.log(args)