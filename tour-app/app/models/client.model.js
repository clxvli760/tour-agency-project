module.exports = (sequelize, Sequelize) => {
    const Client = sequelize.define("client", {
        clientCode: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "client_code"
        },
        fullName: {
            type: Sequelize.STRING(50),
            allowNull: false,
            field: "full_name"
        },
        passportNumber: {
            type: Sequelize.STRING(40),
            allowNull: false,
            unique: true
        },
        phone: {
            type: Sequelize.STRING(40),
            allowNull: false
        },
        email: {
            type: Sequelize.STRING(40)
        }
    }, {
        tableName: "clients"
    });

    return Client;
};