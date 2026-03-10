"use strict";

const argon2 = require("argon2");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const { signRefreshToken } = require("../../src/middlewares/generateToken");

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const PWhash = await argon2.hash("tourpass");
    const cons1 = await argon2.hash("cons1");
    const admin1 = await argon2.hash("admin1");
    const admin2 = await argon2.hash("admin2");
    const admin1ID = crypto.randomUUID();
    const admin2ID = crypto.randomUUID();
    const RbasicAdminID = crypto.randomUUID();
    const RbasicAdminID2 = crypto.randomUUID();
    const PusermanagementID = crypto.randomUUID();
    const PmanageCategoryID = crypto.randomUUID();
    const PmanageListingID = crypto.randomUUID();
    const refreshToken = signRefreshToken(crypto.randomUUID());

    // LFSEEDUSERS  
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
        refresh_token: refreshToken,
      },
      {
        id: crypto.randomUUID(),
        email: "consumer1@gmail.com",
        password_hash: cons1,
        status: "ACTIVE",
        is_super_admin: false,
        created_at: new Date(),
        updated_at: new Date(),
        salt: crypto.randomBytes(16).toString("hex"),
        refresh_token: refreshToken,
      },
      {
        id: admin1ID,
        email: "basicadmin@gmail.com",
        password_hash: admin1,
        status: "ACTIVE",
        is_super_admin: false,
        created_at: new Date(),
        updated_at: new Date(),
        salt: crypto.randomBytes(16).toString("hex"),
        refresh_token: refreshToken,
      },
      {
        id: admin2ID,
        email: "basicadmin2@gmail.com",
        password_hash: admin2,
        status: "ACTIVE",
        is_super_admin: false,
        created_at: new Date(),
        updated_at: new Date(),
        salt: crypto.randomBytes(16).toString("hex"),
        refresh_token: refreshToken,
      }
    ]);
    // LFSEEDROLES
    await queryInterface.bulkInsert("roles", [
      {
        id: RbasicAdminID,
        name: "BASIC_ADMIN",
        description: "User with basic administrative privileges",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: RbasicAdminID2,
        name: "BASIC_ADMIN2",
        description: "User with restricted administrative privileges",
        created_at: new Date(),
        updated_at: new Date(),
      }
    ]);
    //LFSEEDPERMISSIONS
    await queryInterface.bulkInsert("permissions", [
      {
        id: PusermanagementID,
        name: "MANAGE_USERS",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: PmanageCategoryID,
        name: "MANAGE_CATEGORIES",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: PmanageListingID,
        name: "MANAGE_LISTINGS",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
    
    // LFSEEDROLEPERMISSIONS
    await queryInterface.bulkInsert("role_permissions", [
      {
        role_id: RbasicAdminID,
        permission_id: PusermanagementID,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        role_id: RbasicAdminID,
        permission_id: PmanageCategoryID,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        role_id: RbasicAdminID,
        permission_id: PmanageListingID,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        role_id: RbasicAdminID2,
        permission_id: PmanageCategoryID,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        role_id: RbasicAdminID2,
        permission_id: PmanageListingID,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
    // LFSEEDUSERROLES
    await queryInterface.bulkInsert("user_roles", [
      {
        user_id: admin1ID,
        role_id: RbasicAdminID,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        user_id: admin2ID,
        role_id: RbasicAdminID2,
        created_at: new Date(),
        updated_at: new Date(),
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
   await queryInterface.bulkDelete("user_roles", {
      user_id: admin1ID,
      user_id: admin2ID,
    });
    await queryInterface.bulkDelete("role_permissions", {
      role_id: RbasicAdminID,
      role_id: RbasicAdminID2,
    });
    await queryInterface.bulkDelete("permissions", {
      name: ["MANAGE_USERS", "MANAGE_CATEGORIES", "MANAGE_LISTINGS"],
    });
    await queryInterface.bulkDelete("roles", {
      name: "BASIC_ADMIN",
      name: "BASIC_ADMIN2",
    });
    await queryInterface.bulkDelete("users", {
      email: [
        "toursupadmin@gmail.com",
        "consumer1@gmail.com", 
        "basicadmin@gmail.com",
        "basicadmin2@gmail.com",
      ],
    });
  },
};