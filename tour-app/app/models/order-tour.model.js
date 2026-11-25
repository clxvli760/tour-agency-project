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

    // R5: Тур в заказе принадлежит Заказу
    OrderTour.belongsTo(sequelize.models.order, {
        foreignKey: "orderNumber",
        as: "order"
    });

    // R6: Тур в заказе принадлежит Туру
    OrderTour.belongsTo(sequelize.models.tour, {
        foreignKey: "tourCode",
        as: "tour"
    });

    return OrderTour;
};