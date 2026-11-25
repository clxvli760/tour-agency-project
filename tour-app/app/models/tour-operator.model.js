module.exports = (sequelize, Sequelize) => {
    const TourOperator = sequelize.define("tourOperator", {
        operatorCode: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "operator_code"
        },
        name: {
            type: Sequelize.STRING(50),
            allowNull: false,
            unique: true              // AK1
        },
        phone: {
            type: Sequelize.STRING(40),
            allowNull: true
        },
        description: {
            type: Sequelize.STRING(256),
            allowNull: true
        }
    }, {
        tableName: "tour_operators"
    });

    return TourOperator;
};