const db = require("../models");
const Tour = db.tour;
const Op = db.Sequelize.Op;

// Create and Save a new Tour
exports.create = (req, res) => {
    // Validate request
    if (!req.body.name) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Tour
    const tour = {
        name: req.body.name,
        description: req.body.description,
        countryCode: req.body.countryCode,
        operatorCode: req.body.operatorCode
    };

    // Save Tour in the database
    Tour.create(tour)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the Tour."
            });
        });
};
// Retrieve all Tours from the database.
exports.findAll = (req, res) => {
    res.send({ message: "GET api/tours" });
};
// Find a single Tour with an id
exports.findOne = (req, res) => {
};
// Update a Tour by the id in the request
exports.update = (req, res) => {
};
// Delete a Tour with the specified id in the request
exports.delete = (req, res) => {
};
// Delete all Tours from the database.
exports.deleteAll = (req, res) => {
};