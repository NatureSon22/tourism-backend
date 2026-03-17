'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('categories', [
      {
        id: 1,
        module_name: 'LISTINGS',
        category_type: 'PRIMARY',
        name: 'Resort',
        description: 'Luxury stays with amenities',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 2,
        module_name: 'LISTINGS',
        category_type: 'SECONDARY',
        name: 'Water Sports',
        description: 'Surfing, diving, and more',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: 3,
        module_name: 'LISTINGS',
        category_type: 'AMENITY', 
        name: 'Free WiFi',
        description: 'High-speed internet access',
        is_active: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('categories', null, {});
  }
};
