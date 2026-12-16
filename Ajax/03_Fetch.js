fetch('https://jsonplaceholder.typicode.com/users')
    .then((response)=> response.json())
    .then((data)=> {
        for( let x in data){

            let a = `Student Name - ${data[x].name} : Student Add - ${data[x].address.city}`

            // console.log(a)
        }
    })

fetch("jsonData/Student.json")
    .then(response => response.json())
    .then(data => {
        for(let x in data){
            console.log(data[x])
        }
    })
    .catch(error => console.log("Somthing Went Wrong becouse host name found ! "))


    fetch("http://127.0.0.1:5500/jsonData/Student.json")
        .then(response => response.json())
        .then(data => {
            for(let x in data){
                let alldata = `
                Name - ${data[x].name}
                Age - ${data[x].age}    
                City - ${data[x].city}    
                `
                console.log(alldata)
            }
        })
        .catch(error => console.log("Somthing Went Wrong ! "))