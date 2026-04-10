"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "modules",
      [
        {
          id: "d1111111-1111-1111-1111-111111111111",
          name: "User Preference",
          description: "User preference settings and personalization module.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d2222222-2222-2222-2222-222222222222",
          name: "Accommodation",
          description: "Hotel, resort, and lodging management module.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d3333333-3333-3333-3333-333333333333",
          name: "General Activities",
          description: "Tours, cultural experiences, and adventure activities.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d4444444-4444-4444-4444-444444444444",
          name: "Events & Festivals",
          description:
            "Event listings, festivals, and seasonal experiences module.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d5555555-5555-5555-5555-555555555555",
          name: "Local Services",
          description:
            "Local service providers such as spas, guides, and vendors.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d6666666-6666-6666-6666-666666666666",
          name: "Food & Dining",
          description: "Restaurants, cafes, and dining experiences module.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d7777777-7777-7777-7777-777777777777",
          name: "Transportation",
          description: "Transport options and travel logistics module.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "d8888888-8888-8888-8888-888888888888",
          name: "Community Forum",
          description: "Community discussion and review module.",
          is_active: true,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "modules",
      {
        id: [
          "d1111111-1111-1111-1111-111111111111",
          "d2222222-2222-2222-2222-222222222222",
          "d3333333-3333-3333-3333-333333333333",
          "d4444444-4444-4444-4444-444444444444",
          "d5555555-5555-5555-5555-555555555555",
          "d6666666-6666-6666-6666-666666666666",
          "d7777777-7777-7777-7777-777777777777",
          "d8888888-8888-8888-8888-888888888888",
        ],
      },
      {},
    );
  },
};
