'use strict';
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Todos', {
      id: { allowNull:false, autoIncrement:true, primaryKey:true, type: Sequelize.INTEGER },
      title: { type: Sequelize.STRING },
      done: { type: Sequelize.BOOLEAN, defaultValue: false },
      createdAt: { allowNull:false, type: Sequelize.DATE, defaultValue: Sequelize.literal('NOW()') },
      updatedAt: { allowNull:false, type: Sequelize.DATE, defaultValue: Sequelize.literal('NOW()') }
    });
  },
  async down (queryInterface) {
    await queryInterface.dropTable('Todos');
  }
};
