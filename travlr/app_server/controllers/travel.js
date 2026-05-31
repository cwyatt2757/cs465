const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const travel = async (req, res) => {
    try {
        const trips = await Trip.find({}).lean();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips
        });
    } catch (err) {
        console.log(err);
        res.status(500).send('Error retrieving trips from database');
    }
};

module.exports = {
    travel
};