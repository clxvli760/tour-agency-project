module.exports = app => {
    const controller = require("../controllers/employee.controller.js");
    var router = require("express").Router();
    
    // Retrieve all employees
    /**
     * @swagger
     * /api/employees:
     *   get:
     *     summary: Retrieve a list of employees
     *     responses:
     *       200:
     *         description: A list of employees
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Employee'
     */
    router.get("/", controller.findAll);

    // Create a new employee
    /**
     * @swagger
     * /api/employees:
     *   post:
     *     summary: Create a new employee
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Employee'
     *     responses:
     *       201:
     *         description: Employee created
     */
    router.post("/", controller.create);

    // Retrieve a single employee by id
    /**
     * @swagger
     * /api/employees/{id}:
     *   get:
     *     summary: Retrieve a single employee by id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: A single employee
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Employee'
     */
    router.get("/:id", controller.findOne);
    router.put("/:id", controller.update);
    router.delete("/:id", controller.delete);
    router.delete("/", controller.deleteAll);
    app.use('/api/employees', router);
};