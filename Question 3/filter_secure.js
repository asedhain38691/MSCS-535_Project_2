// We are replacing new Function() with a whitelist-based filter
function createFilter(fieldName, operator, value) {
  // Using an explicit map of allowed fields and operators
  const allowedFields = ["price", "rating", "stock"];
  const allowedOperators = { gt: (a, b) => a > b, lt: (a, b) => a < b, eq: (a, b) => a === b };

  if (!allowedFields.includes(fieldName)) throw new Error("Invalid field.");
  if (!allowedOperators[operator]) throw new Error("Invalid operator.");

  const compare = allowedOperators[operator];
  const numValue = parseFloat(value);
  if (isNaN(numValue)) throw new Error("Invalid value.");

  // This returns a real predicate function
  return (item) => compare(item[fieldName], numValue);
}

const items = [{ price: 10 }, { price: 50 }, { price: 5 }];
const filter = createFilter("price", "gt", "8"); // items with price > 8
console.log(items.filter(filter)); // [{ price: 10 }, { price: 50 }]