const db = require("../models");
const Country = db.country;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.name) {
        res.status(400).send({ message: "Название страны не может быть пустым!" });
        return;
    }
    const country = {
        name: req.body.name,
        description: req.body.description
    };
    Country.create(country)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
    Country.findAll()
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
    const id = req.params.id;
    Country.findOne({ where: { countryCode: id } }) // ищем по countryCode!
        .then(data => {
            if (data) res.send(data);
            else res.status(404).send({ message: `Страна с кодом ${id} не найдена.` });
        })
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
    const id = req.params.id;
    Country.update(req.body, { where: { countryCode: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Страна обновлена." });
            else res.send({ message: `Не удалось обновить страну с кодом ${id}.` });
        })
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Country.destroy({ where: { countryCode: id } })
        .then(num => {
            if (num == 1) res.send({ message: "Страна удалена." });
            else res.send({ message: `Не удалось удалить страну с кодом ${id}.` });
        })
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
    Country.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `Удалено стран: ${nums}.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};