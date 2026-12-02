module.exports = app => {
    const tour = require("../controllers/tour.controller.js");

    var router = require("express").Router();

    // Create a new Tour
    router.post("/", tour.create);

    // Retrieve all Tours
    router.get("/", tour.findAll);

    // Retrieve a single Tour with id
    router.get("/:id", tour.findOne);

    // Update a Tour with id
    router.put("/:id", tour.update);

    // Delete a Tour with id
    router.delete("/:id", tour.delete);

    // Delete all Tours
    router.delete("/", tour.deleteAll);

    app.use('/api/tours', router);
    
};