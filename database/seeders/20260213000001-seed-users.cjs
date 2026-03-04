"use strict";

const argon2 = require("argon2");
const crypto = require("crypto");

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const PWhash = await argon2.hash("tourpass") 
      await queryInterface.bulkInsert("users", [
        {
          id: crypto.randomUUID(),
          email: "toursupadmin@gmail.com",
          password_hash: PWhash,
          status: "ACTIVE",
          is_super_admin: true,
          created_at: new Date(),
          updated_at: new Date(),
          salt: crypto.randomBytes(16).toString("hex"),
        },
      ]);
        },
        async down(queryInterface, Sequelize) {
          await queryInterface.bulkDelete("users", {
            email: "toursupadmin@gmail.com",
          }, {});
        }
      }
