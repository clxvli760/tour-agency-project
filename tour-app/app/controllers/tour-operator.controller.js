const db = require("../models");
const TourOperator = db.tourOperator;

exports.create = (req, res) => {
    if (!req.body.name) return res.status(400).send({ message: "Название оператора не может быть пустым!" });
    TourOperator.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
    TourOperator.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
    const id = req.params.id;
    TourOperator.findOne({ where: { operatorCode: id } })
        .then(data => data ? res.send(data) : res.status(404).send({ message: `Оператор с кодом ${id} не найден.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
    const id = req.params.id;
    TourOperator.update(req.body, { where: { operatorCode: id } })
        .then(num => num == 1 ? res.send({ message: "Оператор обновлен." }) : res.send({ message: "Не удалось обновить оператора." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
    const id = req.params.id;
    TourOperator.destroy({ where: { operatorCode: id } })
        .then(num => num == 1 ? res.send({ message: "Оператор удален." }) : res.send({ message: "Не удалось удалить оператора." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
    TourOperator.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `Удалено операторов: ${nums}.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};