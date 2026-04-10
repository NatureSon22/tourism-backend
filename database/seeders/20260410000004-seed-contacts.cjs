"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "contacts",
      [
        {
          id: "51111111-1111-1111-1111-111111111111",
          listing_id: "41111111-1111-1111-1111-111111111111",
          type: "phone",
          label: "Reservations",
          number: "+63 2 8745 1200",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "52222222-2222-2222-2222-222222222222",
          listing_id: "42222222-2222-2222-2222-222222222222",
          type: "phone",
          label: "Spa Reception",
          number: "+63 2 8721 3345",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "53333333-3333-3333-3333-333333333333",
          listing_id: "43333333-3333-3333-3333-333333333333",
          type: "phone",
          label: "Camp Desk",
          number: "+63 2 8720 4400",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "54444444-4444-4444-4444-444444444444",
          listing_id: "44444444-4444-4444-4444-444444444444",
          type: "phone",
          label: "Cafe Hotline",
          number: "+63 2 8727 9988",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "55555555-5555-5555-5555-555555555555",
          listing_id: "45555555-5555-5555-5555-555555555555",
          type: "phone",
          label: "Tour Reservations",
          number: "+63 2 8722 7766",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "56666666-6666-6666-6666-666666666666",
          listing_id: "46666666-6666-6666-6666-666666666666",
          type: "phone",
          label: "Cafe Service",
          number: "+63 2 8733 2244",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "57777777-7777-7777-7777-777777777777",
          listing_id: "47777777-7777-7777-7777-777777777777",
          type: "phone",
          label: "Front Desk",
          number: "+63 2 8729 5566",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "58888888-8888-8888-8888-888888888888",
          listing_id: "48888888-8888-8888-8888-888888888888",
          type: "phone",
          label: "Reception",
          number: "+63 2 8738 1100",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "59999999-9999-9999-9999-999999999999",
          listing_id: "49999999-9999-9999-9999-999999999999",
          type: "phone",
          label: "Retreat Office",
          number: "+63 2 8711 9900",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "50aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          listing_id: "40100000-0000-0000-0000-000000000000",
          type: "phone",
          label: "Booking Line",
          number: "+63 2 8790 3321",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "contacts",
      {
        id: [
          "51111111-1111-1111-1111-111111111111",
          "52222222-2222-2222-2222-222222222222",
          "53333333-3333-3333-3333-333333333333",
          "54444444-4444-4444-4444-444444444444",
          "55555555-5555-5555-5555-555555555555",
          "56666666-6666-6666-6666-666666666666",
          "57777777-7777-7777-7777-777777777777",
          "58888888-8888-8888-8888-888888888888",
          "59999999-9999-9999-9999-999999999999",
          "50aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        ],
      },
      {},
    );
  },
};
