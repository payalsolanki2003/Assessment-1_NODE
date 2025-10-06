const express = require('express');
const app = express();

app.use(express.json());

app.post('/addUser', function(req, res) {
    const name = req.body.name;
    const age = req.body.age;

    res.json({
        name: name,
        age: age,
        message: "User added successfully"
    });
});

app.listen(3000);