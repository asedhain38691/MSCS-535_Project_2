// Here the vulnerablity is demonstrated by dynamically building a function from user input
function createFilter(userExpression) {
  // the new Function() is essentially eval() — executes arbitrary JS
  const filterFn = new Function("item", `return ${userExpression}`);
  return [1, 2, 3, 4, 5].filter(filterFn);
}
