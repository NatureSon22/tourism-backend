"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("users", [
      {
        name: "John Doe",
        email: "john@example.com",
        status: "active",
        created_at: new Date(),
      },
      {
        name: "Jane Smith",
        email: "jane@example.com",
        status: "active",
        created_at: new Date(),
      },
      {
        name: "Bob Wilson",
        email: "bob@example.com",
        status: "pending",
        created_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("users", null, {});
  },
};
