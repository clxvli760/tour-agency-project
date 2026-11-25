module.exports = (sequelize, Sequelize) => {
    const Tour = sequelize.define("tour", {
        tourCode: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "tour_code"
        },
        name: {
            type: Sequelize.STRING(50),
            allowNull: false,
            unique: true
        },
        countryCode: {
            type: Sequelize.INTEGER,
            allowNull: false,
            field: "country_code"
        },
        operatorCode: {
            type: Sequelize.INTEGER,
            allowNull: false,
            field: "operator_code"
        },
        hotel: {
            type: Sequelize.STRING(50),
            allowNull: false
        },
        mealType: {
            type: Sequelize.STRING(50),
            allowNull: false,
            field: "meal_type"
        },
        arrivalDate: {
            type: Sequelize.DATEONLY,
            allowNull: false,
            field: "arrival_date"
        },
        departureDate: {
            type: Sequelize.DATEONLY,
            allowNull: false,
            field: "departure_date"
        },
        price: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false
        },
        description: {
            type: Sequelize.STRING(256)
        }
    }, {
        tableName: "tours"
    });

   
    return Tour;
};