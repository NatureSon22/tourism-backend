'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('listing_categories', [
      {
        id: 1,
        listing_id: 'list-001', 
        category_id: 1,         
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        listing_id: 'list-001', 
        category_id: 2,         
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('listing_categories', null, {});
  }
};
