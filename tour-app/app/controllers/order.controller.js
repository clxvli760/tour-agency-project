const db = require("../models");
const Order = db.order;

exports.create = (req, res) => {
    Order.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
    Order.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
    const id = req.params.id;
   
    Order.findOne({ where: { orderNumber: id } })
        .then(data => data ? res.send(data) : res.status(404).send({ message: `Заказ с номером ${id} не найден.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
    const id = req.params.id;
    Order.update(req.body, { where: { orderNumber: id } })
        .then(num => num == 1 ? res.send({ message: "Заказ обновлен." }) : res.send({ message: "Не удалось обновить заказ." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Order.destroy({ where: { orderNumber: id } })
        .then(num => num == 1 ? res.send({ message: "Заказ удален." }) : res.send({ message: "Не удалось удалить заказ." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
    Order.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `Удалено заказов: ${nums}.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};