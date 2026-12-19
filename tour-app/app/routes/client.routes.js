module.exports = app => {
    const controller = require("../controllers/client.controller.js");
    var router = require("express").Router();

    // Retrieve all clients
    /**
     * @swagger
     * /api/clients:
     *   get:
     *     summary: Retrieve a list of clients
     *     responses:
     *       200:
     *         description: A list of clients
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Client'
     */
    router.get("/", controller.findAll);

    // Create a new client
    /**
     * @swagger
     * /api/clients:
     *   post:
     *     summary: Create a new client
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Client'
     *     responses:
     *       201:
     *         description: Client created
     */
    router.post("/", controller.create);

    // Retrieve a single client by id
    /**
     * @swagger
     * /api/clients/{id}:
     *   get:
     *     summary: Retrieve a single client by id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: A single client
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Client'
     */
    router.get("/:id", controller.findOne);
    router.get("/:id/total-spent", controller.getTotalSpent);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);
    app.use('/api/clients', router);
};