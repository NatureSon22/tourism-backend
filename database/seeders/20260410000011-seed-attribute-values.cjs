"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "categories",
      [
        {
          id: "attr_duration",
          parent_id: null,
          name: "Duration",
          type: "Unique-Attributes",
          assigned_module: "d3333333-3333-3333-3333-333333333333",
          unique_attr_key: "duration",
          description: "Allowed duration values for time-based listings.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "attr_group_size",
          parent_id: null,
          name: "Group Size",
          type: "Unique-Attributes",
          assigned_module: "d3333333-3333-3333-3333-333333333333",
          unique_attr_key: "group_size",
          description:
            "Allowed group size options for tour and experience listings.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "attr_meal_plan",
          parent_id: null,
          name: "Meal Plan",
          type: "Unique-Attributes",
          assigned_module: "d6666666-6666-6666-6666-666666666666",
          unique_attr_key: "meal_plan",
          description:
            "Meal plan options for dining and accommodation listings.",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );

    await queryInterface.bulkInsert(
      "attribute_values",
      [
        {
          id: "e1111111-1111-1111-1111-111111111111",
          category_id: "attr_duration",
          value: "1 hour",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e2222222-2222-2222-2222-222222222222",
          category_id: "attr_duration",
          value: "2 hours",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e3333333-3333-3333-3333-333333333333",
          category_id: "attr_duration",
          value: "4 hours",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e4444444-4444-4444-4444-444444444444",
          category_id: "attr_group_size",
          value: "Up to 5 people",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e5555555-5555-5555-5555-555555555555",
          category_id: "attr_group_size",
          value: "Up to 10 people",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e6666666-6666-6666-6666-666666666666",
          category_id: "attr_group_size",
          value: "11+ people",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e7777777-7777-7777-7777-777777777777",
          category_id: "attr_meal_plan",
          value: "Breakfast included",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e8888888-8888-8888-8888-888888888888",
          category_id: "attr_meal_plan",
          value: "Half board",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "e9999999-9999-9999-9999-999999999999",
          category_id: "attr_meal_plan",
          value: "Full board",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "attribute_values",
      {
        id: [
          "e1111111-1111-1111-1111-111111111111",
          "e2222222-2222-2222-2222-222222222222",
          "e3333333-3333-3333-3333-333333333333",
          "e4444444-4444-4444-4444-444444444444",
          "e5555555-5555-5555-5555-555555555555",
          "e6666666-6666-6666-6666-666666666666",
          "e7777777-7777-7777-7777-777777777777",
          "e8888888-8888-8888-8888-888888888888",
          "e9999999-9999-9999-9999-999999999999",
        ],
      },
      {},
    );

    await queryInterface.bulkDelete(
      "categories",
      {
        id: ["attr_duration", "attr_group_size", "attr_meal_plan"],
      },
      {},
    );
  },
};
