
const express = require('express');

const app = express();

app.use(express.json());


app.get('/', (req, res) => {
    res.send('Secure Connect and Communication Platform is Running');
});


app.get('/about', (req, res) => {
    res.send('Welcome to Secure Connect API');
});

module.exports = app;
