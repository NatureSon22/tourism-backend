'use strict';
const { v4: uuidv4 } = require('uuid');
const argon2 = require("argon2");
const crypto = require("crypto");
const { signRefreshToken } = require("../../src/middlewares/generateToken");

module.exports = {
  async up(queryInterface, Sequelize) {

    const PWhash = await argon2.hash("lemon")
    const consumerUserId = 'f70a5854-bd91-4e32-a936-1a7cc3e978bf';
    const refreshToken = signRefreshToken(crypto.randomUUID());

    await queryInterface.bulkInsert('users', [{
      id: consumerUserId,
      email: 'traveler@example.com',
      password_hash: PWhash, 
      status: 'ACTIVE',
      is_super_admin: false,
      created_at: new Date(),
      updated_at: new Date(),
      salt: crypto.randomBytes(16).toString("hex"),
      refresh_token: refreshToken,
    }], { ignoreDuplicates: true });

    await queryInterface.bulkInsert('consumer_profile', [{
      id: uuidv4(),
      user_id: consumerUserId,
      username: 'Lemonlikeme',
      first_name: 'Karl',
      last_name: 'Explorer',
      preferences: 'Hotel'
    }], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('consumer_profile', null, {});
    await queryInterface.bulkDelete('users', { email: 'traveler@example.com' }, {});
  }
};
