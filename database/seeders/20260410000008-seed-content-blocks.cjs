"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "content_blocks",
      [
        {
          id: "a1111111-1111-1111-1111-111111111111",
          listing_info_id: "81222222-2222-2222-2222-222222222222",
          type: "text",
          body_text:
            "Guests can enjoy an infinity pool, private villas, and guided nature walks at Antipolo Ridgeview Resort.",
          body_html:
            "<p>Guests can enjoy an infinity pool, private villas, and guided nature walks at Antipolo Ridgeview Resort.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a2222222-2222-2222-2222-222222222222",
          listing_info_id: "82444444-4444-4444-4444-444444444444",
          type: "text",
          body_text:
            "The spa offers Filipino hilot, hydrotherapy rituals, and a quiet garden lounge.",
          body_html:
            "<p>The spa offers Filipino hilot, hydrotherapy rituals, and a quiet garden lounge.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a3333333-3333-3333-3333-333333333333",
          listing_info_id: "83666666-6666-6666-6666-666666666666",
          type: "text",
          body_text:
            "Campers can experience guided treks, river crossings, and eco-friendly nights under the stars.",
          body_html:
            "<p>Campers can experience guided treks, river crossings, and eco-friendly nights under the stars.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a4444444-4444-4444-4444-444444444444",
          listing_info_id: "84888888-8888-8888-8888-888888888888",
          type: "text",
          body_text:
            "The cafe serves barako coffee, local pastries, and scenic garden seating near the falls.",
          body_html:
            "<p>The cafe serves barako coffee, local pastries, and scenic garden seating near the falls.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a5555555-5555-5555-5555-555555555555",
          listing_info_id: "85aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          type: "text",
          body_text:
            "Pililla Heritage Tours includes visits to the old church, rice terraces, and local handicraft stops.",
          body_html:
            "<p>Pililla Heritage Tours includes visits to the old church, rice terraces, and local handicraft stops.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a6666666-6666-6666-6666-666666666666",
          listing_info_id: "86222222-2222-2222-2222-222222222222",
          type: "text",
          body_text:
            "Cosy Laguna Lakeside Cafe offers lake views, Filipino snacks, and refreshing iced coffee.",
          body_html:
            "<p>Cosy Laguna Lakeside Cafe offers lake views, Filipino snacks, and refreshing iced coffee.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a7777777-7777-7777-7777-777777777777",
          listing_info_id: "87444444-4444-4444-4444-444444444444",
          type: "text",
          body_text:
            "Timberland Eco-Resort features forest cottages, hiking paths, and sustainable dining experiences.",
          body_html:
            "<p>Timberland Eco-Resort features forest cottages, hiking paths, and sustainable dining experiences.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a8888888-8888-8888-8888-888888888888",
          listing_info_id: "88666666-6666-6666-6666-666666666666",
          type: "text",
          body_text:
            "Antipolo Sundown Hotel offers sunset city views, modern rooms, and quick access to local sights.",
          body_html:
            "<p>Antipolo Sundown Hotel offers sunset city views, modern rooms, and quick access to local sights.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a9999999-9999-9999-9999-999999999999",
          listing_info_id: "89888888-8888-8888-8888-888888888888",
          type: "text",
          body_text:
            "Mount Purro Nature Retreat provides organic meals, cultural workshops, and rainforest relaxation.",
          body_html:
            "<p>Mount Purro Nature Retreat provides organic meals, cultural workshops, and rainforest relaxation.</p>",
          order: 0,
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "a0aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          listing_info_id: "90aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          type: "text",
          body_text:
            "Manila Bay Evening Cruise Lounge features sunset drinks, ambient music, and waterfront views.",
          body_html:
            "<p>Manila Bay Evening Cruise Lounge features sunset drinks, ambient music, and waterfront views.</p>",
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
      "content_blocks",
      {
        id: [
          "a1111111-1111-1111-1111-111111111111",
          "a2222222-2222-2222-2222-222222222222",
          "a3333333-3333-3333-3333-333333333333",
          "a4444444-4444-4444-4444-444444444444",
          "a5555555-5555-5555-5555-555555555555",
          "a6666666-6666-6666-6666-666666666666",
          "a7777777-7777-7777-7777-777777777777",
          "a8888888-8888-8888-8888-888888888888",
          "a9999999-9999-9999-9999-999999999999",
          "a0aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        ],
      },
      {},
    );
  },
};
