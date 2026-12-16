fetch('http://127.0.0.1:5500/Ajax/mytext.txt')
    .then(response => response.text())
    .then(data => console.log(data))
    .catch(error => console.log(error));

    
fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then( data => {
        for( let x in data){
            console.log(data)
        }
    })
    .catch(error => console.log(error));