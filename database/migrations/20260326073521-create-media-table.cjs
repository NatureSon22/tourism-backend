'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('media', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4, 
        primary_key: true,
        allowNull: false
      },
      entity_type: {
        type: Sequelize.ENUM('USER_PROFILE', 'LISTING', 'ADMIN_PROFILE', "FORUM_IMAGE"),
        allowNull: false
      },
      entity_id: {
        type: Sequelize.UUID,
        allowNull: false
      },
      media_path: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      media_type: {
        type: Sequelize.ENUM('IMAGE', 'VIDEO', 'DOCUMENT'),
        allowNull: false
      },
      file_hash: {
        type: Sequelize.STRING(64), 
        allowNull: false, 
        comment: 'SHA-256 integrity hash for the file'
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    await queryInterface.addIndex('media', ['entity_type', 'entity_id'], {
      name: 'media_polymorphic_index'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('media');
  }
};