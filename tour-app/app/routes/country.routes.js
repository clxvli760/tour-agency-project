module.exports = app => {
    const country = require("../controllers/country.controller.js");
    var router = require("express").Router();

    router.post("/", country.create);
    router.get("/", country.findAll);
    router.get("/:id", country.findOne);
    router.put("/:id", country.update);
    router.delete("/:id", country.delete);
    router.delete("/", country.deleteAll);

    app.use('/api/countries', router);
};