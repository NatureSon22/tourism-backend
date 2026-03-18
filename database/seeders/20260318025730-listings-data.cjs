'use strict';
const crypto = require("crypto");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    const creatorId = 'f70a5854-bd91-4e32-a936-1a7cc3e978bf'; 

    const modStays = crypto.randomUUID();
    const modActivities = crypto.randomUUID();

    const catResort = crypto.randomUUID();
    const catCabin = crypto.randomUUID();
    const catWaterSports = crypto.randomUUID();
    const catTours = crypto.randomUUID();
    const catWifi = crypto.randomUUID();
    const catPool = crypto.randomUUID();

    const listVilla = crypto.randomUUID();
    const listAlpine = crypto.randomUUID();
    const listSunset = crypto.randomUUID();
    const listPines = crypto.randomUUID();
    const listDowntown = crypto.randomUUID();
    const listEmerald = crypto.randomUUID();

    await queryInterface.bulkInsert('modules', [
      { id: modStays, name: 'Accommodations', description: 'Places to stay like hotels and cabins', is_active: true, created_at: now, updated_at: now },
      { id: modActivities, name: 'Experiences', description: 'Things to do like tours and sports', is_active: true, created_at: now, updated_at: now }
    ], {});

    await queryInterface.bulkInsert('categories', [
      { id: catResort, module_id: modStays, category_type: 'PRIMARY', name: 'Resort', description: 'Luxury stays with amenities', is_active: true, created_at: now, updated_at: now },
      { id: catCabin, module_id: modStays, category_type: 'PRIMARY', name: 'Cabin', description: 'Cozy nature retreats', is_active: true, created_at: now, updated_at: now },
      { id: catWaterSports, module_id: modActivities, category_type: 'SECONDARY', name: 'Water Sports', description: 'Surfing, diving, and more', is_active: true, created_at: now, updated_at: now },
      { id: catTours, module_id: modActivities, category_type: 'SECONDARY', name: 'Guided Tours', description: 'Local experts and sightseeing', is_active: true, created_at: now, updated_at: now },
      { id: catWifi, module_id: modStays, category_type: 'AMENITY', name: 'Free WiFi', description: 'High-speed internet access', is_active: true, created_at: now, updated_at: now },
      { id: catPool, module_id: modStays, category_type: 'AMENITY', name: 'Private Pool', description: 'Exclusive swimming area', is_active: true, created_at: now, updated_at: now }
    ], {});

    await queryInterface.bulkInsert('listings', [
      { id: listVilla, creator_id: creatorId, category_id: catResort, title: 'Crystal Cove Villa', description: 'Oceanfront villa with private pool', longitude: 120.9842, latitude: 14.5995, created_at: now, updated_at: now },
      { id: listAlpine, creator_id: creatorId, category_id: catCabin, title: 'Alpine Retreat Cabin', description: 'A cozy cabin in the snowy mountains', longitude: 121.0000, latitude: 14.6000, created_at: now, updated_at: now },
      { id: listSunset, creator_id: creatorId, category_id: catResort, title: 'Sunset Beach Hotel', description: 'Beachfront property with amazing views', longitude: 120.9500, latitude: 14.5800, created_at: now, updated_at: now },
      { id: listPines, creator_id: creatorId, category_id: catCabin, title: 'Whispering Pines Lodge', description: 'Deep in the forest, perfect for hiking', longitude: 121.0500, latitude: 14.6500, created_at: now, updated_at: now },
      { id: listDowntown, creator_id: creatorId, category_id: catResort, title: 'Downtown Luxury Suites', description: 'Heart of the city with premium service', longitude: 121.0200, latitude: 14.6200, created_at: now, updated_at: now },
      { id: listEmerald, creator_id: creatorId, category_id: catResort, title: 'Emerald Bay Resort', description: 'All-inclusive tropical getaway', longitude: 120.9000, latitude: 14.5500, created_at: now, updated_at: now }
    ], {});

    await queryInterface.bulkInsert('listing_categories', [
      // Crystal Cove Villa
      { id: crypto.randomUUID(), listing_id: listVilla, category_id: catResort, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listVilla, category_id: catPool, created_at: now, updated_at: now },
      
      // Alpine Retreat Cabin
      { id: crypto.randomUUID(), listing_id: listAlpine, category_id: catCabin, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listAlpine, category_id: catWifi, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listAlpine, category_id: catTours, created_at: now, updated_at: now },

      // Sunset Beach Hotel
      { id: crypto.randomUUID(), listing_id: listSunset, category_id: catResort, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listSunset, category_id: catWaterSports, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listSunset, category_id: catWifi, created_at: now, updated_at: now },

      // Whispering Pines Lodge
      { id: crypto.randomUUID(), listing_id: listPines, category_id: catCabin, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listPines, category_id: catTours, created_at: now, updated_at: now },

      // Downtown Luxury Suites
      { id: crypto.randomUUID(), listing_id: listDowntown, category_id: catResort, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listDowntown, category_id: catWifi, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listDowntown, category_id: catPool, created_at: now, updated_at: now },

      // Emerald Bay Resort 
      { id: crypto.randomUUID(), listing_id: listEmerald, category_id: catResort, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listEmerald, category_id: catWaterSports, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), listing_id: listEmerald, category_id: catPool, created_at: now, updated_at: now }
    ], {});
  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete('listing_categories', null, {});
    await queryInterface.bulkDelete('listings', null, {});
    await queryInterface.bulkDelete('categories', null, {});
    await queryInterface.bulkDelete('modules', null, {}); 
  }
};