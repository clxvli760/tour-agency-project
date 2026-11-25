module.exports = (sequelize, Sequelize) => {
    const Employee = sequelize.define("employee", {
        employeeCode: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "employee_code"
        },
        fullName: {
            type: Sequelize.STRING(50),
            allowNull: false,
            field: "full_name"
        },
        personnelNumber: {
            type: Sequelize.STRING(40),
            allowNull: false,
            unique: true
        },
        position: {
            type: Sequelize.STRING(50),
            allowNull: false
        },
        phone: {
            type: Sequelize.STRING(40)
        }
    }, {
        tableName: "employees"
    });

    return Employee;
};