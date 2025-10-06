const express = require('express');
const app = express();

app.get('/square/:number', function(req, res) {
    const num = Number(req.params.number);
    const square = num * num;

    res.json({ number: num, square: square });
});

app.listen(3000);