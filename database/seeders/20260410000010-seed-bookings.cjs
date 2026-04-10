"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const bookingUser = await queryInterface.rawSelect(
      "users",
      { where: { email: "consumer1@gmail.com" } },
      ["id"],
    );
    const otherUser = await queryInterface.rawSelect(
      "users",
      { where: { email: "basicadmin@gmail.com" } },
      ["id"],
    );

    await queryInterface.bulkInsert(
      "bookings",
      [
        {
          id: "c1111111-1111-1111-1111-111111111111",
          listing_id: "41111111-1111-1111-1111-111111111111",
          user_id: bookingUser,
          booked_price: "6200.00",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "c2222222-2222-2222-2222-222222222222",
          listing_id: "43333333-3333-3333-3333-333333333333",
          user_id: bookingUser,
          booked_price: "2100.00",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "c3333333-3333-3333-3333-333333333333",
          listing_id: "40100000-0000-0000-0000-000000000000",
          user_id: otherUser,
          booked_price: "1700.00",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "bookings",
      {
        id: [
          "c1111111-1111-1111-1111-111111111111",
          "c2222222-2222-2222-2222-222222222222",
          "c3333333-3333-3333-3333-333333333333",
        ],
      },
      {},
    );
  },
};
