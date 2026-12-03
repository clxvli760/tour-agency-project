require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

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



// Порт из .env (в контейнере NODE_DOCKER_PORT=8080)
const PORT = process.env.NODE_DOCKER_PORT || 8080;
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