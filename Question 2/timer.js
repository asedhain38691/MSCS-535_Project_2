// This is demonstrated using string-form setTimeout
function runAfterDelay(userInput) {
  // This passes a string to setTimeout that behaves exactly like eval()
  setTimeout(userInput, 1000);
}
