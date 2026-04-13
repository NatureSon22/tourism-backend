"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    const bookmarkUser1 = await queryInterface.rawSelect(
      "users",
      { where: { email: "consumer1@gmail.com" } },
      ["id"],
    );

    const bookmarkUser2 = await queryInterface.rawSelect(
      "users",
      { where: { email: "basicadmin@gmail.com" } },
      ["id"],
    );

    const listingIds = await queryInterface.sequelize.query(
      `SELECT id FROM listings ORDER BY created_at ASC LIMIT 3`,
      { type: Sequelize.QueryTypes.SELECT },
    );

    if (!bookmarkUser1 || !bookmarkUser2) {
      throw new Error(
        "Bookmark seeder requires existing users in the users table.",
      );
    }

    if (!listingIds || listingIds.length < 3) {
      throw new Error("Bookmark seeder requires at least 3 existing listings.");
    }

    await queryInterface.bulkInsert(
      "bookmarks",
      [
        {
          id: "b1111111-1111-1111-1111-111111111111",
          user_id: bookmarkUser1,
          bookmarkable_id: listingIds[0].id,
          bookmarkable_type: "Listing",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b2222222-2222-2222-2222-222222222222",
          user_id: bookmarkUser1,
          bookmarkable_id: listingIds[1].id,
          bookmarkable_type: "Listing",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "b3333333-3333-3333-3333-333333333333",
          user_id: bookmarkUser2,
          bookmarkable_id: listingIds[2].id,
          bookmarkable_type: "Listing",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "bookmarks",
      {
        id: [
          "b1111111-1111-1111-1111-111111111111",
          "b2222222-2222-2222-2222-222222222222",
          "b3333333-3333-3333-3333-333333333333",
        ],
      },
      {},
    );
  },
};
