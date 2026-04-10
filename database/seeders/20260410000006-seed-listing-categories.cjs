"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "listing_categories",
      [
        {
          id: "71111111-1111-1111-1111-111111111111",
          listing_id: "41111111-1111-1111-1111-111111111111",
          category_id: "1774836110471",
          attr_value: "Mountain Resort",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "72222222-2222-2222-2222-222222222222",
          listing_id: "42222222-2222-2222-2222-222222222222",
          category_id: "1774836110479",
          attr_value: "Wellness Spa",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "73333333-3333-3333-3333-333333333333",
          listing_id: "43333333-3333-3333-3333-333333333333",
          category_id: "1774836110474",
          attr_value: "Eco Adventure",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "74444444-4444-4444-4444-444444444444",
          listing_id: "44444444-4444-4444-4444-444444444444",
          category_id: "1774836110472",
          attr_value: "Specialty Cafe",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "75555555-5555-5555-5555-555555555555",
          listing_id: "45555555-5555-5555-5555-555555555555",
          category_id: "1774836110476",
          attr_value: "Heritage Tour",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "76666666-6666-6666-6666-666666666666",
          listing_id: "46666666-6666-6666-6666-666666666666",
          category_id: "1774836110472",
          attr_value: "Lakeside Cafe",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "77777777-7777-7777-7777-777777777777",
          listing_id: "47777777-7777-7777-7777-777777777777",
          category_id: "1774836110471",
          attr_value: "Eco Resort",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "78888888-8888-8888-8888-888888888888",
          listing_id: "48888888-8888-8888-8888-888888888888",
          category_id: "1774836110470",
          attr_value: "Hotel",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "79999999-9999-9999-9999-999999999999",
          listing_id: "49999999-9999-9999-9999-999999999999",
          category_id: "1774836110471",
          attr_value: "Nature Retreat",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "70aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          listing_id: "40100000-0000-0000-0000-000000000000",
          category_id: "1774836110477",
          attr_value: "Cruise Tour",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "listing_categories",
      {
        id: [
          "71111111-1111-1111-1111-111111111111",
          "72222222-2222-2222-2222-222222222222",
          "73333333-3333-3333-3333-333333333333",
          "74444444-4444-4444-4444-444444444444",
          "75555555-5555-5555-5555-555555555555",
          "76666666-6666-6666-6666-666666666666",
          "77777777-7777-7777-7777-777777777777",
          "78888888-8888-8888-8888-888888888888",
          "79999999-9999-9999-9999-999999999999",
          "70aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        ],
      },
      {},
    );
  },
};
