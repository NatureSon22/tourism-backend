"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "listing_info",
      [
        {
          id: "81111111-1111-1111-1111-111111111111",
          listing_id: "41111111-1111-1111-1111-111111111111",
          key: "slug",
          title: "antipolo-ridgeview-resort",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "81222222-2222-2222-2222-222222222222",
          listing_id: "41111111-1111-1111-1111-111111111111",
          key: "overview",
          title:
            "A luxury resort outside Metro Manila with panoramic mountain views.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "82333333-3333-3333-3333-333333333333",
          listing_id: "42222222-2222-2222-2222-222222222222",
          key: "slug",
          title: "rizal-hills-spa-wellness",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "82444444-4444-4444-4444-444444444444",
          listing_id: "42222222-2222-2222-2222-222222222222",
          key: "overview",
          title:
            "A serene wellness destination offering massages, facials, and garden therapies.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "83555555-5555-5555-5555-555555555555",
          listing_id: "43333333-3333-3333-3333-333333333333",
          key: "slug",
          title: "sierra-madre-adventure-camp",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "83666666-6666-6666-6666-666666666666",
          listing_id: "43333333-3333-3333-3333-333333333333",
          key: "overview",
          title:
            "An adventure camp for hikes, camping, and nature immersion in Sierra Madre.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "84777777-7777-7777-7777-777777777777",
          listing_id: "44444444-4444-4444-4444-444444444444",
          key: "slug",
          title: "hinulugang-taktak-cafe",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "84888888-8888-8888-8888-888888888888",
          listing_id: "44444444-4444-4444-4444-444444444444",
          key: "overview",
          title:
            "A charming cafe near Hinulugang Taktak serving local coffee and snacks.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "85999999-9999-9999-9999-999999999999",
          listing_id: "45555555-5555-5555-5555-555555555555",
          key: "slug",
          title: "pililla-heritage-tours",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "85aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          listing_id: "45555555-5555-5555-5555-555555555555",
          key: "overview",
          title:
            "Guided heritage tours around Pililla’s historical and cultural landmarks.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "86111111-1111-1111-1111-111111111111",
          listing_id: "46666666-6666-6666-6666-666666666666",
          key: "slug",
          title: "cosy-laguna-lakeside-cafe",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "86222222-2222-2222-2222-222222222222",
          listing_id: "46666666-6666-6666-6666-666666666666",
          key: "overview",
          title:
            "A laid-back lakeside cafe in Laguna serving Filipino comfort meals.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "87333333-3333-3333-3333-333333333333",
          listing_id: "47777777-7777-7777-7777-777777777777",
          key: "slug",
          title: "timberland-eco-resort",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "87444444-4444-4444-4444-444444444444",
          listing_id: "47777777-7777-7777-7777-777777777777",
          key: "overview",
          title:
            "A forest resort with sustainable cottages, hiking trails, and outdoor dining.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "88555555-5555-5555-5555-555555555555",
          listing_id: "48888888-8888-8888-8888-888888888888",
          key: "slug",
          title: "antipolo-sundown-hotel",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "88666666-6666-6666-6666-666666666666",
          listing_id: "48888888-8888-8888-8888-888888888888",
          key: "overview",
          title:
            "An Antipolo hotel with evening views, modern amenities, and easy city access.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "89777777-7777-7777-7777-777777777777",
          listing_id: "49999999-9999-9999-9999-999999999999",
          key: "slug",
          title: "mount-purro-nature-retreat",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "89888888-8888-8888-8888-888888888888",
          listing_id: "49999999-9999-9999-9999-999999999999",
          key: "overview",
          title:
            "A nature retreat offering organic food, cultural activities, and forest relaxation.",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "90999999-9999-9999-9999-999999999999",
          listing_id: "40100000-0000-0000-0000-000000000000",
          key: "slug",
          title: "manila-bay-evening-cruise-lounge",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          id: "90aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          listing_id: "40100000-0000-0000-0000-000000000000",
          key: "overview",
          title:
            "A Manila Bay cruise lounge with sunset views and premium beverage service.",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {},
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete(
      "listing_info",
      {
        id: [
          "81111111-1111-1111-1111-111111111111",
          "81222222-2222-2222-2222-222222222222",
          "82333333-3333-3333-3333-333333333333",
          "82444444-4444-4444-4444-444444444444",
          "83555555-5555-5555-5555-555555555555",
          "83666666-6666-6666-6666-666666666666",
          "84777777-7777-7777-7777-777777777777",
          "84888888-8888-8888-8888-888888888888",
          "85999999-9999-9999-9999-999999999999",
          "85aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
          "86111111-1111-1111-1111-111111111111",
          "86222222-2222-2222-2222-222222222222",
          "87333333-3333-3333-3333-333333333333",
          "87444444-4444-4444-4444-444444444444",
          "88555555-5555-5555-5555-555555555555",
          "88666666-6666-6666-6666-666666666666",
          "89777777-7777-7777-7777-777777777777",
          "89888888-8888-8888-8888-888888888888",
          "90999999-9999-9999-9999-999999999999",
          "90aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        ],
      },
      {},
    );
  },
};
