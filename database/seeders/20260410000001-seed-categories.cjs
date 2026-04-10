"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "categories",
      [
        {
          id: "1774836110470",
          parent_id: null,
          name: "Hotels",
          type: "Category",
          assigned_module: "d2222222-2222-2222-2222-222222222222",
          unique_attr_key: null,
          description:
            "Full-service hotels and lodging accommodations across Metro Manila and nearby provinces.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110471",
          parent_id: "1774836110470",
          name: "Resorts",
          type: "Sub-Category",
          assigned_module: "d2222222-2222-2222-2222-222222222222",
          unique_attr_key: null,
          description:
            "Resorts with mountain views, pools, and family-friendly amenities.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110472",
          parent_id: null,
          name: "Cafes",
          type: "Category",
          assigned_module: "d6666666-6666-6666-6666-666666666666",
          unique_attr_key: null,
          description:
            "Coffee shops, specialty cafes, and local bakeries found in Rizal and Manila.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110479",
          parent_id: "1774836110471",
          name: "Spa",
          type: "Sub-Category",
          assigned_module: "d5555555-5555-5555-5555-555555555555",
          unique_attr_key: null,
          description:
            "Day spas, massage centers, and wellness retreats in the Philippines.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110474",
          parent_id: null,
          name: "Adventure",
          type: "Category",
          assigned_module: "d3333333-3333-3333-3333-333333333333",
          unique_attr_key: null,
          description:
            "Outdoor adventure services like hiking, river rafting, and eco-camping.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110475",
          parent_id: null,
          name: "Restaurants",
          type: "Category",
          assigned_module: "d6666666-6666-6666-6666-666666666666",
          unique_attr_key: null,
          description:
            "Local restaurants and dining establishments offering Filipino cuisine.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110476",
          parent_id: null,
          name: "Cultural Sites",
          type: "Category",
          assigned_module: "d3333333-3333-3333-3333-333333333333",
          unique_attr_key: null,
          description:
            "Heritage landmarks, museums, and cultural attractions in the region.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "1774836110477",
          parent_id: null,
          name: "Tours",
          type: "Category",
          assigned_module: "d3333333-3333-3333-3333-333333333333",
          unique_attr_key: null,
          description:
            "Guided tours, city tours, and outdoor excursions around Metro Manila and Rizal.",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "categories",
      {
        id: [
          "1774836110470",
          "1774836110471",
          "1774836110472",
          "1774836110479",
          "1774836110474",
          "1774836110475",
          "1774836110476",
          "1774836110477",
        ],
      },
      {},
    );
  },
};
