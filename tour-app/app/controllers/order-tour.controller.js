const db = require("../models");
const OrderTour = db.orderTour;
const Tour = db.tour;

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
exports.getTourDetails = (req, res) => {
    const { orderNumber, tourCode } = req.params;
    db.sequelize.query(
        'SELECT t.hotel, t.price FROM tours t JOIN order_tours ot ON t.tour_code = ot.tour_code WHERE ot.order_number = :orderNumber AND ot.tour_code = :tourCode',
        {
            model: Tour,
            mapToModel: true,
            replacements: { orderNumber, tourCode },
            type: db.Sequelize.QueryTypes.SELECT,
        }
    )
        .then(result => res.send(result[0]))
        .catch(err => res.status(500).send({ message: err.message }));
};