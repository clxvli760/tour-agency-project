module.exports = app => {
    const controller = require("../controllers/tour-operator.controller.js");
    var router = require("express").Router();
   
    // Retrieve all tour operators
    /**
     * @swagger
     * /api/tour-operators:
     *   get:
     *     summary: Retrieve a list of tour operators
     *     responses:
     *       200:
     *         description: A list of tour operators
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/TourOperator'
     */
    router.get("/", controller.findAll);

    // Create a new tour operator
    /**
     * @swagger
     * /api/tour-operators:
     *   post:
     *     summary: Create a new tour operator
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/TourOperator'
     *     responses:
     *       201:
     *         description: Tour operator created
     */
    router.post("/", controller.create);

    // Retrieve a single tour operator by id
    /**
     * @swagger
     * /api/tour-operators/{id}:
     *   get:
     *     summary: Retrieve a single tour operator by id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: A single tour operator
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/TourOperator'
     */
    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);
    app.use('/api/tour-operators', router);
};