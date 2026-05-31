const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

require('./app_server/models/travlr');

const Trip = mongoose.model('trips');

mongoose.connect('mongodb://localhost/travlr');

mongoose.connection.once('open', () => {
    console.log('Connected to MongoDB');

    const data = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, 'data', 'trips.json'),
            'utf8'
        )
    );

    Trip.deleteMany({})
        .then(() => {
            return Trip.insertMany(data);
        })
        .then(() => {
            console.log('Trips loaded successfully!');
            mongoose.connection.close();
        })
        .catch(err => {
            console.log(err);
            mongoose.connection.close();
        });
});