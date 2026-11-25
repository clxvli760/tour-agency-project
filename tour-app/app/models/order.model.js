module.exports = (sequelize, Sequelize) => {
    const Order = sequelize.define("order", {
        orderNumber: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            field: "order_number"
        },
        clientCode: {
            type: Sequelize.INTEGER,
            allowNull: false,
            field: "client_code"
        },
        employeeCode: {
            type: Sequelize.INTEGER,
            allowNull: false,
            field: "employee_code"
        },
        orderDate: {
            type: Sequelize.DATEONLY,
            allowNull: false,
            field: "order_date"
        },
        status: {
            type: Sequelize.STRING(50),
            allowNull: false,
            validate: {
                isIn: [["Новый", "Оплачен", "Отменён"]]
            }
        },
        paymentDate: {
            type: Sequelize.DATEONLY,
            field: "payment_date"
        },
        totalAmount: {
            type: Sequelize.DECIMAL(10, 2),
            allowNull: false,
            field: "total_amount"
        }
    }, {
        tableName: "orders"
    });

    // R3: Заказ принадлежит Клиенту
    Order.belongsTo(sequelize.models.client, {
        foreignKey: "clientCode",
        as: "client"
    });

    // R4: Заказ принадлежит Сотруднику
    Order.belongsTo(sequelize.models.employee, {
        foreignKey: "employeeCode",
        as: "employee"
    });

    return Order;
};