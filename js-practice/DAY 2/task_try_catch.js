// 1. Try using undefined function
try {
  unknownFunction();
} catch (error) {
  console.log(error.message);
}


// 2. Divide number by zero
try {
  let result = 10 / 0;
  console.log(result);
} catch (error) {
  console.log(error.message);
}


// 3. Use custom error message
try {
  let age = -1;
  if (age < 0) {
    throw new Error("Age cannot be negative");
  }
} catch (error) {
  console.log(error.message);
}


// 4. Throw error manually
try {
  throw new Error("Something went wrong");
} catch (error) {
  console.log(error.message);
}


// 5. Create function with try/catch
function test() {
  try {
    console.log(value);
  } catch (error) {
    console.log(error.message);
  }
}
test();


// 6. Multiple catch messages
try {
  let num = "abc";
  if (isNaN(num)) {
    throw new Error("Not a number");
  }
} catch (error) {
  console.log("Caught:", error.message);
}


// 7. Use finally
try {
  console.log("Trying...");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Done");
}


// 8. Try JSON.parse with invalid JSON
try {
  JSON.parse("{name: Binod}");
} catch (error) {
  console.log(error.message);
}


// 9. Catch error and log name
try {
  JSON.parse("{bad json}");
} catch (error) {
  console.log(error.name);
}


// 10. Use try/catch in async function
async function run() {
  try {
    let result = await Promise.reject("Failed");
    console.log(result);
  } catch (error) {
    console.log(error);
  }
}

run();