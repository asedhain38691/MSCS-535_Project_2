// this is for a calculator that evaluates user expressions
const express = require("express");
const app = express();
app.use(express.json());

app.post("/calculate", (req, res) => {
  const { expression } = req.body;

  // this eval() executes ANY JavaScript, not just math
  const result = eval(expression);
  res.json({ result });
});

app.listen(3000);