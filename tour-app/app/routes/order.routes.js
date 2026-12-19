module.exports = app => {
    const controller = require("../controllers/order.controller.js");
    var router = require("express").Router();
    // Retrieve all orders
    /**
     * @swagger
     * /api/orders:
     *   get:
     *     summary: Retrieve a list of orders
     *     responses:
     *       200:
     *         description: A list of orders
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Order'
     */
    router.get("/", controller.findAll);

    // Create a new order
    /**
     * @swagger
     * /api/orders:
     *   post:
     *     summary: Create a new order
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Order'
     *     responses:
     *       201:
     *         description: Order created
     */
    router.post("/", controller.create);

    // Retrieve a single order by id
    /**
     * @swagger
     * /api/orders/{id}:
     *   get:
     *     summary: Retrieve a single order by id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: A single order
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Order'
     */
    router.get("/:id", controller.findOne);
    router.get("/:id/tours", controller.getToursInOrder);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);
    router.get("/:id/clientname", controller.getClientName);
    app.use('/api/orders', router);
};