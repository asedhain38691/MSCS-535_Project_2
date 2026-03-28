// We are using JSON.parse() instead of eval() for JSON data
function loadConfig(jsonString) {
  try {
    // JSON.parse only understands JSON and it cannot execute embedded JS
    const config = JSON.parse(jsonString);
    return config;
  } catch (e) {
    throw new Error("Invalid configuration format.");
  }
}