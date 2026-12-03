const db = require("../models");
const Employee = db.employee;

exports.create = (req, res) => {
    Employee.create(req.body)
        .then(data => res.send(data))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.findAll = (req, res) => {
    Employee.findAll().then(data => res.send(data)).catch(err => res.status(500).send({ message: err.message }));
};

exports.findOne = (req, res) => {
    const id = req.params.id;
  
    Employee.findOne({ where: { employeeCode: id } })
        .then(data => data ? res.send(data) : res.status(404).send({ message: `Сотрудник с кодом ${id} не найден.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
    const id = req.params.id;
    Employee.update(req.body, { where: { employeeCode: id } })
        .then(num => num == 1 ? res.send({ message: "Сотрудник обновлен." }) : res.send({ message: "Не удалось обновить сотрудника." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.delete = (req, res) => {
    const id = req.params.id;
    Employee.destroy({ where: { employeeCode: id } })
        .then(num => num == 1 ? res.send({ message: "Сотрудник удален." }) : res.send({ message: "Не удалось удалить сотрудника." }))
        .catch(err => res.status(500).send({ message: err.message }));
};

exports.deleteAll = (req, res) => {
    Employee.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `Удалено сотрудников: ${nums}.` }))
        .catch(err => res.status(500).send({ message: err.message }));
};