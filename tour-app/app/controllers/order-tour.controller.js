const db = require("../models");
const OrderTour = db.orderTour;

exports.create = (req, res) => {
    OrderTour.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
    OrderTour.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};

// Поиск по составному ключу: /api/order-tours/:orderNumber/:tourCode
exports.findOne = (req, res) => {
    const { orderNumber, tourCode } = req.params;
    OrderTour.findOne({ where: { orderNumber, tourCode } })
        .then(data => data ? res.send(data) : res.status(404).send({ message: "Позиция заказа не найдена." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

// Обновление по составному ключу
exports.update = (req, res) => {
    const { orderNumber, tourCode } = req.params;
    OrderTour.update(req.body, { where: { orderNumber, tourCode } })
        .then(num => num == 1 ? res.send({ message: "Позиция заказа обновлена." }) : res.send({ message: "Не удалось обновить." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

// Удаление по составному ключу
exports.delete = (req, res) => {
    const { orderNumber, tourCode } = req.params;
    OrderTour.destroy({ where: { orderNumber, tourCode } })
        .then(num => num == 1 ? res.send({ message: "Позиция заказа удалена." }) : res.send({ message: "Не удалось удалить." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
    OrderTour.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `Удалено позиций: ${nums}.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};