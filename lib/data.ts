/*export const TOURS: any[] = [];*/

export const TOURS = [
  {
    id: 1,
    bokunId: 1371693,
    title: "GLASS & MOUNTAINS: A DAY IN HARRACHOV",
    transportTime: "",
    duration: "8:00 - 18:00",
    itinerary: [
    {
      time: "8:00",
      title: "Departure from Prague",
      description: "Meet us at Černý Most and set off for the majestic Krkonoše Mountains.",
    },
    {
      time: "10:00",
      title: "Welcome to Harrachov",
      description: "A short introduction to this mountain region and town before strolling to the waterfall.",
    },
    {
      time: "10:30",
      title: "The Magnificent Mumlava Waterfall",
      description: "Feel the power of one of the most impressive waterfalls in the Czech Republic and capture truly stunning photos.",
    },
    {
      time: "11:40",
      title: "The Historic Novosad Glassworks",
      description: "Step into one of the oldest glassworks in the country, where glowing molten glass becomes exquisite art.",
    },
    {
      time: "12:00",
      title: "A Well-Deserved Lunch",
      description: "Warm up, relax and enjoy your meal.",
    },
    {
      time: "13:00",
      title: "Fascinating Glassmaking Tour",
      description: "Watch master glassmakers perform their remarkable craft right by the furnace.",
    },
    {
      time: "13:45",
      title: "Free Time",
      description: "45 minutes your way: visit the museum, enjoy a cosy coffee, find a beautiful glass souvenir or pick up some local beer.",
    },
    {
      time: "14:30",
      title: "Off to Štěpánka",
    },
    {
      time: "14:50",
      title: "Štěpánka Lookout Tower",
      description: "The perfect finale: the oldest stone lookout tower in the region, with glorious panoramic views.",
    },
    {
      time: "16:00",
      title: "Heading Back",
    },
    {
      time: "Around 18:00",
      title: "Arrival at Černý Most, Prague",
    },
  ],
    difficulty: "",
    distance: "",
    category: "Nature",
    images: [ { url: "/images/tours/sklarna_1.webp", portrait: true}, { url: "/images/tours/sklarna-5.webp", portrait: true}, { url: "/images/tours/sklarna-7.webp", portrait: true}, { url: "/images/tours/sklarna-11.webp", portrait: false}, { url: "/images/tours/mumlav-5.webp", portrait: false}, { url: "/images/tours/mumlav-1.webp", portrait: true }, { url: "/images/tours/mumlav-11.webp", portrait: true }, { url: "/images/tours/stepanka-11.webp", portrait: false}, { url: "/images/tours/stepanka-14.webp", portrait: true}, { url: "/images/tours/stepanka-15.webp", portrait: false}, { url: "/images/tours/stepanka-16.webp", portrait: true}, { url: "/images/tours/stepanka-17.webp", portrait: false} ], 
    description: `Leave the city behind for a day that feels a world away from Prague. Watch glass being born, wander to a waterfall hidden in the forest, and climb a fairytale tower with views that stretch for miles.

See Glass Come to Life
There is something hypnotic about watching glowing glass take shape. In Bohemia's oldest working glassworks, you'll feel the heat, watch real craftsmen at work and see why Czech glass has been admired around the world for generations. You'll never look at a glass the same way again.

Hear the Waterfall Before You See It
A short stroll through the forest, and then you hear it. The Mumlava Waterfall is one of the most visited natural attractions in the country, and it's easy to see why: wild water, ancient granite and fresh mountain air. Come in summer to feel the spray, or in winter to see the whole scene turn to ice.

Climb a Fairytale Tower
Finish with a climb up Štěpánka, a stone tower straight out of a storybook and the oldest lookout tower in the Jizera Mountains. Step out at the top and the whole mountain landscape opens up around you, perfect for photos you'll want to share.

Small Group, Zero Stress
Just a small group of up to 8 and a guide who knows the stories behind every stop.`,
    included: [
      "Transport",
      "Local Lunch",
      "Glass Factory Tour with Professional Guide",
      "Lookout Tower Ticket"
    ],
    notIncluded: ""
  },
];

