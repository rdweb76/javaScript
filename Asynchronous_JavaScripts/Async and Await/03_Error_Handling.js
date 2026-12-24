async function test(){
    try {
        return await (await fetch('http://127.0.0.1:5500/jsonData/Student.json')).json()
    } catch (error) {
        console.log('my error is ' , error)
    }
}

test().then(res => console.log(res))