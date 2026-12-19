module.exports = app => {
    const controller = require("../controllers/order-tour.controller.js");
    var router = require("express").Router();

    // Create a new order-tour link
    /**
     * @swagger
     * /api/order-tours:
     *   post:
     *     summary: Create a new order-tour link
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/OrderTour'
     *     responses:
     *       201:
     *         description: Order-tour link created
     */
    router.post("/", controller.create);

    // Retrieve all order-tour links
    /**
     * @swagger
     * /api/order-tours:
     *   get:
     *     summary: Retrieve a list of order-tour links
     *     responses:
     *       200:
     *         description: A list of order-tour links
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/OrderTour'
     */
    router.get("/", controller.findAll);

    // Retrieve a single order-tour link by composite key
    /**
     * @swagger
     * /api/order-tours/{orderNumber}/{tourCode}:
     *   get:
     *     summary: Retrieve a single order-tour link by order number and tour code
     *     parameters:
     *       - in: path
     *         name: orderNumber
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Order number
     *       - in: path
     *         name: tourCode
     *         required: true
     *         schema:
     *           type: string
     *         description: Tour code
     *     responses:
     *       200:
     *         description: A single order-tour link
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/OrderTour'
     *       404:
     *         description: Order-tour link not found
     */
    router.get("/:orderNumber/:tourCode", controller.findOne);

    // Update an order-tour link
    /**
     * @swagger
     * /api/order-tours/{orderNumber}/{tourCode}:
     *   put:
     *     summary: Update an order-tour link
     *     parameters:
     *       - in: path
     *         name: orderNumber
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *       - in: path
     *         name: tourCode
     *         required: true
     *         schema:
     *           type: string
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/OrderTour'
     *     responses:
     *       200:
     *         description: Order-tour link updated
     *       404:
     *         description: Order-tour link not found
     */
    router.put("/:orderNumber/:tourCode", controller.update);

    // Delete an order-tour link
    /**
     * @swagger
     * /api/order-tours/{orderNumber}/{tourCode}:
     *   delete:
     *     summary: Delete an order-tour link
     *     parameters:
     *       - in: path
     *         name: orderNumber
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *       - in: path
     *         name: tourCode
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       204:
     *         description: Order-tour link deleted
     *       404:
     *         description: Order-tour link not found
     */
    router.delete("/:orderNumber/:tourCode", controller.delete);

    // Delete all order-tour links
    /**
     * @swagger
     * /api/order-tours:
     *   delete:
     *     summary: Delete all order-tour links
     *     responses:
     *       204:
     *         description: All order-tour links deleted
     */
    router.delete("/", controller.deleteAll);

    // Get tour details for an order-tour link
    /**
     * @swagger
     * /api/order-tours/{orderNumber}/{tourCode}/tourdetails:
     *   get:
     *     summary: Retrieve tour details for a specific order-tour link
     *     parameters:
     *       - in: path
     *         name: orderNumber
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *       - in: path
     *         name: tourCode
     *         required: true
     *         schema:
     *           type: string
     *     responses:
     *       200:
     *         description: Tour details for the order-tour link
     *       404:
     *         description: Order-tour link not found
     */
    router.get("/:orderNumber/:tourCode/tourdetails", controller.getTourDetails);

    app.use('/api/order-tours', router);
};