{/*export const TOURS = [
  { id: 1, bokunId: 1230202, title: "THE JIZERA RIVER CANYON",transportTime: "1.5h + 1.5h", duration: "3h", difficulty: "Moderate", distance: "8.1km", category: "Nature", images: [ { url: "/images/tours/jizerarivercanyon1.jpeg", portrait: false }, { url: "/images/tours/jizerarivercanyon2.webp", portrait: false }, { url: "/images/tours/jizerarivercanyon3.jpg", portrait: false }, { url: "/images/tours/jizerarivercanyon4.jpg", portrait: false } ], description: "The Rieger Trail offers stunning views of the Jizera River, rocky cliffs, and peaceful forests in the Bohemian Paradise. Famous for its dramatic hanging galleries above the canyon, it is one of the most scenic hikes in the Czechia. This moderate trail is perfect for travelers looking for nature, adventure, and unforgettable landscapes.", included: ["Transport", "Guide´s service", "Water Refill", "Lunch"], notIncluded: "Personal travel insurance is not included." },
  { id: 2, bokunId: 1230191, title: "THE HIDDEN MARSHES OF JIZERA MOUNTAINS",transportTime: "1.5h + 1.5h", duration: "4h", difficulty: "Easy", distance: "13.8km", category: "Nature", images: [ { url: "/images/tours/marshes1.jpg", portrait: false }, { url: "/images/tours/marshes2.jpg", portrait: false }, { url: "/images/tours/marshes3.jpeg", portrait: false }, { url: "/images/tours/marshes4.webp", portrait: false } ], description: "Discover the wild beauty of Na Čihadle, a peaceful peat bog hidden deep in the Jizera Mountains. Wooden walkways take you through misty wetlands and untouched mountain nature that feels far away from modern life. The trail is easy, quiet, and perfect for travelers looking for a calm and authentic escape in the Czech mountains. Along the way back, we will pass the beautiful Jedlová Waterfalls surrounded by relaxing mountain nature." ,included: ["Transport", "Guide´s service", "Water Refill"], notIncluded: "Lunch — you can either bring your own food, or we can stop at a food stand during the hike. We will arrange this together before the hike." }, 
  { id: 3, bokunId: 1230187, title: "THE PRETTIEST VIEW OF THE JIZERA MOUNTAINS",transportTime: "1.5h + 1.5h", duration: "4.5h", difficulty: "Hard", distance: "12km", category: "Nature", images: [ { url: "/images/tours/prettview1.jpeg", portrait: false }, { url: "/images/tours/prettview2.jpeg", portrait: false }, { url: "/images/tours/prettview3.jpg", portrait: false }, { url: "/images/tours/prettview4.webp", portrait: false } ], description: "Enjoy breathtaking panoramic views from Paličník, one of the gems of the Jizera Mountains. This rocky viewpoint offers a peaceful atmosphere, fresh mountain air, and stunning scenery stretching across forests and valleys. The short hike is perfect for travelers looking for a quiet escape and beautiful nature away from crowded tourist spots.", included: ["Transport", "Guide´s service", "Water Refill"], notIncluded: "Lunch — you need to pack your own food." },
  { id: 4, bokunId: 1230190, title: "THE ROCK CITY AND CASTLE HIKE",transportTime: "1.5h + 1.5h", duration: "3.5h", difficulty: "Easy", distance: "11km", category: "Rock Cities", images: [ { url: "/images/tours/rockcity1.jpg", portrait: false }, { url: "/images/tours/rockcity2.jpeg", portrait: false }, { url: "/images/tours/rockcity3.jpeg", portrait: false }, { url: "/images/tours/rockcity4.jpeg", portrait: false } ], description: "Explore the magical sandstone towers of Hruboskalsko, one of the most beautiful rock cities in the Czechia. Narrow paths lead through towering rock formations, hidden viewpoints, and peaceful pine forests with breathtaking scenery at every turn. Along the way, we will visit Valdštejn Castle, which adds a fairytale atmosphere to the whole hike. This unforgettable easy route is perfect for travelers looking for nature, adventure, and a touch of history.", included: ["Transport", "Guide´s service", "Water Refill"], notIncluded: "Lunch — you can either bring your own food, or we can stop at a food stand during the hike. We will arrange this together before the hike." },
  { id: 5, bokunId: 1230185, title: "THE BROKEN DAM OF THE JIZERA MOUNTAINS",transportTime: "1.5h + 1.5h", duration: "3h", difficulty: "Moderate", distance: "10km", category: "Nature", images: [ { url: "/images/tours/brokendam1.jpeg", portrait: false }, { url: "/images/tours/brokendam2.jpg", portrait: false }, { url: "/images/tours/brokendam3.jpeg", portrait: true }, { url: "/images/tours/brokendam4.jpeg", portrait: true } ], description: "Discover the mysterious Desná Dam Ruins, where one of the biggest natural disasters in Czech history left dramatic remains hidden in the forest. Along the way, we will visit the panoramic Světlý vrch Lookout Tower with beautiful views over the mountains and valleys. For those who want a longer adventure, we can optionally continue along the scenic Mariánské schody, a forest trail with historic stone steps and peaceful scenery.", included: ["Transport", "Guide´s service", "Water Refill"], notIncluded: "Lunch — you can either bring your own food, or we can stop at a food stand during the hike. We will arrange this together before the hike." },
  { id: 6, bokunId: 1230189, title: "CRYSTAL DAY TRIP", videoUrl: "/videos/video.mp4",transportTime: "1.5h + 1.5h", duration: "5h", difficulty: "Easy", category: "Culture", images: [ { url: "/images/tours/muzeum-budova-3.jpg", portrait: false }, { url: "/images/tours/3bac01a1-27ba-4a9e-b274-5301efc8c10c.webp", portrait: false }, { url: "/images/tours/9f693f69-30e8-4bfc-a418-5d44046e9e05.webp", portrait: false }, { url: "/images/tours/63ee7864-abca-4976-b7a2-e25ea4dc4e19.webp", portrait: false }, { url: "/images/tours/5485dff8-466f-4a1b-82d8-6d29380e34f7.webp", portrait: false }, { url: "/images/tours/8670e2a9-f849-4f2b-9a07-dcf906232321.webp", portrait: false }, { url: "/images/tours/ae8dd77a-955c-463b-ac82-4bc745bf5f8d.webp", portrait: false }, { url: "/images/tours/d071f7b9-23f6-4ea2-8b74-15c0fbc404d8.webp", portrait: false } ], description: "Discover the fascinating world of Czech glassmaking at a beautiful glass and jewellery museum, where we will explore unique historical collections and learn about the rich tradition of glass craftsmanship. Afterwards, we will continue to a crystal workshop and store, where you can enjoy a shop full of handmade glass products and create your own custom-made glass bead jewellery. This experience is perfect for anyone interested in local craftsmanship, design, and authentic Czech artistry.", included: ["Transport", "Guide´s service", "Museum Ticket", "Audioguide", "Lunch"], notIncluded: "Personal travel insurance is not included. Jewelry workshop (approx. 10.5 EUR per person)." },
  { id: 7, bokunId: 1230188, title: "FROM RIVER TO WHEELS - THE ULTIMATE JIZERA ADVENTURE",transportTime: "1.5h + 1.5h", duration: "4h", difficulty: "Hard", distance: "17km", category: "Nature", images: [ { url: "/images/tours/jizera1.webp", portrait: false }, { url: "/images/tours/jizera2.jpg", portrait: false }, { url: "/images/tours/jizera3.webp", portrait: false }, { url: "/images/tours/jizera4.jpeg", portrait: false }, { url: "/images/tours/jizera5.webp", portrait: false } ], description: "Experience an active day on the water with a fun canoeing trip along the Jizera River, surrounded by beautiful forest scenery and peaceful valley views. After the canoeing section, we continue the adventure back on kick scooters, riding through scenic forest paths and quiet countryside. This unique combination of rafting and scootering is the perfect way to explore the region in a fun, active, and unforgettable way.", included: ["Transport", "Guide´s service", "Canoe Ride", "Scooter Ride", "Waterproof bag"], notIncluded: "Lunch — you can either bring your own food, or we can stop at a food stands during the trip. We will arrange this together before the trip." },
]*/}