module.exports = (sequelize, Sequelize) => {
    const Tour = sequelize.define("tour", {
        title: {
            type: Sequelize.STRING,
            allowNull: false
        },
        description: {
            type: Sequelize.STRING
        },
        price: {
            type: Sequelize.FLOAT
        },
        published: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
        }
    });

    return Tour;
};