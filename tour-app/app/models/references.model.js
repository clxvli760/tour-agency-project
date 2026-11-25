module.exports = (db) => {

    // R1: Страна 1:N Тур
    db.tour.belongsTo(db.country, {
        foreignKey: "countryCode",
        as: "country"
    });

    // R2: Туроператор 1:N Тур
    db.tour.belongsTo(db.tourOperator, {
        foreignKey: "operatorCode",
        as: "operator"
    });

    // R3: Клиент 1:N Заказ
    db.order.belongsTo(db.client, {
        foreignKey: "clientCode",
        as: "client"
    });

    // R4: Сотрудник 1:N Заказ
    db.order.belongsTo(db.employee, {
        foreignKey: "employeeCode",
        as: "employee"
    });

    // R5: Заказ 1:N Тур в заказе (идентифицирующая)
    db.orderTour.belongsTo(db.order, {
        foreignKey: "orderNumber",
        as: "order"
    });

    // R6: Тур 1:N Тур в заказе (идентифицирующая)
    db.orderTour.belongsTo(db.tour, {
        foreignKey: "tourCode",
        as: "tour"
    });

};