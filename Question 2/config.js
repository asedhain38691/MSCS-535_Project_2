// The vulnerablity is demostrated by parsing "JSON" with eval instead of JSON.parse
function loadConfig(jsonString) {
  // The eval can parse JSON but also executes JS embedded in the string
  const config = eval("(" + jsonString + ")");
  return config;
}
