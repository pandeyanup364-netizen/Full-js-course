// 1. Create promise that resolves
let p1 = new Promise((resolve, reject) => {
  resolve("Success");
});


// 2. Create promise that rejects
let p2 = new Promise((resolve, reject) => {
  reject("Error");
});


// 3. Use .then()
p1.then((result) => {
  console.log(result);
});


// 4. Use .catch()
p2.catch((error) => {
  console.log(error);
});


// 5. Convert to async/await
async function test() {
  let result = await p1;
  console.log(result);
}
test();


// 6. Wait 2 seconds using setTimeout promise
function wait() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Done after 2 seconds");
    }, 2000);
  });
}

wait().then((msg) => {
  console.log(msg);
});


// 7. Create function that returns promise
function getData() {
  return new Promise((resolve) => {
    resolve("Data received");
  });
}

getData().then((data) => {
  console.log(data);
});


// 8. Chain promises
getData()
  .then((data) => {
    console.log(data);
    return "Next step";
  })
  .then((msg) => {
    console.log(msg);
  });


// 9. Use await inside async function
async function fetchData() {
  let data = await getData();
  console.log(data);
}
fetchData();


// 10. Use multiple awaits
async function run() {
  let a = await getData();
  let b = await wait();

  console.log(a);
  console.log(b);
}
run();