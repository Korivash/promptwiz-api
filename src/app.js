const routes = require('./api/routes');
const express = require('express');
const app = express();

app.use(express.json());
app.use('/', routes);

module.exports = app;