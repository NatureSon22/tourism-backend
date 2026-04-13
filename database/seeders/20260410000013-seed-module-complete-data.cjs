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

    if (!merchantAdmin1 || !merchantAdmin2 || !merchantConsumer) {
      throw new Error(
        "Required merchant users are missing. Run user seeders before this seeder.",
      );
    }

    const now = new Date();

    const d444Categories = [
      {
        id: "1774836110480",
        parent_id: null,
        name: "Events",
        type: "Category",
        assigned_module: "d4444444-4444-4444-4444-444444444444",
        unique_attr_key: null,
        description:
          "Event venues, ticketed gatherings, and curated festival experiences.",
        created_at: now,
        updated_at: now,
      },
      {
        id: "1774836110481",
        parent_id: "1774836110480",
        name: "Festivals",
        type: "Sub-Category",
        assigned_module: "d4444444-4444-4444-4444-444444444444",
        unique_attr_key: null,
        description:
          "Seasonal celebrations, parades, and cultural festival activities.",
        created_at: now,
        updated_at: now,
      },
    ];

    await queryInterface.bulkInsert("categories", d444Categories, {});

    const moduleConfigs = [
      {
        module_id: "d2222222-2222-2222-2222-222222222222",
        moduleKey: "acc",
        category_ids: ["1774836110470", "1774836110471"],
        merchant_ids: [merchantAdmin1, merchantAdmin2, merchantConsumer],
        titles: [
          "Antipolo Hills Retreat",
          "Laguna Lakeside Villas",
          "Rizal Forest Cabins",
          "Serene Garden Suites",
          "Sunset View Lodge",
          "Verdant Ridge Hotel",
          "Waterfall Springs Resort",
          "Hillside Heritage Inn",
          "Valley Breeze Residences",
          "Mistwood Hideaway",
        ],
        emailDomain: "stay",
        priceOptions: [5200.0, 6200.0, 7500.0, 8800.0, 4300.0],
        highlights: [
          "Resort-style accommodations with mountain views and private pools.",
          "Lakefront rooms with breakfast and easy access to local trails.",
          "Rustic cabins surrounded by forest and nature paths.",
          "Boutique suites steps away from themed gardens and outdoor lounges.",
          "Sunset-facing villas with sauna and spa services.",
          "Modern hotel rooms with complimentary shuttle service.",
          "Family-friendly resort with eco-activities and lake access.",
          "Cozy inn in a heritage village with local cuisine nearby.",
          "Contemporary stay offering panoramic valley views and dining.",
          "Secluded hideaway with wellness packages and scenic hikes.",
        ],
        latBase: 14.6,
        lngBase: 121.17,
      },
      {
        module_id: "d3333333-3333-3333-3333-333333333333",
        moduleKey: "act",
        category_ids: ["1774836110474", "1774836110477", "1774836110476"],
        merchant_ids: [merchantAdmin1, merchantAdmin2, merchantConsumer],
        titles: [
          "Manila City Heritage Tour",
          "Sunrise Mountain Trek",
          "Cultural Village Excursion",
          "River Rapids Adventure",
          "Island Sunset Sailing",
          "Food & Market Discovery Tour",
          "Historic Church Trail",
          "Eco Photography Hike",
          "Night Lantern Walk",
          "Craftsman Village Workshop",
        ],
        emailDomain: "tour",
        priceOptions: [1200.0, 1700.0, 2200.0, 950.0, 1800.0],
        highlights: [
          "Guided tours of Manila’s historic neighborhoods and landmarks.",
          "Moderate mountain hikes timed for sunrise views.",
          "Immersive cultural experiences with local artisans.",
          "Whitewater river activities with certified guides.",
          "Relaxed sailing trips with beachside snacks.",
          "Street food and market tour highlighting local flavors.",
          "Architectural tours of centuries-old churches.",
          "Nature photography outings in protected forest preserves.",
          "Evening lantern walks through scenic open spaces.",
          "Hands-on workshops at artisan communities.",
        ],
        latBase: 14.54,
        lngBase: 121.06,
      },
      {
        module_id: "d4444444-4444-4444-4444-444444444444",
        moduleKey: "evt",
        category_ids: ["1774836110480", "1774836110481"],
        merchant_ids: [merchantAdmin1, merchantAdmin2, merchantConsumer],
        titles: [
          "Spring Lantern Festival",
          "Metro Music Carnival",
          "Artisan Night Market",
          "Harvest Street Fair",
          "Dance & Drum Festival",
          "Food Truck Fiesta",
          "Seasonal Craft Expo",
          "Open-Air Film Night",
          "Garden Light Experience",
          "Heritage Parade Weekend",
        ],
        emailDomain: "event",
        priceOptions: [500.0, 850.0, 1200.0, 300.0, 950.0],
        highlights: [
          "Family-friendly festival with live performances and food stalls.",
          "Music event featuring local bands and DJs.",
          "Night market with handcrafted wares and street eats.",
          "Outdoor fair celebrating harvest season and local produce.",
          "Cultural dance festival with traditional performances.",
          "Food truck event offering diverse cuisines under the stars.",
          "Craft marketplace featuring seasonal makers and artisans.",
          "Film screening event in a botanical garden setting.",
          "Illuminated garden walk with art installations.",
          "Street parade showcasing local culture and costumes.",
        ],
        latBase: 14.58,
        lngBase: 121.03,
      },
    ];

    const listings = [];
    const addresses = [];
    const contacts = [];
    const listingCategories = [];
    const listingInfos = [];
    const contentBlocks = [];
    const blockMedia = [];
    const mediaItems = [];

    const makeId = (prefix, moduleKey, index) =>
      `${prefix}-${moduleKey}-${String(index + 1).padStart(2, "0")}`;

    for (const moduleConfig of moduleConfigs) {
      const {
        module_id,
        moduleKey,
        category_ids,
        merchant_ids,
        titles,
        emailDomain,
        priceOptions,
        highlights,
        latBase,
        lngBase,
      } = moduleConfig;

      for (let index = 0; index < titles.length; index += 1) {
        const listingId = makeId("listing", moduleKey, index);
        const merchantId = merchant_ids[index % merchant_ids.length];
        const categoryId = category_ids[index % category_ids.length];
        const title = titles[index];
        const thumbnailMediaId = makeId("media-thumb", moduleKey, index);
        const galleryMediaId = makeId("media-gallery", moduleKey, index);
        const listingInfoId = makeId("listing-info", moduleKey, index);
        const contentBlockId = makeId("content-block", moduleKey, index);
        const blockMediaId = makeId("block-media", moduleKey, index);
        const contactId = makeId("contact", moduleKey, index);
        const addressId = makeId("address", moduleKey, index);
        const listingCategoryId = makeId("listing-category", moduleKey, index);

        const price = priceOptions[index % priceOptions.length];
        const email = `${emailDomain}+${index + 1}@example.com`;
        const description = highlights[index];
        const formattedAddress = `${index + 1} ${title.split(" ").slice(0, 2).join(" ")} Street, Rizal, Philippines`;
        const lat = Number((latBase + index * 0.004).toFixed(6));
        const lng = Number((lngBase + index * 0.004).toFixed(6));
        const contactNumber = `+63915${String(100000 + index).slice(-7)}`;

        listings.push({
          id: listingId,
          title,
          thumbnail: thumbnailMediaId,
          base_price: price.toFixed(2),
          merchant_id: merchantId,
          module_id,
          main_category_id: categoryId,
          status: "Active",
          highlights: description,
          email,
          created_at: now,
          updated_at: now,
        });

        mediaItems.push(
          {
            id: thumbnailMediaId,
            src: `https://example.com/media/${listingId}/thumb.jpg`,
            alt: `${title} thumbnail`,
            type: "image",
            created_at: now,
            updated_at: now,
          },
          {
            id: galleryMediaId,
            src: `https://example.com/media/${listingId}/gallery.jpg`,
            alt: `${title} gallery photo`,
            type: "image",
            created_at: now,
            updated_at: now,
          },
        );

        addresses.push({
          id: addressId,
          listing_id: listingId,
          lat,
          lng,
          formatted: formattedAddress,
          region: "Calabarzon",
          region_code: "CALAB",
          province: "Rizal",
          province_code: "RIZ",
          city: "Antipolo",
          city_code: "ANT",
          barangay: "San Roque",
          street: `${title.split(" ")[0]} Avenue`,
          postal_code: "1870",
          is_primary: true,
          created_at: now,
          updated_at: now,
        });

        contacts.push({
          id: contactId,
          listing_id: listingId,
          type: "booking",
          label: "Reservations",
          number: contactNumber,
          created_at: now,
          updated_at: now,
        });

        listingCategories.push({
          id: listingCategoryId,
          listing_id: listingId,
          category_id: categoryId,
          created_at: now,
          updated_at: now,
        });

        listingInfos.push({
          id: listingInfoId,
          listing_id: listingId,
          key: "overview",
          title: `About ${title}`,
          created_at: now,
          updated_at: now,
        });

        contentBlocks.push({
          id: contentBlockId,
          listing_info_id: listingInfoId,
          type: "text",
          body_text: `${title} is part of the ${module_id === "d2222222-2222-2222-2222-222222222222" ? "Accommodation" : module_id === "d3333333-3333-3333-3333-333333333333" ? "General Activities" : "Events & Festivals"} module. ${description}`,
          body_html: `<p>${title} is part of the ${module_id === "d2222222-2222-2222-2222-222222222222" ? "Accommodation" : module_id === "d3333333-3333-3333-3333-333333333333" ? "General Activities" : "Events & Festivals"} module.</p><p>${description}</p>`,
          order: 1,
          created_at: now,
          updated_at: now,
        });

        blockMedia.push({
          id: blockMediaId,
          content_block_id: contentBlockId,
          media_id: galleryMediaId,
          created_at: now,
          updated_at: now,
        });
      }
    }

    await queryInterface.bulkInsert("media", mediaItems, {});
    await queryInterface.bulkInsert("listings", listings, {});
    await queryInterface.bulkInsert("addresses", addresses, {});
    await queryInterface.bulkInsert("contacts", contacts, {});
    await queryInterface.bulkInsert(
      "listing_categories",
      listingCategories,
      {},
    );
    await queryInterface.bulkInsert("listing_info", listingInfos, {});
    await queryInterface.bulkInsert("content_blocks", contentBlocks, {});
    await queryInterface.bulkInsert("block_media", blockMedia, {});
  },

  async down(queryInterface, Sequelize) {
    const moduleKeys = ["acc", "act", "evt"];
    const makeId = (prefix, moduleKey, index) =>
      `${prefix}-${moduleKey}-${String(index + 1).padStart(2, "0")}`;

    const listingIds = [];
    const mediaIds = [];
    const addressIds = [];
    const contactIds = [];
    const listingCategoryIds = [];
    const listingInfoIds = [];
    const contentBlockIds = [];
    const blockMediaIds = [];

    for (const moduleKey of moduleKeys) {
      for (let index = 0; index < 10; index += 1) {
        listingIds.push(makeId("listing", moduleKey, index));
        mediaIds.push(makeId("media-thumb", moduleKey, index));
        mediaIds.push(makeId("media-gallery", moduleKey, index));
        addressIds.push(makeId("address", moduleKey, index));
        contactIds.push(makeId("contact", moduleKey, index));
        listingCategoryIds.push(makeId("listing-category", moduleKey, index));
        listingInfoIds.push(makeId("listing-info", moduleKey, index));
        contentBlockIds.push(makeId("content-block", moduleKey, index));
        blockMediaIds.push(makeId("block-media", moduleKey, index));
      }
    }

    await queryInterface.bulkDelete("block_media", {
      id: blockMediaIds,
    });
    await queryInterface.bulkDelete("content_blocks", {
      id: contentBlockIds,
    });
    await queryInterface.bulkDelete("listing_info", {
      id: listingInfoIds,
    });
    await queryInterface.bulkDelete("listing_categories", {
      id: listingCategoryIds,
    });
    await queryInterface.bulkDelete("contacts", {
      id: contactIds,
    });
    await queryInterface.bulkDelete("addresses", {
      id: addressIds,
    });
    await queryInterface.bulkDelete("listings", {
      id: listingIds,
    });
    await queryInterface.bulkDelete("media", {
      id: mediaIds,
    });

    await queryInterface.bulkDelete(
      "categories",
      {
        id: ["1774836110480", "1774836110481"],
      },
      {},
    );
  },
};
