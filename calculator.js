const express = require('express');
const app = express();
app.use(express.json());


var a = 10;
var b = 20;



app.get('/', (req, res) => {
    res.send("Calculator");
});

app.get('/add', (req, res) => {
    var sum = a + b;
    res.send(sum.toString());
});

app.get('/subtract', (req, res) => {
    var diff = a - b;
    res.send(diff.toString());
});

app.get('/multiply', (req, res) => {
    var product = a * b;
    res.send(product.toString());
});

app.get('/divide', (req, res) => {
    var quotient = a / b;
    res.send(quotient.toString());
});

app.use((req, res) => {
    res.status(404).send("Route not found");
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
