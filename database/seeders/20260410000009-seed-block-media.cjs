"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "block_media",
      [
        {
          id: "b1111111-1111-1111-1111-111111111111",
          content_block_id: "a1111111-1111-1111-1111-111111111111",
          media_id: "30111111-1111-1111-1111-111111111111",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b2222222-2222-2222-2222-222222222222",
          content_block_id: "a2222222-2222-2222-2222-222222222222",
          media_id: "30222222-2222-2222-2222-222222222222",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b3333333-3333-3333-3333-333333333333",
          content_block_id: "a3333333-3333-3333-3333-333333333333",
          media_id: "30333333-3333-3333-3333-333333333333",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b4444444-4444-4444-4444-444444444444",
          content_block_id: "a4444444-4444-4444-4444-444444444444",
          media_id: "30444444-4444-4444-4444-444444444444",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b5555555-5555-5555-5555-555555555555",
          content_block_id: "a5555555-5555-5555-5555-555555555555",
          media_id: "30555555-5555-5555-5555-555555555555",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b6666666-6666-6666-6666-666666666666",
          content_block_id: "a6666666-6666-6666-6666-666666666666",
          media_id: "30666666-6666-6666-6666-666666666666",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b7777777-7777-7777-7777-777777777777",
          content_block_id: "a7777777-7777-7777-7777-777777777777",
          media_id: "30777777-7777-7777-7777-777777777777",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b8888888-8888-8888-8888-888888888888",
          content_block_id: "a8888888-8888-8888-8888-888888888888",
          media_id: "30888888-8888-8888-8888-888888888888",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b9999999-9999-9999-9999-999999999999",
          content_block_id: "a9999999-9999-9999-9999-999999999999",
          media_id: "30999999-9999-9999-9999-999999999999",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b0aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          content_block_id: "a0aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          media_id: "30100000-0000-0000-0000-000000000000",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "block_media",
      {
        id: [
          "b1111111-1111-1111-1111-111111111111",
          "b2222222-2222-2222-2222-222222222222",
          "b3333333-3333-3333-3333-333333333333",
          "b4444444-4444-4444-4444-444444444444",
          "b5555555-5555-5555-5555-555555555555",
          "b6666666-6666-6666-6666-666666666666",
          "b7777777-7777-7777-7777-777777777777",
          "b8888888-8888-8888-8888-888888888888",
          "b9999999-9999-9999-9999-999999999999",
          "b0aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        ],
      },
      {},
    );
  },
};
