const express = require('express');
const path = require('path');
const animalRoutes = require('./routes/animalRoutes');

const app = express();

app.use(express.static(path.join(--path.dirname, '../views')));
//Middleware to parse JSON bodies
app.use(express.json());

//Download route
app.get('/download' , (req, res) => {
    const file = path.join(__dirname, 'public', 'sample-license.txt');
    res.download(file, (err) => { // Set disposition and send it.
    if (err) {
        console.error('Download failed:', err);
    } else {
        console.log('File downloaded successfully');
    }
});
});

app.use('/', animalRoutes);

//Error-handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

module.exports = app;