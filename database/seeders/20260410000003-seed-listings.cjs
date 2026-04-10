"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const merchantAdmin1 = await queryInterface.rawSelect(
      "users",
      { where: { email: "basicadmin@gmail.com" } },
      ["id"],
    );
    const merchantAdmin2 = await queryInterface.rawSelect(
      "users",
      { where: { email: "basicadmin2@gmail.com" } },
      ["id"],
    );
    const merchantConsumer = await queryInterface.rawSelect(
      "users",
      { where: { email: "consumer1@gmail.com" } },
      ["id"],
    );

    await queryInterface.bulkInsert(
      "listings",
      [
        {
          id: "41111111-1111-1111-1111-111111111111",
          title: "Antipolo Ridgeview Resort",
          thumbnail: "30111111-1111-1111-1111-111111111111",
          base_price: "6200.00",
          merchant_id: merchantAdmin1,
          module_id: "d2222222-2222-2222-2222-222222222222",
          main_category_id: "1774836110471",
          status: "Active",
          highlights:
            "Luxury resort perched in Antipolo with infinity pools, private villas, and mountain vistas.",
          email: "stay@ridgeview.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "42222222-2222-2222-2222-222222222222",
          title: "Rizal Hills Spa & Wellness",
          thumbnail: "30222222-2222-2222-2222-222222222222",
          base_price: "3200.00",
          merchant_id: merchantAdmin2,
          module_id: "d5555555-5555-5555-5555-555555555555",
          main_category_id: "1774836110479",
          status: "Active",
          highlights:
            "Holistic spa retreat offering massage packages, hydrotherapy, and ambient garden lounges.",
          email: "booking@rizalhillsspa.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "43333333-3333-3333-3333-333333333333",
          title: "Sierra Madre Adventure Camp",
          thumbnail: "30333333-3333-3333-3333-333333333333",
          base_price: "2100.00",
          merchant_id: merchantConsumer,
          module_id: "d3333333-3333-3333-3333-333333333333",
          main_category_id: "1774836110474",
          status: "Active",
          highlights:
            "Eco-camp base for guided hikes, river treks, and overnight glamping in the Sierra Madre range.",
          email: "info@sierraadventure.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "44444444-4444-4444-4444-444444444444",
          title: "Hinulugang Taktak Cafe",
          thumbnail: "30444444-4444-4444-4444-444444444444",
          base_price: "450.00",
          merchant_id: merchantAdmin1,
          module_id: "d6666666-6666-6666-6666-666666666666",
          main_category_id: "1774836110472",
          status: "Active",
          highlights:
            "Cozy cafe near the falls serving barako coffee, pastries, and local merienda favorites.",
          email: "hello@taktakcafe.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "45555555-5555-5555-5555-555555555555",
          title: "Pililla Heritage Tours",
          thumbnail: "30555555-5555-5555-5555-555555555555",
          base_price: "950.00",
          merchant_id: merchantAdmin2,
          module_id: "d3333333-3333-3333-3333-333333333333",
          main_category_id: "1774836110476",
          status: "Active",
          highlights:
            "Guided heritage tours around Pililla, including the old church, rice terraces, and local craft stops.",
          email: "tours@pilillaheritage.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "46666666-6666-6666-6666-666666666666",
          title: "Cosy Laguna Lakeside Cafe",
          thumbnail: "30666666-6666-6666-6666-666666666666",
          base_price: "380.00",
          merchant_id: merchantConsumer,
          module_id: "d6666666-6666-6666-6666-666666666666",
          main_category_id: "1774836110472",
          status: "Active",
          highlights:
            "Lakeside cafe with Filipino comfort food and coffee overlooking Laguna de Bay.",
          email: "reservations@cosylaguna.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "47777777-7777-7777-7777-777777777777",
          title: "Timberland Eco-Resort",
          thumbnail: "30777777-7777-7777-7777-777777777777",
          base_price: "7800.00",
          merchant_id: merchantAdmin1,
          module_id: "d2222222-2222-2222-2222-222222222222",
          main_category_id: "1774836110471",
          status: "Active",
          highlights:
            "Mountain resort with villa cottages, tree-top dining, and eco-forest trails near Rizal.",
          email: "stay@timberlandeco.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "48888888-8888-8888-8888-888888888888",
          title: "Antipolo Sundown Hotel",
          thumbnail: "30888888-8888-8888-8888-888888888888",
          base_price: "5200.00",
          merchant_id: merchantAdmin2,
          module_id: "d2222222-2222-2222-2222-222222222222",
          main_category_id: "1774836110470",
          status: "Active",
          highlights:
            "City-edge hotel offering sunset views, open-air dining, and easy access to Antipolo attractions.",
          email: "contact@sundownhotel.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "49999999-9999-9999-9999-999999999999",
          title: "Mount Purro Nature Retreat",
          thumbnail: "30999999-9999-9999-9999-999999999999",
          base_price: "4900.00",
          merchant_id: merchantConsumer,
          module_id: "d2222222-2222-2222-2222-222222222222",
          main_category_id: "1774836110471",
          status: "Active",
          highlights:
            "Rainforest retreat offering organic meals, timber cabins, and cultural immersion near Tanay.",
          email: "stay@mountpurro.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "40100000-0000-0000-0000-000000000000",
          title: "Manila Bay Evening Cruise Lounge",
          thumbnail: "30100000-0000-0000-0000-000000000000",
          base_price: "1700.00",
          merchant_id: merchantAdmin1,
          module_id: "d3333333-3333-3333-3333-333333333333",
          main_category_id: "1774836110477",
          status: "Active",
          highlights:
            "Sunset cruise lounge on Manila Bay with drinks, shore-side sights, and evening city views.",
          email: "bookings@baycruise.ph",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "listings",
      {
        id: [
          "41111111-1111-1111-1111-111111111111",
          "42222222-2222-2222-2222-222222222222",
          "43333333-3333-3333-3333-333333333333",
          "44444444-4444-4444-4444-444444444444",
          "45555555-5555-5555-5555-555555555555",
          "46666666-6666-6666-6666-666666666666",
          "47777777-7777-7777-7777-777777777777",
          "48888888-8888-8888-8888-888888888888",
          "49999999-9999-9999-9999-999999999999",
          "40100000-0000-0000-0000-000000000000",
        ],
      },
      {},
    );
  },
};
