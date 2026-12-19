module.exports = app => {
    const tour = require("../controllers/tour.controller.js");

    var router = require("express").Router();

    // Create a new tour
    /**
     * @swagger
     * /api/tours:
     *   post:
     *     summary: Create a new tour
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Tour'
     *     responses:
     *       201:
     *         description: Tour created
     */
    router.post("/", tour.create);

    /**
 * @swagger
 * components:
 *   schemas:
 *     Country:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: "Россия"
 *
 *     TourOperator:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: "Роза Ветров"
 *         countryId:
 *           type: integer
 *           example: 1
 *         contactPhone:
 *           type: string
 *           example: "+7-495-123-45-67"
 *
 *     Tour:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         title:
 *           type: string
 *           example: "Экскурсия по Золотому кольцу"
 *         countryId:
 *           type: integer
 *           example: 1
 *         operatorId:
 *           type: integer
 *           example: 1
 *         price:
 *           type: number
 *           format: float
 *           example: 25000.00
 *         durationDays:
 *           type: integer
 *           example: 5
 *         description:
 *           type: string
 *           example: "Пятидневный тур по древним городам"
 *
 *     Client:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         fullName:
 *           type: string
 *           example: "Иванов Иван Иванович"
 *         email:
 *           type: string
 *           example: "ivanov@example.com"
 *         phone:
 *           type: string
 *           example: "+7-900-123-45-67"
 *
 *     Employee:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         fullName:
 *           type: string
 *           example: "Петрова Анна Сергеевна"
 *         position:
 *           type: string
 *           example: "Менеджер по продажам"
 *         email:
 *           type: string
 *           example: "petrova@travel.ru"
 *
 *     Order:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         clientId:
 *           type: integer
 *           example: 1
 *         employeeId:
 *           type: integer
 *           example: 1
 *         orderDate:
 *           type: string
 *           format: date
 *           example: "2026-07-15"
 *         status:
 *           type: string
 *           example: "confirmed"
 *
 *     OrderTour:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         orderId:
 *           type: integer
 *           example: 1
 *         tourId:
 *           type: integer
 *           example: 2
 *         quantity:
 *           type: integer
 *           example: 2
 */

    // Retrieve all tours
    /**
     * @swagger
     * /api/tours:
     *   get:
     *     summary: Retrieve a list of tours
     *     responses:
     *       200:
     *         description: A list of tours
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Tour'
     */
    router.get("/", tour.findAll);

    router.get("/with-operators", tour.getToursWithOperators);

    // Retrieve a paged list of tours
    /**
     * @swagger
     * /api/tours/paged:
     *   get:
     *     summary: Retrieve a paged list of tours
     *     parameters:
     *       - in: query
     *         name: page
     *         required: false
     *         schema:
     *           type: integer
     *           format: int64
     *         description: page number
     *       - in: query
     *         name: size
     *         required: false
     *         schema:
     *           type: integer
     *           format: int64
     *         description: page size
     *     responses:
     *       200:
     *         description: A paged list of tours
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 totalItems:
     *                   type: integer
     *                 totalPages:
     *                   type: integer
     *                 currentPage:
     *                   type: integer
     *                 items:
     *                   type: array
     *                   items:
     *                     $ref: '#/components/schemas/Tour'
     */
    router.get("/paged", tour.findAllPaged);

    // Получить название страны для тура
    router.get("/:id/countryname", tour.getCountryName);

    // Получить всю запись страны для тура
    router.get("/:id/country", tour.getCountryRecord);

    // Retrieve a single tour by id
    /**
     * @swagger
     * /api/tours/{id}:
     *   get:
     *     summary: Retrieve a single tour by id
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: The tour ID
     *     responses:
     *       200:
     *         description: A single tour
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Tour'
     *       404:
     *         description: Tour not found
     */
    router.get("/:id", tour.findOne);

    // Update a Tour with id
    router.put("/:id", tour.update);

    // Delete a Tour with id
    router.delete("/:id", tour.delete);

    // Delete all Tours
    router.delete("/", tour.deleteAll);
 

    app.use('/api/tours', router);
    
};