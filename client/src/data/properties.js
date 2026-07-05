const properties = [
  {
    id: 1,

    title: "Sunset Private Villa",

    address:
      "Gg. Taman Sari Kuta Jl. Bypass Ngurah Rai No.07, Kuta, Kec. Kuta, Kabupaten Badung, Bali 80361, Indonesia",

    city: "Kuta",

    state: "Bali",

    country: "Indonesia",

    price: 3250,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200",
    ],
    bedrooms: 4,

    bathrooms: 3,

    area: 2400,
    description:
      "Experience luxury living in this beautiful beachfront villa located in the heart of Mumbai. This spacious property offers modern interiors, premium amenities, stunning sea views, and easy access to restaurants, shopping centers, and public transport. Perfect for families looking for comfort, elegance, and convenience.",
    coordinates: {
      lat: 19.099,
      lng: 72.826,
    },

    nearby: [
      {
        place: "Juhu Metro Station",
        distance: "500 m",
      },
      {
        place: "City Hospital",
        distance: "800 m",
      },
      {
        place: "Sunrise International School",
        distance: "1.2 km",
      },
      {
        place: "Phoenix Mall",
        distance: "2.5 km",
      },
    ],
  },
];

export default properties;
