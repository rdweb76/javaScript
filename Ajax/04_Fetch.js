

fetch('https://jsonplaceholder.typicode.com/posts' , {
    method  : 'POST',
    body    :JSON.stringify({
        title   : 'Rajat',
        body    : 'kumar',
        userId  : '1',
    }),
    headers : {
        'Content-type' : 'application/json ; ',
    } ,
})
    .then(Response => Response.json())
    .then( json => 
        json
        // console.log(json)
    );

// -----------------------------------

let obj = {
        title   : 'Rajat',
        body    : 'kumar',
        userId  : '1',
    };

fetch('https://jsonplaceholder.typicode.com/posts' , {
    method  : 'POST',
    body    :JSON.stringify(obj),
    headers : {
        'Content-type' : 'application/json ; ',
    } ,
})
    .then(Response => Response.json())
    .then( json =>
        // json
         console.log(json)
        );
