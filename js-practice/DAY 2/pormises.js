let myPromise = new Promise
    ((resolve, reject) => {
        if (true) {

            resolve("MAILA TARAA JHARAY HAI");
        } else {
            reject("ERROR: Promise rejected");
        }

    }

    )
let handlePromise = () => {
    myPromise.then(
        (result) => {
            console.log("result: ", result);
        }
    ).catch(
        (error) => {
            console.error("error: ", error);
        }
    ).finally(
        () => {
            console.log("finally function called");
        }
    )

}
handlePromise();