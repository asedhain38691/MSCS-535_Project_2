// Securing by using a math library instead of eval()
const { create, all } = require("mathjs"); // mathjs package
const math = create(all);

// We are locking down the math scope and there no access to JS globals
const limitedMath = math.create();
limitedMath.import({
  import: function () { throw new Error("Function 'import' is disabled"); },
  createUnit: function () { throw new Error("Function 'createUnit' is disabled"); },
  evaluate: function () { throw new Error("Function 'evaluate' is disabled"); },
  parse: function () { throw new Error("Function 'parse' is disabled"); },
}, { override: true });

const express = require("express");
const app = express();
app.use(express.json());

app.post("/calculate", (req, res) => {
  const { expression } = req.body;

  // This validates and makes sure that only allow safe math characters are there before evaluating
  const safePattern = /^[0-9+\-*/().% ]+$/;
  if (!safePattern.test(expression)) {
    return res.status(400).json({ error: "Invalid characters in expression." });
  }

  try {
    const result = limitedMath.evaluate(expression); 
    res.json({ result });
  } catch (err) {
    res.status(400).json({ error: "Invalid expression." });
  }
});

app.listen(3000);