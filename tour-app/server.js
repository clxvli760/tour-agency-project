require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const swaggerUi = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const app = express();

const corsOptions = {
  origin: "http://localhost:8081"
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Подключение к БД через Sequelize
const db = require("./app/models");
db.sequelize.sync({ alter: true })
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// Простой маршрут для проверки
app.get("/", (req, res) => {
  res.json({ message: "Welcome to tour-agency application." });
});


const PORT = process.env.NODE_DOCKER_PORT || 8080;

// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',           
    info: {
      title: 'Travel Agency API',
      version: '1.0.0',
      description: 'API documentation for the Travel Agency project',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
      },
    ],
  },
  apis: ['./app/routes/*.routes.js'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


require("./app/routes/tour.routes")(app);
require("./app/routes/country.routes")(app);
require("./app/routes/tour-operator.routes")(app);
require("./app/routes/client.routes")(app);
require("./app/routes/employee.routes")(app);
require("./app/routes/order.routes")(app);
require("./app/routes/order-tour.routes")(app);


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});