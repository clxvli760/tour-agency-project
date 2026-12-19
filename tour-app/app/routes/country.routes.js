module.exports = app => {
    const country = require("../controllers/country.controller.js");
    var router = require("express").Router();

    // Retrieve all countries
    /**
     * @swagger
     * /api/countries:
     *   get:
     *     summary: Retrieve a list of countries
     *     responses:
     *       200:
     *         description: A list of countries
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Country'
     */
    router.get("/", country.findAll);

    // Create a new country
    /**
     * @swagger
     * /api/countries:
     *   post:
     *     summary: Create a new country
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Country'
     *     responses:
     *       201:
     *         description: Country created
     */
    router.post("/", country.create);

    // Retrieve a single country by id
    /**
     * @swagger
     * /api/countries/{id}:
     *   get:
     *     summary: Retrieve a single country by id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: A single country
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Country'
     */
    router.get("/:id", country.findOne);
    router.put("/:id", country.update);
    router.delete("/:id", country.delete);
    router.delete("/", country.deleteAll);

    app.use('/api/countries', router);
};