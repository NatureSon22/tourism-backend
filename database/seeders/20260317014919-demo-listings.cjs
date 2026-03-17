'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('listings', [
      {
        id: 'list-001',
        creator_id: '031efcd3-5aee-4cb4-9cc5-72f1231cecad', 
        title: 'Crystal Cove Villa',
        description: 'Oceanfront villa with private pool',
        category_id: 1,
        longitude: 120.9842,
        latitude: 14.5995,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('listings', null, {});
  }
};
