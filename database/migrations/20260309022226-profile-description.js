'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable("admin_profile", {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      user_id: {
        type: Sequeslize.UUID,
        allowNull: false,
        unique: true, 
        references: { model: "users", key: "id" },
        onDelete: "CASCADE",
      },
      first_name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      last_name: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
  });
  await queryInterface.createTable("consumer_profile", {
    id: {
      type: Sequelize.UUID,
      defaultValue: Sequelize.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    user_id: {
      type: Sequeslize.UUID,
      allowNull: false,
      unique: true, 
      references: { model: "users", key: "id" },
      onDelete: "CASCADE",
    },
    first_name: {
      type: Sequelize.STRING(50),
      allowNull: false,
    },
    last_name: {
      type: Sequelize.STRING(50),
      allowNull: false,
    },
    preferences: {
      type: Sequelize.ENUM('Hotel', 'Restaurant', 'Food_dining'),
    },
  });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("admin_profile");
    await queryInterface.dropTable("consumer_profile");
  }
};
