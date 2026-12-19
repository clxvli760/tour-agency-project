const db = require("../models");
const Client = db.client;

exports.create = (req, res) => {
    if (!req.body.fullName) { 
        return res.status(400).send({ message: "ФИО клиента не может быть пустым!" });
    }
    Client.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
    Client.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
    const id = req.params.id;
   
    Client.findOne({ where: { clientCode: id } })
        .then(data => data ? res.send(data) : res.status(404).send({ message: `Клиент с кодом ${id} не найден.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
    const id = req.params.id;
    Client.update(req.body, { where: { clientCode: id } })
        .then(num => num == 1 ? res.send({ message: "Клиент обновлен." }) : res.send({ message: "Не удалось обновить клиента." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Client.destroy({ where: { clientCode: id } })
        .then(num => num == 1 ? res.send({ message: "Клиент удален." }) : res.send({ message: "Не удалось удалить клиента." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
    Client.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `Удалено клиентов: ${nums}.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};
exports.getTotalSpent = (req, res) => {
    const id = req.params.id;
    db.sequelize.query(
        'SELECT SUM(total_amount) AS total_spent FROM orders WHERE client_code = :id',
        {
            replacements: { id: id },
            type: db.Sequelize.QueryTypes.SELECT,
        }
    )
        .then(result => res.send(result[0]))
        .catch(err => res.status(500).send({ message: err.message }));
};