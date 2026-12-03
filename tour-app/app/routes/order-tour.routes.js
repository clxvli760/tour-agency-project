module.exports = app => {
    const controller = require("../controllers/order-tour.controller.js");
    var router = require("express").Router();
    router.post("/", controller.create);
    router.get("/", controller.findAll);
    // Обратите внимание на два параметра в URL!
    router.get("/:orderNumber/:tourCode", controller.findOne);
    router.put("/:orderNumber/:tourCode", controller.update);
    router.delete("/:orderNumber/:tourCode", controller.delete);
    router.delete("/", controller.deleteAll);
    app.use('/api/order-tours', router);
};