const locationRoute = require('express').Router();
const getCity = require('../controllers/location/getCity');
const getCountry = require('../controllers/location/getCountry');
const getState = require('../controllers/location/getState');

locationRoute.route('/country').get(getCountry)
locationRoute.route('/state').get(getState)
locationRoute.route('/city').get(getCity)

module.exports = locationRoute;