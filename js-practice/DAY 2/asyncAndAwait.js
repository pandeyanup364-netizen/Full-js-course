// asyn: Asynchronous , await
let myPromise = new Promise
    ((resolve, reject) => {
        if (true) {

            resolve("MAILA TARAA JHARAY HAI");
        } else {
            reject("ERROR: Promise rejected");
        }

    })
let asyncExample = async () => {
    try {
        console.log("before await");
        let data = await myPromise;
        console.log("data: ", data);
    } catch (e) {
        console.error("error: ", e);
    } finally {
        console.log("finally function called");
    }
    // console.log("before await");
    // let data = await myPromise;
    // console.log("data: ", data);
}
asyncExample();


let fetchTodo = async () => {
    try {
        let res = await fetch('https://jsonplaceholder.typicode.com/todos/');
        let json = await res.json();
        console.log(json);
    } catch (e) {
        console.error("error: ", e);
    }
}
fetchTodo();  