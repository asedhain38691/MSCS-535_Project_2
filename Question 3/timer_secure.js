// Here we replace string-form setTimeout with a function reference
function runAfterDelay(userInput) {
  // We are passing a function reference and not a string
  const allowedActions = {
    greet: () => console.log("Hello!"),
    logout: () => console.log("Logging out..."),
  };

  const action = allowedActions[userInput];
  if (action) {
    setTimeout(action, 1000); 
  } else {
    console.error("Unknown action:", userInput);
  }
}