const mongoose = require('mongoose');

const dbURI = 'mongodb://localhost/travlr';

mongoose.connect(dbURI);

mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to MongoDB');
});

mongoose.connection.on('error', err => {
    console.log('Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected');
});

require('./travlr');
require('./users');