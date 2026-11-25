module.exports = (sequelize, Sequelize) => {
    const Country = sequelize.define("country", {
        countryCode: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "country_code"
        },
        name: {
            type: Sequelize.STRING(50),
            allowNull: false,
            unique: true              // AK1
        },
        description: {
            type: Sequelize.STRING(256),
            allowNull: true
        }
    }, {
        tableName: "countries"
    });

    return Country;
};