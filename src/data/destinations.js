// Sample destination catalogue. Used by `npm run seed` and to seed an empty
// database on first start. Photos come from Wikimedia Commons; see
// docs/IMAGE_CREDITS.md for authors and licences.
const destinations = [
  {
    name: "Paris",
    featured: true,
    description: "The city of love, known for its rich history, art, and iconic landmarks like the Eiffel Tower.",
    location: {
      country: "France",
      city: "Paris",
      coordinates: {
        type: "Point",
        coordinates: [
          2.3522,
          48.8566
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg/1280px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Arc_de_Triomphe_HDR_2007.jpg/1280px-Arc_de_Triomphe_HDR_2007.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Palais_Garnier_-_Paris_IX_%28FR75%29_-_2022-01-22_-_1.jpg/1280px-Palais_Garnier_-_Paris_IX_%28FR75%29_-_2022-01-22_-_1.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Louvre_Courtyard%2C_Looking_West.jpg/1280px-Louvre_Courtyard%2C_Looking_West.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg/1280px-La_Tour_Eiffel_vue_de_la_Tour_Saint-Jacques%2C_Paris_ao%C3%BBt_2014_%282%29.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "high",
    amount: 2000,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "museum visits",
      "shopping",
      "fine dining"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Bali",
    featured: true,
    description: "A tropical paradise known for its beautiful beaches, temples, and vibrant nightlife.",
    location: {
      country: "Indonesia",
      city: "Denpasar",
      coordinates: {
        type: "Point",
        coordinates: [
          115.092,
          -8.3405
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/3/36/Bali_panorama.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Bali%27s_Gunung_Agung_seen_at_sunset_from_Gunung_Rinjani.jpg/1280px-Bali%27s_Gunung_Agung_seen_at_sunset_from_Gunung_Rinjani.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Wonderfull_Nusa_Penida.jpg/1280px-Wonderfull_Nusa_Penida.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/3/36/Bali_panorama.jpg",
    category: [
      "beach",
      "cultural"
    ],
    preferredActivities: [
      "beach_relaxation",
      "cultural_tours",
      "adventure_sports"
    ],
    budget: "moderate",
    amount: 1500,
    bestSeasons: [
      "summer",
      "fall"
    ],
    activities: [
      "surfing",
      "temple visits",
      "yoga retreats"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Rio de Janeiro",
    description: "A vibrant city known for its beaches, carnival festival, and Christ the Redeemer statue.",
    location: {
      country: "Brazil",
      city: "Rio de Janeiro",
      coordinates: {
        type: "Point",
        coordinates: [
          -43.1729,
          -22.9068
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Cidade_Maravilhosa.jpg/1280px-Cidade_Maravilhosa.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Maracan%C3%A3_2014_g.jpg/1280px-Maracan%C3%A3_2014_g.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Barra_Panorama.jpg/1280px-Barra_Panorama.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Panorama_carioca_%28cropped%29.jpg/1280px-Panorama_carioca_%28cropped%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Cidade_Maravilhosa.jpg/1280px-Cidade_Maravilhosa.jpg",
    category: [
      "beach",
      "cultural"
    ],
    preferredActivities: [
      "beach_relaxation",
      "cultural_tours",
      "hiking"
    ],
    budget: "moderate",
    amount: 1800,
    bestSeasons: [
      "summer",
      "spring"
    ],
    activities: [
      "beach volleyball",
      "samba dancing",
      "sugarloaf mountain hike"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Cairo",
    description: "The capital of Egypt, home to the ancient pyramids and the bustling Nile River.",
    location: {
      country: "Egypt",
      city: "Cairo",
      coordinates: {
        type: "Point",
        coordinates: [
          31.2357,
          30.0444
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Cairo_From_Tower_%28cropped%29.jpg/1280px-Cairo_From_Tower_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Kairo_Midan_Talaat_Harb_BW_2.jpg/1280px-Kairo_Midan_Talaat_Harb_BW_2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Baron_Palace.jpg/1280px-Baron_Palace.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Flickr_-_HuTect_ShOts_-_Citadel_of_Salah_El.Din_and_Masjid_Muhammad_Ali_%D9%82%D9%84%D8%B9%D8%A9_%D8%B5%D9%84%D8%A7%D8%AD_%D8%A7%D9%84%D8%AF%D9%8A%D9%86_%D8%A7%D9%84%D8%A3%D9%8A%D9%88%D8%A8%D9%8A_%D9%88%D9%85%D8%B3%D8%AC%D8%AF_%D9%85%D8%AD%D9%85%D8%AF_%D8%B9%D9%84%D9%8A_-_Cairo_-_Egypt_-_17_04_2010_%284%29.jpg/1280px-thumbnail.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Cairo_From_Tower_%28cropped%29.jpg/1280px-Cairo_From_Tower_%28cropped%29.jpg",
    category: [
      "historical",
      "cultural"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1500,
    bestSeasons: [
      "fall",
      "winter"
    ],
    activities: [
      "pyramid visits",
      "camel rides",
      "Nile River cruises"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Venice",
    description: "A romantic city of canals, known for St. Mark's Basilica and gondola rides.",
    location: {
      country: "Italy",
      city: "Venice",
      coordinates: {
        type: "Point",
        coordinates: [
          12.3155,
          45.4408
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Venezia_aerial_view.jpg/1280px-Venezia_aerial_view.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Rialto_2025_4.jpg/1280px-Rialto_2025_4.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Venezia_Basilica_di_San_Marco_Fassade_2.jpg/1280px-Venezia_Basilica_di_San_Marco_Fassade_2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Doge%27s_Palace_%28Venice%29_at_night_2023-msu-2023-0I9A6405-.jpg/1280px-Doge%27s_Palace_%28Venice%29_at_night_2023-msu-2023-0I9A6405-.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Venezia_aerial_view.jpg/1280px-Venezia_aerial_view.jpg",
    category: [
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "boating",
      "food_tasting"
    ],
    budget: "high",
    amount: 2200,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "canal tours",
      "historic walks",
      "Italian cuisine tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Sydney",
    description: "A vibrant city known for the Sydney Opera House and Harbour Bridge.",
    location: {
      country: "Australia",
      city: "Sydney",
      coordinates: {
        type: "Point",
        coordinates: [
          151.2093,
          -33.8688
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg/1280px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Sydney_%28AU%29%2C_Queen_Victoria_Building_--_2019_--_3580_%28cropped%29_-_2.jpg/1280px-Sydney_%28AU%29%2C_Queen_Victoria_Building_--_2019_--_3580_%28cropped%29_-_2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/University_of_Sydney%27s_Main_Quadrangle.jpg/1280px-University_of_Sydney%27s_Main_Quadrangle.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Bondi_1.jpg/1280px-Bondi_1.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Archibald_Fountain_%28cropped%29.jpg/1280px-Archibald_Fountain_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Sydney_CBD%2C_northeast_view_20230224_1.jpg/1280px-Sydney_CBD%2C_northeast_view_20230224_1.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg/1280px-Sydney_Opera_House_and_Harbour_Bridge_Dusk_%282%29_2019-06-21.jpg",
    category: [
      "city",
      "beach"
    ],
    preferredActivities: [
      "sightseeing",
      "beach_relaxation",
      "hiking"
    ],
    budget: "high",
    amount: 2500,
    bestSeasons: [
      "spring",
      "summer"
    ],
    activities: [
      "harbor cruises",
      "surfing",
      "bridge climbing"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Santorini",
    featured: true,
    description: "A picturesque Greek island with whitewashed buildings and stunning sunsets.",
    location: {
      country: "Greece",
      city: "Santorini",
      coordinates: {
        type: "Point",
        coordinates: [
          25.4615,
          36.3932
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Oia_sunset_-_panoramio_%282%29.jpg/1280px-Oia_sunset_-_panoramio_%282%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Oia_dal_battello_al_tramonto_-_Santorini_-_Grecia_-_agosto_2018.jpg/1280px-Oia_dal_battello_al_tramonto_-_Santorini_-_Grecia_-_agosto_2018.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Oia_Santorini_2023.jpg/1280px-Oia_Santorini_2023.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/Church%2C_Oia%2C_Santorini_%281360186561%29.jpg/1280px-Church%2C_Oia%2C_Santorini_%281360186561%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Panorama_Oia-2.JPG/1280px-Panorama_Oia-2.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Oia_Sunset.jpg/1280px-Oia_Sunset.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Oia_sunset_-_panoramio_%282%29.jpg/1280px-Oia_sunset_-_panoramio_%282%29.jpg",
    category: [
      "beach",
      "cultural"
    ],
    preferredActivities: [
      "sightseeing",
      "beach_relaxation",
      "boating"
    ],
    budget: "high",
    amount: 2100,
    bestSeasons: [
      "spring",
      "summer"
    ],
    activities: [
      "sunset watching",
      "wine tasting",
      "boat tours"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Dubai",
    description: "A futuristic city known for luxury shopping and the Burj Khalifa.",
    location: {
      country: "UAE",
      city: "Dubai",
      coordinates: {
        type: "Point",
        coordinates: [
          55.296249,
          25.276987
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg/1280px-Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/The_view_of_Dubai_Creek.jpg/1280px-The_view_of_Dubai_Creek.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Dubai_Marina_Skyline.jpg/1280px-Dubai_Marina_Skyline.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Artificial_Archipelagos%2C_Dubai%2C_United_Arab_Emirates_ISS022-E-024940_lrg.jpg/1280px-Artificial_Archipelagos%2C_Dubai%2C_United_Arab_Emirates_ISS022-E-024940_lrg.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/7/76/Dubai_Highrise.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg/1280px-Dubai_Skyline_mit_Burj_Khalifa_%28cropped%29.jpg",
    category: [
      "city",
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "adventure_sports",
      "food_tasting"
    ],
    budget: "high",
    amount: 3000,
    bestSeasons: [
      "winter",
      "spring"
    ],
    activities: [
      "desert safaris",
      "luxury shopping",
      "skydiving"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Cape Town",
    description: "A coastal city with Table Mountain and stunning beaches.",
    location: {
      country: "South Africa",
      city: "Cape Town",
      coordinates: {
        type: "Point",
        coordinates: [
          18.4241,
          -33.9249
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Cape_Town_City_DSC_3621_%28cropped%29.jpg/1280px-Cape_Town_City_DSC_3621_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Camps_bay_%2853460319478%29_%28cropped%29.jpg/1280px-Camps_bay_%2853460319478%29_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Signal_Hill_and_Ferris_wheel_from_Victoria_Wharf_balcony%2C_Cape_Town.jpg/1280px-Signal_Hill_and_Ferris_wheel_from_Victoria_Wharf_balcony%2C_Cape_Town.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Kirstenbosch_National_Botanical_Garden_2024_7th_batch_09_%28cropped%29.jpg/1280px-Kirstenbosch_National_Botanical_Garden_2024_7th_batch_09_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Kapsk%C3%A9_m%C4%9Bsto%2C_fotbalov%C3%BD_stadion_-_Jihoafrick%C3%A1_republika_-_panoramio_%28cropped%29.jpg/1280px-Kapsk%C3%A9_m%C4%9Bsto%2C_fotbalov%C3%BD_stadion_-_Jihoafrick%C3%A1_republika_-_panoramio_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/CT_City_Hall_with_Palms.jpg/1280px-CT_City_Hall_with_Palms.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Cape_Town_City_DSC_3621_%28cropped%29.jpg/1280px-Cape_Town_City_DSC_3621_%28cropped%29.jpg",
    category: [
      "beach",
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "hiking",
      "beach_relaxation"
    ],
    budget: "moderate",
    amount: 1800,
    bestSeasons: [
      "spring",
      "summer"
    ],
    activities: [
      "cable car rides",
      "wine tasting",
      "penguin watching"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Bangkok",
    description: "A bustling city known for its temples, street food, and vibrant nightlife.",
    location: {
      country: "Thailand",
      city: "Bangkok",
      coordinates: {
        type: "Point",
        coordinates: [
          100.5018,
          13.7563
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/4Y1A1159_Bangkok_%2833536795515%29.jpg/1280px-4Y1A1159_Bangkok_%2833536795515%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Phra_Thinang_Chakri_Maha_Prasat_%28II%29_BKK.jpg/1280px-Phra_Thinang_Chakri_Maha_Prasat_%28II%29_BKK.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/View_of_Bangkok_by_John_Heaviside_Clark_1828_Colored.jpg/1280px-View_of_Bangkok_by_John_Heaviside_Clark_1828_Colored.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Bangkok_Panorama_from_Wat_Arun_by_John_Thomson_1865.jpg/1280px-Bangkok_Panorama_from_Wat_Arun_by_John_Thomson_1865.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/4Y1A1159_Bangkok_%2833536795515%29.jpg/1280px-4Y1A1159_Bangkok_%2833536795515%29.jpg",
    category: [
      "city",
      "cultural"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1200,
    bestSeasons: [
      "winter",
      "spring"
    ],
    activities: [
      "street food tasting",
      "temple visits",
      "river cruises"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Machu Picchu",
    featured: true,
    description: "An ancient Incan city set high in the Andes Mountains.",
    location: {
      country: "Peru",
      city: "Machu Picchu",
      coordinates: {
        type: "Point",
        coordinates: [
          -72.545,
          -13.1631
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/1280px-Machu_Picchu%2C_2023_%28012%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG/1280px-Machu_Picchu%2C_Per%C3%BA%2C_2015-07-30%2C_DD_47.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Andenes_at_Machu_Picchu_%28cropped%29.jpg/1280px-Andenes_at_Machu_Picchu_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Machu_Picchu_and_the_Urubamba_Canyon.jpg/1280px-Machu_Picchu_and_the_Urubamba_Canyon.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/An_Architectural_Triumph_Machu_Picchu.jpg/1280px-An_Architectural_Triumph_Machu_Picchu.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/LA_EXPOSICI%C3%93N_%E2%80%9CMACHU_PICCHU_100_A%C3%91OS_DESPU%C3%89S-_EL_REENCUENTRO%E2%80%9D_EXHIBE_AR%C3%8DBALOS_Y_CUENCOS_DEVUELTOS_AL_PER%C3%9A_POR_LA_UNIVERSIDAD_DE_YALE_%285592558910%29.jpg/1280px-LA_EXPOSICI%C3%93N_%E2%80%9CMACHU_PICCHU_100_A%C3%91OS_DESPU%C3%89S-_EL_REENCUENTRO%E2%80%9D_EXHIBE_AR%C3%8DBALOS_Y_CUENCOS_DEVUELTOS_AL_PER%C3%9A_POR_LA_UNIVERSIDAD_DE_YALE_%285592558910%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/1280px-Machu_Picchu%2C_2023_%28012%29.jpg",
    category: [
      "historical",
      "adventure",
      "cultural"
    ],
    preferredActivities: [
      "hiking",
      "sightseeing",
      "cultural_tours"
    ],
    budget: "moderate",
    amount: 2000,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "Inca Trail hike",
      "guided tours",
      "photography"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Prague",
    description: "A fairy-tale city with historic castles and charming streets.",
    location: {
      country: "Czech Republic",
      city: "Prague",
      coordinates: {
        type: "Point",
        coordinates: [
          14.4378,
          50.0755
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Prague_%286365119737%29.jpg/1280px-Prague_%286365119737%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/N%C3%A1rodn%C3%AD_divadlo_z_ostrova_1.jpg/1280px-N%C3%A1rodn%C3%AD_divadlo_z_ostrova_1.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Museo_Nacional%2C_Praga%2C_Rep%C3%BAblica_Checa%2C_2022-07-02%2C_DD_265-267_HDR.jpg/1280px-Museo_Nacional%2C_Praga%2C_Rep%C3%BAblica_Checa%2C_2022-07-02%2C_DD_265-267_HDR.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/PragueCzechRepublicMalaStranaMostecka.jpg/1280px-PragueCzechRepublicMalaStranaMostecka.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Mrakodrapy_v_Praze_2018.jpg/1280px-Mrakodrapy_v_Praze_2018.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Prague_%286365119737%29.jpg/1280px-Prague_%286365119737%29.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1600,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "castle visits",
      "river cruises",
      "local cuisine tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Reykjavik",
    description: "The northernmost capital, known for its geothermal pools and northern lights.",
    location: {
      country: "Iceland",
      city: "Reykjavik",
      coordinates: {
        type: "Point",
        coordinates: [
          -21.8954,
          64.1355
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/1280px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/H%C3%B6f%C3%B0i_House%2C_Reykjavik.jpg/1280px-H%C3%B6f%C3%B0i_House%2C_Reykjavik.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Iglesia_Libre_Reikiavik%2C_Reikiavik%2C_Distrito_de_la_Capital%2C_Islandia%2C_2014-08-13%2C_DD_088.JPG/1280px-Iglesia_Libre_Reikiavik%2C_Reikiavik%2C_Distrito_de_la_Capital%2C_Islandia%2C_2014-08-13%2C_DD_088.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Al%C3%BEingish%C3%BAsi%C3%B0.jpg/1280px-Al%C3%BEingish%C3%BAsi%C3%B0.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/D%C3%B3mkirkjan_%C3%AD_Reykjav%C3%ADk_2023.jpg/1280px-D%C3%B3mkirkjan_%C3%AD_Reykjav%C3%ADk_2023.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/1280px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg",
    category: [
      "city",
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "wildlife_safari",
      "hiking"
    ],
    budget: "high",
    amount: 2500,
    bestSeasons: [
      "summer",
      "winter"
    ],
    activities: [
      "geothermal spa visits",
      "Northern Lights tours",
      "hiking"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Istanbul",
    description: "A city straddling Europe and Asia, known for its rich history and architecture.",
    location: {
      country: "Turkey",
      city: "Istanbul",
      coordinates: {
        type: "Point",
        coordinates: [
          28.9784,
          41.0082
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Historical_peninsula_and_modern_skyline_of_Istanbul.jpg/1280px-Historical_peninsula_and_modern_skyline_of_Istanbul.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Nostalgic_tram_on_Istiklal_Avenue_in_Istanbul.jpg/1280px-Nostalgic_tram_on_Istiklal_Avenue_in_Istanbul.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/View_of_Levent_financial_district_from_Istanbul_Sapphire.jpg/1280px-View_of_Levent_financial_district_from_Istanbul_Sapphire.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Istanbul%2C_Turkey_Bosporus.jpg/1280px-Istanbul%2C_Turkey_Bosporus.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Historical_peninsula_and_modern_skyline_of_Istanbul.jpg/1280px-Historical_peninsula_and_modern_skyline_of_Istanbul.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1700,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "mosque visits",
      "bazaar shopping",
      "boat tours"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Lisbon",
    description: "A coastal city with colorful buildings and historic trams.",
    location: {
      country: "Portugal",
      city: "Lisbon",
      coordinates: {
        type: "Point",
        coordinates: [
          -9.1393,
          38.7223
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Lisbon_%2836831596786%29_%28cropped%29.jpg/1280px-Lisbon_%2836831596786%29_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Arco_Triunfal_da_Rua_Augusta_from_Pra%C3%A7a_do_Com%C3%A9rcio_41.jpg/1280px-Arco_Triunfal_da_Rua_Augusta_from_Pra%C3%A7a_do_Com%C3%A9rcio_41.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Pra%C3%A7a_Lu%C3%ADs_de_Cam%C3%B5es_DSC_0191_%2852637381613%29.jpg/1280px-Pra%C3%A7a_Lu%C3%ADs_de_Cam%C3%B5es_DSC_0191_%2852637381613%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Campo_Pequeno_Lisboa.JPG/1280px-Campo_Pequeno_Lisboa.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Parque_das_Na%C3%A7%C3%B5es_31_%28cropped2%29.jpg/1280px-Parque_das_Na%C3%A7%C3%B5es_31_%28cropped2%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Lisbon_%2836831596786%29_%28cropped%29.jpg/1280px-Lisbon_%2836831596786%29_%28cropped%29.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1600,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "tram rides",
      "fado music experiences",
      "local cuisine tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Havana",
    description: "A colorful city with vintage cars and rich Cuban culture.",
    location: {
      country: "Cuba",
      city: "Havana",
      coordinates: {
        type: "Point",
        coordinates: [
          -82.3666,
          23.1136
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/DJI_0197_crp_wiki.jpg/1280px-DJI_0197_crp_wiki.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/El_Capitolio_Havana_Cuba.jpg/1280px-El_Capitolio_Havana_Cuba.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Castillo_de_la_Real_Fuerza_%28Jan_2014%29.jpg/1280px-Castillo_de_la_Real_Fuerza_%28Jan_2014%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/L%C3%ADnea%2C_La_Habana%2C_Cuba.jpg/1280px-L%C3%ADnea%2C_La_Habana%2C_Cuba.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Havana_%28Cuba%2C_February_2023%29_-_98.jpg/1280px-Havana_%28Cuba%2C_February_2023%29_-_98.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Comit%C3%A9_Central_del_Partido_Comunista_-_Palacio_de_la_Revolucion_%2818086011665%29.jpg/1280px-Comit%C3%A9_Central_del_Partido_Comunista_-_Palacio_de_la_Revolucion_%2818086011665%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/DJI_0197_crp_wiki.jpg/1280px-DJI_0197_crp_wiki.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1400,
    bestSeasons: [
      "winter",
      "spring"
    ],
    activities: [
      "classic car tours",
      "cigar tasting",
      "local music experiences"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Buenos Aires",
    description: "The Paris of South America, known for tango and vibrant nightlife.",
    location: {
      country: "Argentina",
      city: "Buenos Aires",
      coordinates: {
        type: "Point",
        coordinates: [
          -58.3816,
          -34.6037
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg/1280px-Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Catedral_Metropolitana_-_Buenos_Aires2.jpg/1280px-Catedral_Metropolitana_-_Buenos_Aires2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/ID_243_Casa_Rosada_5183.jpg/1280px-ID_243_Casa_Rosada_5183.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Fachada_del_Teatro_Col%C3%B3n_en_Buenos_Aires%2C_Argentina.jpg/1280px-Fachada_del_Teatro_Col%C3%B3n_en_Buenos_Aires%2C_Argentina.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg/1280px-Puerto_Madero%2C_Buenos_Aires_%2840689219792%29_%28cropped%29.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1600,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "tango shows",
      "steak tasting",
      "city tours"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Marrakech",
    description: "A vibrant city with bustling souks and stunning palaces.",
    location: {
      country: "Morocco",
      city: "Marrakech",
      coordinates: {
        type: "Point",
        coordinates: [
          -7.9811,
          31.6295
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg/1280px-%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Ben_Youssef_Madrasa_DSCF6013.jpg/1280px-Ben_Youssef_Madrasa_DSCF6013.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Marrakech%2C_Morocco_%285421595453%29_%285%29.jpg/1280px-Marrakech%2C_Morocco_%285421595453%29_%285%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Le_jardin_des_majorelle_l3.JPG/1280px-Le_jardin_des_majorelle_l3.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/%22Die_Atmosph%C3%A4re_im_Bahia_Palast_ist_einzigartig%22._11.jpg/1280px-%22Die_Atmosph%C3%A4re_im_Bahia_Palast_ist_einzigartig%22._11.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/9/9c/Pavillon_Menarag%C3%A4rten.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg/1280px-%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1500,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "souks exploration",
      "traditional meals",
      "cultural performances"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Seoul",
    description: "A modern city with ancient palaces and cutting-edge technology.",
    location: {
      country: "South Korea",
      city: "Seoul",
      coordinates: {
        type: "Point",
        coordinates: [
          126.978,
          37.5665
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Seoul_%28175734251%29_%28cropped%29.jpg/1280px-Seoul_%28175734251%29_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/%EC%A4%91%ED%99%94%EC%A0%84%EC%9D%98_%EB%82%AE.jpg/1280px-%EC%A4%91%ED%99%94%EC%A0%84%EC%9D%98_%EB%82%AE.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Republic_of_Korea_capitol.jpg/1280px-Republic_of_Korea_capitol.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Lotte_World_day_view_2.jpg/1280px-Lotte_World_day_view_2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Gwanghwamun_20240413.jpg/1280px-Gwanghwamun_20240413.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Seoul_at_night_%28cropped%29.jpg/1280px-Seoul_at_night_%28cropped%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Seoul_%28175734251%29_%28cropped%29.jpg/1280px-Seoul_%28175734251%29_%28cropped%29.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1700,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "palace visits",
      "street food tasting",
      "K-pop experiences"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "New York",
    description: "The city that never sleeps, known for its skyscrapers and cultural diversity.",
    location: {
      country: "USA",
      city: "New York",
      coordinates: {
        type: "Point",
        coordinates: [
          -74.006,
          40.7128
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/1280px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/UnisphereNYC.jpg/1280px-UnisphereNYC.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg/1280px-Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/1280px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg",
    category: [
      "city",
      "cultural"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "high",
    amount: 2500,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "Broadway shows",
      "museum visits",
      "skyline views"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Kyoto",
    featured: true,
    description: "A historic city with traditional temples and serene gardens.",
    location: {
      country: "Japan",
      city: "Kyoto",
      coordinates: {
        type: "Point",
        coordinates: [
          135.7681,
          35.0116
        ]
      }
    },
    isIndian: false,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg/1280px-Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Kyoto_Kyoto_Station_3.jpg/1280px-Kyoto_Kyoto_Station_3.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Kinkakuji_%28Golden_Pavilion%29%2C_Kyoto%2C_Japan_-_34036736784.jpg/1280px-Kinkakuji_%28Golden_Pavilion%29%2C_Kyoto%2C_Japan_-_34036736784.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Kyoto_Imperial_Palace%2C_South_view_20130811.jpg/1280px-Kyoto_Imperial_Palace%2C_South_view_20130811.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Ginkaku_%2818645944468%29.jpg/1280px-Ginkaku_%2818645944468%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Kyoto_To-ji_Mauer_%26_Pagode_1.jpg/1280px-Kyoto_To-ji_Mauer_%26_Pagode_1.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg/1280px-Kiyomizu-dera%2C_Kyoto%2C_November_2016_-02.jpg",
    category: [
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 1800,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "temple visits",
      "cherry blossom viewing",
      "traditional tea tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Jaipur",
    featured: true,
    description: "The Pink City, known for its palaces and vibrant culture.",
    location: {
      country: "India",
      city: "Jaipur",
      coordinates: {
        type: "Point",
        coordinates: [
          75.7873,
          26.9124
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/UNESCO_WORLD_HERITAGE_CENTRE-JAIPUR_CITY-RAJASTHAN-01-.jpg/1280px-UNESCO_WORLD_HERITAGE_CENTRE-JAIPUR_CITY-RAJASTHAN-01-.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Amber_palace%2C_Jaipur.jpg/1280px-Amber_palace%2C_Jaipur.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Birla_Mandir_Jaipur_%282022-07%29.jpg/1280px-Birla_Mandir_Jaipur_%282022-07%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Albert_Hall_%28_Jaipur_%29.jpg/1280px-Albert_Hall_%28_Jaipur_%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Jantar_Mantar_at_Jaipur.jpg/1280px-Jantar_Mantar_at_Jaipur.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
    category: [
      "historical",
      "cultural",
      "city"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 800,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "fort visits",
      "local cuisine tasting",
      "handicraft shopping"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Agra",
    description: "Home to the iconic Taj Mahal, a symbol of love.",
    location: {
      country: "India",
      city: "Agra",
      coordinates: {
        type: "Point",
        coordinates: [
          78.0081,
          27.1767
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Taj_Mahal%2C_Agra%2C_India.jpg/1280px-Taj_Mahal%2C_Agra%2C_India.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Jaswant_Singh-ki-Chattri.jpg/1280px-Jaswant_Singh-ki-Chattri.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Tomb_of_Itmaduddaulah.jpg/1280px-Tomb_of_Itmaduddaulah.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Tomb_of_Akbar_the_Great.jpg/1280px-Tomb_of_Akbar_the_Great.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Guru_ka_Tal_wikijib-15.jpg/1280px-Guru_ka_Tal_wikijib-15.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Mariam%27s_Tomb%2C_Sikandra%2C_Agra.JPG/1280px-Mariam%27s_Tomb%2C_Sikandra%2C_Agra.JPG"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Taj_Mahal%2C_Agra%2C_India.jpg/1280px-Taj_Mahal%2C_Agra%2C_India.jpg",
    category: [
      "historical",
      "cultural"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 700,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "monument visits",
      "local sweets tasting",
      "riverfront walks"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Varanasi",
    description: "A spiritual city on the Ganges, known for its ghats and temples.",
    location: {
      country: "India",
      city: "Varanasi",
      coordinates: {
        type: "Point",
        coordinates: [
          82.9739,
          25.3176
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg/1280px-Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Faculty_of_Arts_Building%2C_Banaras_Hindu_University.jpg/1280px-Faculty_of_Arts_Building%2C_Banaras_Hindu_University.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Sampurnanand_Sanskrit_University_left_gate.jpg/1280px-Sampurnanand_Sanskrit_University_left_gate.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Varanasi_Munshi_Ghat3.jpg/1280px-Varanasi_Munshi_Ghat3.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg/1280px-Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg",
    category: [
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "boating"
    ],
    budget: "moderate",
    amount: 600,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "Ganga Aarti",
      "temple visits",
      "boat rides on Ganges"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Rishikesh",
    description: "The yoga capital of the world, nestled in the Himalayas.",
    location: {
      country: "India",
      city: "Rishikesh",
      coordinates: {
        type: "Point",
        coordinates: [
          78.2676,
          30.0869
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ghats_on_the_Ganges_near_Parmarth_Niketan%2C_Muni_Ki_Reti%2C_Rishikesh.jpg/1280px-Ghats_on_the_Ganges_near_Parmarth_Niketan%2C_Muni_Ki_Reti%2C_Rishikesh.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/a/a9/Evening_praying_time_at_Parmarth_Niketan_ghat%2C_by_the_Ganges%2C_Rishikesh.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Aarti_at_Triveni_Ghat_Rishikesh.jpg/1280px-Aarti_at_Triveni_Ghat_Rishikesh.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Temples_on_the_banks_of_river_Ganges.jpg/1280px-Temples_on_the_banks_of_river_Ganges.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Ghats_on_the_Ganges_near_Parmarth_Niketan%2C_Muni_Ki_Reti%2C_Rishikesh.jpg/1280px-Ghats_on_the_Ganges_near_Parmarth_Niketan%2C_Muni_Ki_Reti%2C_Rishikesh.jpg",
    category: [
      "adventure"
    ],
    preferredActivities: [
      "hiking",
      "adventure_sports",
      "camping"
    ],
    budget: "moderate",
    amount: 700,
    bestSeasons: [
      "spring",
      "fall"
    ],
    activities: [
      "white water rafting",
      "meditation",
      "Ganges dip"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Shimla",
    description: "A hill station with colonial charm and scenic views.",
    location: {
      country: "India",
      city: "Shimla",
      coordinates: {
        type: "Point",
        coordinates: [
          77.1734,
          31.1048
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1280px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Jakhu_Temple_Shimla.jpg/1280px-Jakhu_Temple_Shimla.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Kalibari_Shimla.jpg/1280px-Kalibari_Shimla.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Christ_Church%2C_Shimla.jpg/1280px-Christ_Church%2C_Shimla.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Annandale_Shimla3.jpg/1280px-Annandale_Shimla3.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Gaiety_Theater_-_Mall_Road_-_Shimla_2014-05-07_1290.JPG/1280px-Gaiety_Theater_-_Mall_Road_-_Shimla_2014-05-07_1290.JPG"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1280px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg",
    category: [
      "historical",
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "hiking",
      "skiing"
    ],
    budget: "moderate",
    amount: 800,
    bestSeasons: [
      "summer",
      "winter"
    ],
    activities: [
      "toy train ride",
      "mall road stroll",
      "skiing in winter"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Manali",
    description: "A Himalayan retreat known for adventure and scenic beauty.",
    location: {
      country: "India",
      city: "Manali",
      coordinates: {
        type: "Point",
        coordinates: [
          77.1892,
          32.2432
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Manali_City.jpg/1280px-Manali_City.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Mall_Road%2C_Manali.jpg/1280px-Mall_Road%2C_Manali.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Dhauladhar_view_on_the_way_to_solang_valley.jpg/1280px-Dhauladhar_view_on_the_way_to_solang_valley.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Beautiful_River_valley.jpg/1280px-Beautiful_River_valley.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Mountains%2C_Manali%2C_Himachal_Pradesh.jpg/1280px-Mountains%2C_Manali%2C_Himachal_Pradesh.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/4/45/Manali_jan.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Manali_City.jpg/1280px-Manali_City.jpg",
    category: [
      "adventure"
    ],
    preferredActivities: [
      "hiking",
      "skiing",
      "sightseeing"
    ],
    budget: "moderate",
    amount: 900,
    bestSeasons: [
      "summer",
      "winter"
    ],
    activities: [
      "paragliding",
      "snow sports",
      "river rafting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Leh-Ladakh",
    description: "A high-altitude desert with monasteries and rugged landscapes.",
    location: {
      country: "India",
      city: "Leh",
      coordinates: {
        type: "Point",
        coordinates: [
          77.5771,
          34.1526
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg/1280px-Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/The_Empire_of_King_Nyimagon_with_three_divisions_about_975_A._D.-_1000_A.D..jpg/1280px-The_Empire_of_King_Nyimagon_with_three_divisions_about_975_A._D.-_1000_A.D..jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg/1280px-Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg",
    category: [
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "adventure_sports",
      "camping"
    ],
    budget: "moderate",
    amount: 1200,
    bestSeasons: [
      "summer",
      "fall"
    ],
    activities: [
      "monastery visits",
      "road trips",
      "trekking"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Amritsar",
    description: "Home to the Golden Temple, a spiritual and cultural hub.",
    location: {
      country: "India",
      city: "Amritsar",
      coordinates: {
        type: "Point",
        coordinates: [
          74.8723,
          31.634
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Bhagwan_Valmiki_Tirath_Sthal_05.jpg/1280px-Bhagwan_Valmiki_Tirath_Sthal_05.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Summer_Palace_of_Maharaja_Ranjit_Singh%2C_Amritsar%2C_Punjab%2CIndia.jpg/1280px-Summer_Palace_of_Maharaja_Ranjit_Singh%2C_Amritsar%2C_Punjab%2CIndia.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Bhagwan_Valmiki_Tirath_Sthal_05.jpg/1280px-Bhagwan_Valmiki_Tirath_Sthal_05.jpg",
    category: [
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 600,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "Golden Temple visit",
      "Wagah Border ceremony",
      "Punjabi cuisine tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Goa",
    description: "A beach paradise with vibrant nightlife and Portuguese heritage.",
    location: {
      country: "India",
      city: "Panaji",
      coordinates: {
        type: "Point",
        coordinates: [
          73.8278,
          15.4909
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/BeachFun.jpg/1280px-BeachFun.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Road_along_Vasco-da-gama_residence_in_Fontainhas%2C_Panaji.jpg/1280px-Road_along_Vasco-da-gama_residence_in_Fontainhas%2C_Panaji.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Closeup_shot_of_Immaculate_Conception_Church%2C_Panaji.jpg/1280px-Closeup_shot_of_Immaculate_Conception_Church%2C_Panaji.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Mangueshi_Temple_Goa.jpg/1280px-Mangueshi_Temple_Goa.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Old_Goa_Church_01.jpg/1280px-Old_Goa_Church_01.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Dudhsagar_Falls_Triplet.jpg/1280px-Dudhsagar_Falls_Triplet.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/BeachFun.jpg/1280px-BeachFun.jpg",
    category: [
      "beach",
      "cultural",
      "adventure"
    ],
    preferredActivities: [
      "beach_relaxation",
      "adventure_sports",
      "sightseeing"
    ],
    budget: "moderate",
    amount: 900,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "beach partying",
      "water sports",
      "church visits"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Mumbai",
    description: "The financial capital of India, known for Bollywood and bustling streets.",
    location: {
      country: "India",
      city: "Mumbai",
      coordinates: {
        type: "Point",
        coordinates: [
          72.8777,
          19.076
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Mumbai_Bandra-Worli_Sea_Link.jpg/1280px-Mumbai_Bandra-Worli_Sea_Link.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Coastal_Road%2C_Mumbai%2C_November_2025_%28cropped%29.jpg/1280px-Coastal_Road%2C_Mumbai%2C_November_2025_%28cropped%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Mumbai_Bandra-Worli_Sea_Link.jpg/1280px-Mumbai_Bandra-Worli_Sea_Link.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "food_tasting",
      "cultural_tours"
    ],
    budget: "moderate",
    amount: 1000,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "street food tasting",
      "Bollywood tours",
      "coastal walks"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Lonavala & Khandala",
    description: "Twin hill stations known for lush greenery and waterfalls.",
    location: {
      country: "India",
      city: "Lonavala",
      coordinates: {
        type: "Point",
        coordinates: [
          73.4057,
          18.7547
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Tiger_Valley_Bridge_view_3.jpg/1280px-Tiger_Valley_Bridge_view_3.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Tiger_Point_Lonavala.jpg/1280px-Tiger_Point_Lonavala.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Lions_Point_-_India.jpg/1280px-Lions_Point_-_India.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Bhaja_Caves_1.jpg/1280px-Bhaja_Caves_1.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/...sanctum_sanctorum....._%2824519395033%29.jpg/1280px-...sanctum_sanctorum....._%2824519395033%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/e/e4/Dukesnose.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Tiger_Valley_Bridge_view_3.jpg/1280px-Tiger_Valley_Bridge_view_3.jpg",
    category: [
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "hiking",
      "camping"
    ],
    budget: "moderate",
    amount: 700,
    bestSeasons: [
      "monsoon",
      "winter"
    ],
    activities: [
      "waterfall visits",
      "trekking",
      "chikki tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Udaipur",
    description: "The city of lakes, known for its palaces and romantic ambiance.",
    location: {
      country: "India",
      city: "Udaipur",
      coordinates: {
        type: "Point",
        coordinates: [
          73.7125,
          24.5854
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg/1280px-Evening_view%2C_City_Palace%2C_Udaipur.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/20191207_City_Palace%2C_Udaipur_1701_7325.jpg/1280px-20191207_City_Palace%2C_Udaipur_1701_7325.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Udaipur%2C_India%2C_Jag_Mandir_Palace.jpg/1280px-Udaipur%2C_India%2C_Jag_Mandir_Palace.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Monsoon_Palace%2C_Udaipur.jpg/1280px-Monsoon_Palace%2C_Udaipur.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Rishabhdeo_Jain_temple_%289710280717%29.jpg/1280px-Rishabhdeo_Jain_temple_%289710280717%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Udaipur_Lake_Palace.jpg/1280px-Udaipur_Lake_Palace.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg/1280px-Evening_view%2C_City_Palace%2C_Udaipur.jpg",
    category: [
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "boating",
      "cultural_tours"
    ],
    budget: "moderate",
    amount: 900,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "lake boat rides",
      "palace visits",
      "local art shopping"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Hampi",
    description: "An ancient ruined city with stunning temple architecture.",
    location: {
      country: "India",
      city: "Hampi",
      coordinates: {
        type: "Point",
        coordinates: [
          76.46,
          15.335
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Flat_elevation_of_Lotus_Mahal%2C_Hampi_%28Closeup%29.jpg/1280px-Flat_elevation_of_Lotus_Mahal%2C_Hampi_%28Closeup%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Hampi_-_Vittala_Temple_-_Entrance_Gopuram.jpg/1280px-Hampi_-_Vittala_Temple_-_Entrance_Gopuram.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Wide_angle_of_the_Galigopuram_in_Achyutaraya_complex.jpg/1280px-Wide_angle_of_the_Galigopuram_in_Achyutaraya_complex.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Garbhagriha_of_Hazara_Rama_Temple_from_the_West_part_of_the_complex.jpg/1280px-Garbhagriha_of_Hazara_Rama_Temple_from_the_West_part_of_the_complex.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Panorama_of_Elephant_Stables%2C_Hampi.jpg/1280px-Panorama_of_Elephant_Stables%2C_Hampi.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg",
    category: [
      "historical",
      "cultural",
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "hiking"
    ],
    budget: "moderate",
    amount: 700,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "temple visits",
      "bouldering",
      "sunset views"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Mysore",
    description: "A royal city known for its palaces and silk sarees.",
    location: {
      country: "India",
      city: "Mysore",
      coordinates: {
        type: "Point",
        coordinates: [
          76.6394,
          12.2958
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mysore_race_course.jpeg/1280px-Mysore_race_course.jpeg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Mysore_India_Infosys.JPG/1280px-Mysore_India_Infosys.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Mysore_Silk_Saree.jpg/1280px-Mysore_Silk_Saree.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mysore_race_course.jpeg/1280px-Mysore_race_course.jpeg",
    category: [
      "cultural",
      "historical",
      "city"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 700,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "palace visits",
      "silk shopping",
      "local cuisine tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Munnar",
    description: "A hill station with sprawling tea plantations and misty hills.",
    location: {
      country: "India",
      city: "Munnar",
      coordinates: {
        type: "Point",
        coordinates: [
          77.0595,
          10.0889
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1280px-Munnar_Overview.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Munnar_Tea_Plantations-IMG_20250321_093255.jpg/1280px-Munnar_Tea_Plantations-IMG_20250321_093255.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Munnar_.jpg/1280px-Munnar_.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Varayadu.JPG/1280px-Varayadu.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/c/cf/MunnarTown1.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Munnar_-_View_from_Grand_Plaza_Hotel.jpg/1280px-Munnar_-_View_from_Grand_Plaza_Hotel.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1280px-Munnar_Overview.jpg",
    category: [
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "hiking",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 800,
    bestSeasons: [
      "winter",
      "monsoon"
    ],
    activities: [
      "tea plantation tours",
      "trekking",
      "wildlife spotting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Alleppey",
    description: "Known as the Venice of the East, famous for its backwaters and houseboat cruises.",
    location: {
      country: "India",
      city: "Alleppey",
      coordinates: {
        type: "Point",
        coordinates: [
          76.3388,
          9.4981
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1280px-Alappuzha_Boat_Beauty_W.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/AC_Road_SH-11.JPG/1280px-AC_Road_SH-11.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Alleppey_beach.jpg/1280px-Alleppey_beach.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Alappuzha_loves_Wikimedia_IMG_7655.JPG/1280px-Alappuzha_loves_Wikimedia_IMG_7655.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Jain-temple-alleppey.jpg/1280px-Jain-temple-alleppey.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Our_Lady_of_Mount_Carmel_Cathedral.jpg/1280px-Our_Lady_of_Mount_Carmel_Cathedral.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1280px-Alappuzha_Boat_Beauty_W.jpg",
    category: [
      "cultural"
    ],
    preferredActivities: [
      "boating",
      "sightseeing",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 900,
    bestSeasons: [
      "winter",
      "monsoon"
    ],
    activities: [
      "houseboat stays",
      "seafood tasting",
      "village tours"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Ooty",
    description: "A hill station known for its tea gardens and colonial charm.",
    location: {
      country: "India",
      city: "Ooty",
      coordinates: {
        type: "Point",
        coordinates: [
          76.6932,
          11.4064
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Ooty_lake.jpg/1280px-Ooty_lake.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Pykara_Falls_%2816473434961%29.jpg/1280px-Pykara_Falls_%2816473434961%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Government_Botanical_Garden_Ooty_India.jpg/1280px-Government_Botanical_Garden_Ooty_India.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/e/e0/Ooty_hills_2.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Tiger_Drinking_Pond_Mudumalai_Mar21_DSC01310.jpg/1280px-Tiger_Drinking_Pond_Mudumalai_Mar21_DSC01310.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Tea_Rows_Monarch_Ooty_Nilgiris_Mar21_A7C_00291.jpg/1280px-Tea_Rows_Monarch_Ooty_Nilgiris_Mar21_A7C_00291.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Ooty_lake.jpg/1280px-Ooty_lake.jpg",
    category: [
      "adventure"
    ],
    preferredActivities: [
      "sightseeing",
      "hiking",
      "boating"
    ],
    budget: "moderate",
    amount: 800,
    bestSeasons: [
      "summer",
      "winter"
    ],
    activities: [
      "toy train ride",
      "tea tasting",
      "botanical garden visits"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Pondicherry",
    description: "A coastal town with French colonial heritage and serene beaches.",
    location: {
      country: "India",
      city: "Pondicherry",
      coordinates: {
        type: "Point",
        coordinates: [
          79.8145,
          11.9139
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Pondicherry-Rock_beach_aerial_view.jpg/1280px-Pondicherry-Rock_beach_aerial_view.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Manakula_Vinayagar_Temple_2K22TNKAN_%281%29.jpg/1280px-Manakula_Vinayagar_Temple_2K22TNKAN_%281%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Aurobindo_Ashram_Pondichery_-_Outside_view.jpg/1280px-Aurobindo_Ashram_Pondichery_-_Outside_view.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/The_Matrimandir_in_Auroville%2C_Tamil_Nadu%2C_India.jpg/1280px-The_Matrimandir_in_Auroville%2C_Tamil_Nadu%2C_India.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Pondicherry-Rock_beach_aerial_view.jpg/1280px-Pondicherry-Rock_beach_aerial_view.jpg",
    category: [
      "beach",
      "cultural"
    ],
    preferredActivities: [
      "sightseeing",
      "beach_relaxation",
      "cultural_tours"
    ],
    budget: "moderate",
    amount: 800,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "French quarter walks",
      "beach strolls",
      "Auroville visit"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Andaman & Nicobar Islands",
    description: "A tropical paradise with pristine beaches and coral reefs.",
    location: {
      country: "India",
      city: "Port Blair",
      coordinates: {
        type: "Point",
        coordinates: [
          92.6586,
          11.7401
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/The_Coral_Reef_at_the_Andaman_Islands.jpg/1280px-The_Coral_Reef_at_the_Andaman_Islands.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Havelock%2C_Andaman_%26_Nicobar_Islands.JPG/1280px-Havelock%2C_Andaman_%26_Nicobar_Islands.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Ross_Island_%28Netaji_Subhas_Bose_Island%29.jpg/1280px-Ross_Island_%28Netaji_Subhas_Bose_Island%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/8/80/Andaman.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Shaheed_Island%2C_Andaman_Islands%2C_Tropical_beach.jpg/1280px-Shaheed_Island%2C_Andaman_Islands%2C_Tropical_beach.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Front_View_of_Cellular_Jail%2C_Port_Blair.JPG/1280px-Front_View_of_Cellular_Jail%2C_Port_Blair.JPG"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/The_Coral_Reef_at_the_Andaman_Islands.jpg/1280px-The_Coral_Reef_at_the_Andaman_Islands.jpg",
    category: [
      "beach",
      "adventure"
    ],
    preferredActivities: [
      "beach_relaxation",
      "adventure_sports",
      "sightseeing"
    ],
    budget: "high",
    amount: 1500,
    bestSeasons: [
      "winter",
      "spring"
    ],
    activities: [
      "water sports",
      "island hopping",
      "seafood tasting"
    ],
    ratings: [],
    averageRating: 0
  },
  {
    name: "Kolkata",
    description: "A cultural hub known for its colonial architecture and festivals.",
    location: {
      country: "India",
      city: "Kolkata",
      coordinates: {
        type: "Point",
        coordinates: [
          88.3639,
          22.5726
        ]
      }
    },
    isIndian: true,
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Kolkata_maidan.jpg/1280px-Kolkata_maidan.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/EM_Bypass_Kolkata.jpg/1280px-EM_Bypass_Kolkata.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Science_City_Kolkata_4643.JPG/1280px-Science_City_Kolkata_4643.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Jorasanko_Thakurbari.jpg/1280px-Jorasanko_Thakurbari.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Birla_Planetarium_Kolkata_%2824455076008%29.jpg/1280px-Birla_Planetarium_Kolkata_%2824455076008%29.jpg"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Kolkata_maidan.jpg/1280px-Kolkata_maidan.jpg",
    category: [
      "city",
      "cultural",
      "historical"
    ],
    preferredActivities: [
      "sightseeing",
      "cultural_tours",
      "food_tasting"
    ],
    budget: "moderate",
    amount: 900,
    bestSeasons: [
      "winter",
      "fall"
    ],
    activities: [
      "tram rides",
      "street food tasting",
      "Durga Puja festivities"
    ],
    ratings: [],
    averageRating: 0
  }
];

module.exports = destinations;
