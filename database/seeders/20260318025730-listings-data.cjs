'use strict';
const crypto = require("crypto");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    const creatorId = 'f70a5854-bd91-4e32-a936-1a7cc3e978bf'; 

    // --- Module IDs ---
    const modStays = crypto.randomUUID();
    const modActivities = crypto.randomUUID();

    // --- Category IDs ---
    const catResort = crypto.randomUUID();
    const catCabin = crypto.randomUUID();
    const catHotel = crypto.randomUUID();
    const catApartment = crypto.randomUUID();

    const catWaterSports = crypto.randomUUID();
    const catTours = crypto.randomUUID();
    const catBeachHotel = crypto.randomUUID();
    const catBudgetHotel = crypto.randomUUID();

    const catWifi = crypto.randomUUID();
    const catPool = crypto.randomUUID();
    const catFrontDesk = crypto.randomUUID();
    const catParking = crypto.randomUUID();

    // --- 15 NEW Listing IDs ---
    const newListings = Array.from({ length: 15 }, () => crypto.randomUUID());

    await queryInterface.bulkInsert('modules', [
      { id: modStays, name: 'Accommodations', description: 'Places to stay', is_active: true, created_at: now, updated_at: now },
      { id: modActivities, name: 'Experiences', description: 'Things to do', is_active: true, created_at: now, updated_at: now }
    ], {});

    await queryInterface.bulkInsert('categories', [
      { id: catResort, module_id: modStays, category_type: 'PRIMARY', name: 'Resort', description: 'Luxury stays', is_active: true, created_at: now, updated_at: now },
      { id: catCabin, module_id: modStays, category_type: 'PRIMARY', name: 'Cabin', description: 'Nature retreats', is_active: true, created_at: now, updated_at: now },
      { id: catHotel, module_id: modStays, category_type: 'PRIMARY', name: 'Hotel', description: 'Standard hotel rooms', is_active: true, created_at: now, updated_at: now },
      { id: catApartment, module_id: modStays, category_type: 'PRIMARY', name: 'Apartment', description: 'Self-catering units', is_active: true, created_at: now, updated_at: now },
      { id: catWaterSports, module_id: modActivities, category_type: 'SECONDARY', name: 'Water Sports', description: 'Surfing, diving', is_active: true, created_at: now, updated_at: now },
      { id: catTours, module_id: modActivities, category_type: 'SECONDARY', name: 'Guided Tours', description: 'Sightseeing', is_active: true, created_at: now, updated_at: now },
      { id: catBeachHotel, module_id: modStays, category_type: 'SECONDARY', name: 'Beach Hotel', description: 'By the shore', is_active: true, created_at: now, updated_at: now },
      { id: catBudgetHotel, module_id: modStays, category_type: 'SECONDARY', name: 'Budget Hotel', description: 'Value for money', is_active: true, created_at: now, updated_at: now },
      { id: catWifi, module_id: modStays, category_type: 'AMENITY', name: 'Free WiFi', description: 'Internet', is_active: true, created_at: now, updated_at: now },
      { id: catPool, module_id: modStays, category_type: 'AMENITY', name: 'Private Pool', description: 'Swimming', is_active: true, created_at: now, updated_at: now },
      { id: catFrontDesk, module_id: modStays, category_type: 'AMENITY', name: '24-hour front desk', description: 'Reception', is_active: true, created_at: now, updated_at: now },
      { id: catParking, module_id: modStays, category_type: 'AMENITY', name: 'Free Parking', description: 'No charge for cars', is_active: true, created_at: now, updated_at: now }
    ], {});

    // --- Original + 15 New Listings ---
    const listingsData = [
      // Original 7
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catResort, title: 'Crystal Cove Villa', description: 'Oceanfront villa with private pool', longitude: 120.9842, latitude: 14.5995, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catCabin, title: 'Alpine Retreat Cabin', description: 'Cozy cabin in the snowy mountains', longitude: 121.0000, latitude: 14.6000, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catHotel, title: 'Sunset Beach Hotel', description: 'Beachfront property with views', longitude: 120.9500, latitude: 14.5800, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catCabin, title: 'Whispering Pines Lodge', description: 'Deep in the forest', longitude: 121.0500, latitude: 14.6500, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catApartment, title: 'Downtown Luxury Suites', description: 'Heart of the city', longitude: 121.0200, latitude: 14.6200, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catResort, title: 'Emerald Bay Resort', description: 'All-inclusive tropical getaway', longitude: 120.9000, latitude: 14.5500, created_at: now, updated_at: now },
      { id: crypto.randomUUID(), creator_id: creatorId, category_id: catHotel, title: 'City Sleep Inn', description: 'Convenient and cheap', longitude: 121.0300, latitude: 14.6100, created_at: now, updated_at: now },
      
      // 15 New Ones
      { id: newListings[0], creator_id: creatorId, category_id: catCabin, title: 'The Lakefront Log', description: 'Rustic logs with modern wifi', longitude: 121.11, latitude: 14.71, created_at: now, updated_at: now },
      { id: newListings[1], creator_id: creatorId, category_id: catApartment, title: 'Skyline Penthouse', description: 'Top floor with parking', longitude: 121.05, latitude: 14.63, created_at: now, updated_at: now },
      { id: newListings[2], creator_id: creatorId, category_id: catResort, title: 'Blue Lagoon Spa', description: 'Wellness resort by the water', longitude: 120.85, latitude: 14.50, created_at: now, updated_at: now },
      { id: newListings[3], creator_id: creatorId, category_id: catHotel, title: 'Majestic Grand Hotel', description: 'Classic elegance and front desk', longitude: 121.02, latitude: 14.59, created_at: now, updated_at: now },
      { id: newListings[4], creator_id: creatorId, category_id: catCabin, title: 'Hiker\'s Hideaway', description: 'Small cabin near the trails', longitude: 121.15, latitude: 14.75, created_at: now, updated_at: now },
      { id: newListings[5], creator_id: creatorId, category_id: catApartment, title: 'Studio 54', description: 'Compact budget apartment', longitude: 121.01, latitude: 14.60, created_at: now, updated_at: now },
      { id: newListings[6], creator_id: creatorId, category_id: catHotel, title: 'Ocean Breeze Inn', description: 'Simple hotel near the pier', longitude: 120.93, latitude: 14.57, created_at: now, updated_at: now },
      { id: newListings[7], creator_id: creatorId, category_id: catResort, title: 'Mountain Peak Sanctuary', description: 'Tours and pool included', longitude: 121.20, latitude: 14.80, created_at: now, updated_at: now },
      { id: newListings[8], creator_id: creatorId, category_id: catCabin, title: 'Riverside A-Frame', description: 'Trendy triangle cabin', longitude: 121.09, latitude: 14.69, created_at: now, updated_at: now },
      { id: newListings[9], creator_id: creatorId, category_id: catApartment, title: 'The Brickhouse Loft', description: 'Industrial style living', longitude: 121.04, latitude: 14.64, created_at: now, updated_at: now },
      { id: newListings[10], creator_id: creatorId, category_id: catHotel, title: 'Golden Sands Resort Hotel', description: 'Hybrid hotel/resort experience', longitude: 120.88, latitude: 14.52, created_at: now, updated_at: now },
      { id: newListings[11], creator_id: creatorId, category_id: catCabin, title: 'Cloud Nine Cabin', description: 'High altitude living', longitude: 121.18, latitude: 14.78, created_at: now, updated_at: now },
      { id: newListings[12], creator_id: creatorId, category_id: catApartment, title: 'Minimalist Zen Suite', description: 'Quiet urban escape', longitude: 121.06, latitude: 14.66, created_at: now, updated_at: now },
      { id: newListings[13], creator_id: creatorId, category_id: catResort, title: 'Coral Reef Club', description: 'Diving and water sports heaven', longitude: 120.80, latitude: 14.45, created_at: now, updated_at: now },
      { id: newListings[14], creator_id: creatorId, category_id: catHotel, title: 'The Corner Boutique', description: 'Artistic rooms in the city', longitude: 121.03, latitude: 14.62, created_at: now, updated_at: now }
    ];

    await queryInterface.bulkInsert('listings', listingsData, {});

    // --- Dynamic Mapping for Listing Categories ---
    const mapping = [
      { lid: newListings[0], cats: [catCabin, catWifi] },
      { lid: newListings[1], cats: [catApartment, catParking, catWifi] },
      { lid: newListings[2], cats: [catResort, catBeachHotel, catPool] },
      { lid: newListings[3], cats: [catHotel, catFrontDesk, catWifi] },
      { lid: newListings[4], cats: [catCabin, catBudgetHotel] },
      { lid: newListings[5], cats: [catApartment, catBudgetHotel, catWifi] },
      { lid: newListings[6], cats: [catHotel, catBeachHotel, catParking] },
      { lid: newListings[7], cats: [catResort, catTours, catPool] },
      { lid: newListings[8], cats: [catCabin, catWifi, catParking] },
      { lid: newListings[9], cats: [catApartment, catFrontDesk] },
      { lid: newListings[10], cats: [catHotel, catResort, catBeachHotel, catPool] },
      { lid: newListings[11], cats: [catCabin, catTours] },
      { lid: newListings[12], cats: [catApartment, catWifi] },
      { lid: newListings[13], cats: [catResort, catWaterSports, catBeachHotel] },
      { lid: newListings[14], cats: [catHotel, catWifi, catFrontDesk] }
    ];

    const listingCategories = [];
    mapping.forEach(m => {
      m.cats.forEach(cid => {
        listingCategories.push({
          id: crypto.randomUUID(),
          listing_id: m.lid,
          category_id: cid,
          created_at: now,
          updated_at: now
        });
      });
    });

    await queryInterface.bulkInsert('listing_categories', listingCategories, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('listing_categories', null, {});
    await queryInterface.bulkDelete('listings', null, {});
    await queryInterface.bulkDelete('categories', null, {});
    await queryInterface.bulkDelete('modules', null, {}); 
  }
};