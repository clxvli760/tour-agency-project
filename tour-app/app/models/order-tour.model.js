module.exports = (sequelize, Sequelize) => {
    const OrderTour = sequelize.define("orderTour", {
        orderNumber: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            field: "order_number"
        },
        tourCode: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            field: "tour_code"
        },
        quantity: {
            type: Sequelize.INTEGER,
            allowNull: false
        },
        priceAtBooking: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false,
            field: "price_at_booking"
        }
    }, {
        tableName: "order_tours",
        timestamps: false
    });

   

    return OrderTour;
};