const express = require('express');
const app = express();
const routes = require('./api/routes');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myapp', { useNewUrlParser: true, useUnifiedTopology: true });

app.use(express.json());
app.use(express.static('public'));
app.use('/api', routes);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});