const db = require("../models");
const Tour = db.tour;
const Op = db.Sequelize.Op;

// 1. Create and Save a new Tour 
exports.create = (req, res) => {
    // Validate request
    if (!req.body.name) {
        res.status(400).send({
            message: "Content can not be empty!"
        });
        return;
    }

    // Create a Tour
    // Create a Tour
    const tour = {
        name: req.body.name,
        description: req.body.description,
        countryCode: req.body.countryCode,
        operatorCode: req.body.operatorCode,
        hotel: req.body.hotel,               
        mealType: req.body.mealType,         
        arrivalDate: req.body.arrivalDate,   
        departureDate: req.body.departureDate,
        price: req.body.price                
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

// 2. Retrieve all Tours from the database. 
exports.findAll = (req, res) => {
    const name = req.query.name;
    var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

    Tour.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving Tours."
            });
        });
};
// 3. Find a single Tour with an id 
exports.findOne = (req, res) => {
    const id = req.params.id;

    Tour.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find Tour with id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving Tour with id=" + id
            });
        });
};

// 4. Update a Tour by the id in the request 
exports.update = (req, res) => {
    const id = req.params.id;

    Tour.update(req.body, {
        where: { tourCode: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Tour was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Tour with id=${id}. Maybe Tour was not found or req.body is empty!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Tour with code=" + id
            });
        });
};

// 5. Delete a Tour with the specified id in the request 
exports.delete = (req, res) => {
    const id = req.params.id;

    Tour.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Tour was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Tour with id=${id}. Maybe Tour was not found!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Tour with id=" + id
            });
        });
};

// 6. Delete all Tours from the database
exports.deleteAll = (req, res) => {
    Tour.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Tours were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all Tours."
            });
        });
};