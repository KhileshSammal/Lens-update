import type { BlogPost } from "../blogData";

const CHECKED_DATE = "Dec 22, 2026";
const AUTHOR = "Khilesh Sammal";
const AUTHOR_ROLE = "Travel Photographer & Full-Stack Marketer";
const AUTHOR_BIO =
  "Khilesh Sammal is a travel photographer and full-stack marketer who documents slow-travel guides, verified route logistics, and field photography across India and Southeast Asia.";

const mapsLink = (label: string, query: string) =>
  `[${label}](https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)})`;

export const DELHI_NEW_ARTICLES: BlogPost[] = [
  // 1: Top 10 Places to Visit in Delhi
  {
    id: "top-10-places-to-visit-in-delhi",
    rootSlug: true,
    title: "Top 10 Places to Visit in Delhi: Simple First-Timer Guide",
    seoTitle: "Top 10 Places to Visit in Delhi (2026) | Lens & Latitude",
    tag: "Travel Guide",
    read: "7 Min Read",
    date: CHECKED_DATE,
    img: "/assets/aistudio/delhi_qutub_minar.jpg",
    excerpt:
      "The 10 best places to visit in Delhi—Qutub Minar, Akshardham, Bangla Sahib, Connaught Place, Humayun's Tomb, and more—with Metro stops and map links.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "How to See Delhi Without Feeling Rushed",
    introHook:
      "Delhi mixes 800-year-old sandstone forts, calm marble shrines, tree-lined parks, and lively coffee streets in one city. Grouping these 10 must-visit spots by neighborhood saves hours in traffic and makes your first trip effortless.",
    highlights: [
      "Covers all major landmarks: Qutub Minar, Akshardham, Gurudwara Bangla Sahib, India Gate, Humayun's Tomb, Red Fort, Jama Masjid, Lotus Temple, Lodhi Garden, and Connaught Place.",
      "Includes nearest Delhi Metro stations and direct Google Maps links for every stop.",
      "Flags Monday monument closures and best golden-hour timing so you avoid crowds and harsh midday heat."
    ],
    tableOfContents: [
      { id: "south-delhi-icons", title: "1–3. Qutub Minar, Lotus Temple & Humayun's Tomb" },
      { id: "central-delhi-icons", title: "4–7. Bangla Sahib, Connaught Place, India Gate & Lodhi Garden" },
      { id: "east-and-old-delhi", title: "8–10. Akshardham, Red Fort & Jama Masjid" },
      { id: "logistics-stats", title: "Delhi Sightseeing Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "south-delhi-icons",
        title: "South Delhi Heritage Icons (Stops 1–3)",
        badge: "Yellow & Violet Lines",
        items: [
          `1. ${mapsLink("Qutub Minar", "Qutub Minar Mehrauli New Delhi")}: This 73-meter red sandstone victory tower is a UNESCO World Heritage Site surrounded by carved arches and shaded lawns. Take the Yellow Line to ${mapsLink("Qutab Minar Metro Station", "Qutab Minar Metro Station New Delhi")} and visit right after opening at 7:00 AM for soft morning light.`,
          `2. ${mapsLink("Humayun's Tomb", "Humayuns Tomb New Delhi")}: Built in the 1570s, this symmetric sandstone-and-marble tomb inspired the Taj Mahal. The surrounding Persian gardens are peaceful in the late afternoon. Nearest station: ${mapsLink("JLN Stadium Metro", "JLN Stadium Metro Station New Delhi")} (Violet Line).`,
          `3. ${mapsLink("Lotus Temple", "Lotus Temple Bahai House of Worship New Delhi")}: Famous for its 27 white marble petals, this Bahá'í House of Worship is open to visitors of every faith for silent reflection. Note that it stays closed on Mondays. Nearest station: ${mapsLink("Kalkaji Mandir Metro", "Kalkaji Mandir Metro Station New Delhi")} (Violet/Magenta Line).`
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "PLANNING TIP: Monday Closures",
        body: `Major ticketed sites like ${mapsLink("Red Fort", "Red Fort Lal Qila Delhi")}, ${mapsLink("Lotus Temple", "Lotus Temple New Delhi")}, and ${mapsLink("Swaminarayan Akshardham", "Swaminarayan Akshardham Temple New Delhi")} stay closed on Mondays. Keep Mondays for open parks like ${mapsLink("Lodhi Garden", "Lodhi Garden New Delhi")}, ${mapsLink("Connaught Place", "Connaught Place New Delhi")}, and ${mapsLink("Gurudwara Bangla Sahib", "Gurudwara Bangla Sahib New Delhi")}.`
      },
      {
        type: "bullet-list",
        id: "central-delhi-icons",
        title: "Central Delhi Icons, Parks & Cafes (Stops 4–7)",
        badge: "Blue & Yellow Lines",
        items: [
          `4. ${mapsLink("Gurudwara Bangla Sahib", "Gurudwara Bangla Sahib New Delhi")}: One of Delhi's calmest spiritual landmarks, open 24 hours with a shimmering golden dome and holy sarovar pool. Cover your head (scarves are provided free outside), remove shoes, and sit for warm langar inside the community hall.`,
          `5. ${mapsLink("Connaught Place (CP)", "Connaught Place New Delhi")}: New Delhi's iconic white colonnaded circle is ideal for an unhurried evening walk, bookstores, and classic cafes like ${mapsLink("United Coffee House", "United Coffee House Connaught Place New Delhi")} or ${mapsLink("Wenger's Deli", "Wengers Deli Connaught Place New Delhi")}. Step right off at ${mapsLink("Rajiv Chowk Metro", "Rajiv Chowk Metro Station New Delhi")}.`,
          `6. ${mapsLink("India Gate & Kartavya Path", "India Gate Kartavya Path New Delhi")}: The towering sandstone war memorial glows warmly after sunset. Walk along the wide pedestrian lawns from ${mapsLink("Central Secretariat Metro", "Central Secretariat Metro Station New Delhi")} when evening breezes kick in.`,
          `7. ${mapsLink("Lodhi Garden", "Lodhi Garden New Delhi")}: A breezy 90-acre heritage park dotted with 15th-century stone domes and shaded walking paths. Best experienced early morning before heading to nearby ${mapsLink("Khan Market", "Khan Market New Delhi")} for coffee.`
        ]
      },
      {
        type: "image",
        imageUrl: "/assets/aistudio/delhi_akshardham.jpg",
        imageCaption:
          "Swaminarayan Akshardham in East Delhi glows warmly at dusk as its carved sandstone domes reflect across the courtyard pool."
      },
      {
        type: "bullet-list",
        id: "east-and-old-delhi",
        title: "East Delhi & Old Delhi Classics (Stops 8–10)",
        badge: "Heritage Loop",
        items: [
          `8. ${mapsLink("Swaminarayan Akshardham Temple", "Swaminarayan Akshardham Temple New Delhi")}: Easily reached via ${mapsLink("Akshardham Metro", "Akshardham Metro Station New Delhi")} (Blue Line), this carved pink sandstone temple complex stands out for its intricate stone art and evening water show. Phones, smartwatches, and bags must be deposited free at the gate locker before entering.`,
          `9. ${mapsLink("Red Fort (Lal Qila)", "Red Fort Lal Qila Old Delhi")}: The massive sandstone fort that once served as the Mughal seat of power stands just outside ${mapsLink("Lal Qila Metro", "Lal Qila Metro Station New Delhi")} (Violet Line). Morning visits beat both heat and tour-bus queues.`,
          `10. ${mapsLink("Jama Masjid", "Jama Masjid Old Delhi")}: One of India's largest mosques opens onto a huge red-sandstone courtyard overlooking Old Delhi's rooftops. Pair it with a short stroll into ${mapsLink("Chandni Chowk", "Chandni Chowk Old Delhi")} for lunch and street photography.`
        ]
      },
      {
        type: "text",
        title: "Bonus Hidden Gem: Agrasen ki Baoli",
        subtitle: "5 Minutes from Connaught Place",
        body: `If you have 30 spare minutes near ${mapsLink("Connaught Place", "Connaught Place New Delhi")}, walk down to ${mapsLink("Agrasen ki Baoli", "Agrasen ki Baoli New Delhi")}, a quiet 108-step stone stepwell tucked between modern office towers. Entry is free and mid-morning shadows make it a favorite photography stop.`
      }
    ],
    quickStats: {
      estimatedBudget: "₹1,200 – ₹2,500 per day (Metro, entry tickets, cafes & local meals)",
      idealDuration: "2 to 3 Days (split by South, Central & Old Delhi)",
      bestMonths: "October – November | February – March (Pleasant daytime weather)",
      routeAccess: "Connected directly by [Delhi Metro](https://www.delhimetrorail.com) Yellow, Blue, Violet & Airport Express Lines",
      keyGear: "Light scarf for shrines, comfortable walking shoes, refillable bottle, power bank"
    },
    closingQuestion: "Which Delhi landmark is first on your list—sunrise at Bangla Sahib or evening lights at Akshardham?"
  },

  // 2: Best Foods to Try in Delhi
  {
    id: "best-food-to-try-in-delhi",
    rootSlug: true,
    title: "Best Street Food & Iconic Cafes to Try in Delhi",
    seoTitle: "Best Food to Try in Delhi: Street & Cafes | Lens & Latitude",
    tag: "Food Guide",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "/assets/aistudio/delhi_street_food.jpg",
    excerpt:
      "Where to eat in Delhi—from Chandni Chowk chole bhature and jalebis to Connaught Place heritage cafes, momos, and Bangla Sahib kada prasad.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Eating Well Across Old & New Delhi",
    introHook:
      "Delhi food moves effortlessly from century-old narrow lanes in Chandni Chowk to quiet heritage coffee houses in Connaught Place and Tibetan cafes in Majnu Ka Tila. Here are the classic dishes and exact places worth your appetite.",
    highlights: [
      "Covers Delhi's signature vegetarian and non-vegetarian classics across Chandni Chowk, Connaught Place, Lajpat Nagar, and Majnu Ka Tila.",
      "Direct Google Maps links to trusted, high-turnover eateries so food is served piping hot and fresh.",
      "Simple meal timing tips—like eating chole bhature before 11:00 AM and saving jalebis for dusk."
    ],
    tableOfContents: [
      { id: "old-delhi-classics", title: "Old Delhi & Chandni Chowk Must-Eats" },
      { id: "cp-cafes", title: "Connaught Place Iconic Cafes & Snacks" },
      { id: "south-and-north-spots", title: "Momos, Chaat & Tibetan Cafes" },
      { id: "logistics-stats", title: "Delhi Food Guide Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "old-delhi-classics",
        title: "Old Delhi & Chandni Chowk Must-Eats",
        badge: "Morning to Dusk",
        items: [
          `Crispy Jalebi & Rabri at ${mapsLink("Old Famous Jalebi Wala", "Old Famous Jalebi Wala Chandni Chowk Delhi")}: Thick, syrup-soaked jalebis fried fresh in ghee right at the corner of ${mapsLink("Dariba Kalan", "Dariba Kalan Chandni Chowk Delhi")}. Best eaten hot while standing nearby.`,
          `Dahi Bhalle & Aloo Tikki at ${mapsLink("Natraj Dahi Bhalle Corner", "Natraj Dahi Bhalle Corner Chandni Chowk Delhi")}: Soft lentil dumplings topped with cool spiced curd and tangy tamarind chutney. Expect a fast-moving line all afternoon.`,
          `Mughlai Kebabs & Nihari near ${mapsLink("Karim's Jama Masjid", "Karims Jama Masjid Old Delhi")} and ${mapsLink("Al Jawahar", "Al Jawahar Restaurant Jama Masjid Delhi")}: Classic slow-cooked mutton curries, seekh kebabs, and flaky khamiri rotis tucked into the lanes opposite Gate 1 of Jama Masjid.`,
          `Stuffed Paranthas at ${mapsLink("Paranthe Wali Gali", "Paranthe Wali Gali Chandni Chowk Delhi")}: Shallow-fried wheat breads stuffed with potato, paneer, or peas and served with tangy chutneys and pickles. Share one plate between two since they are rich.`
        ]
      },
      {
        type: "bullet-list",
        id: "cp-cafes",
        title: "Connaught Place Iconic Cafes & Classics",
        badge: "Central Delhi",
        items: [
          `${mapsLink("United Coffee House", "United Coffee House Connaught Place New Delhi")}: Open since 1942 in Inner Circle, this heritage dining room is great for slow filter coffee, keema samosas, and old-school New Delhi charm.`,
          `${mapsLink("Wenger's Deli", "Wengers Deli Connaught Place New Delhi")}: A beloved CP bakery since 1926—grab butter chicken patties, mushroom puffs, waffles, or a classic pastry box before your evening walk.`,
          `${mapsLink("Kake Da Hotel", "Kake Da Hotel Connaught Place New Delhi")}: A simple, busy spot known for hearty North Indian butter chicken, dal makhani, and crisp tandoori naans.`,
          `Special Bonus — Kada Prasad at ${mapsLink("Gurudwara Bangla Sahib", "Gurudwara Bangla Sahib New Delhi")}: After visiting the shrine, receive warm ghee-and-wheat sweet prasad with both hands, or join the welcoming free community langar meal.`
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "FOOD SAFETY TIP: Follow the Crowd",
        body: "Always pick busy stalls where plates turn over every minute and food is fried or steamed fresh in front of you. Carry bottled water or sealed drinks rather than ice-heavy roadside glasses, especially in warm months."
      },
      {
        type: "bullet-list",
        id: "south-and-north-spots",
        title: "Chole Bhature, Momos & Chill Neighborhood Cafes",
        badge: "Local Favorites",
        items: [
          `Puffy Chole Bhature at ${mapsLink("Sita Ram Diwan Chand", "Sita Ram Diwan Chand Paharganj New Delhi")}: Delhi's most famous Sunday-style breakfast—spicy dark chickpeas paired with soft stuffed bhature and pickled carrot.`,
          `Street Momos at ${mapsLink("Dolma Aunty Momos Lajpat Nagar", "Dolma Aunty Momos Lajpat Nagar Delhi")}: Steamed veg or chicken dumplings served with fiery red garlic chutney in the middle of ${mapsLink("Central Market, Lajpat Nagar", "Central Market Lajpat Nagar New Delhi")}.`,
          `Café Hopping in ${mapsLink("Majnu Ka Tila", "Majnu Ka Tila New Delhi")}: North Delhi's peaceful Tibetan colony near ${mapsLink("Vidhan Sabha Metro", "Vidhan Sabha Metro Station New Delhi")} is packed with rooftop cafes like ${mapsLink("AMA Cafe", "AMA Cafe Majnu Ka Tila New Delhi")} serving pancakes, cold brew, and warm thukpa noodle soup.`,
          `Artisanal Coffee in ${mapsLink("Khan Market", "Khan Market New Delhi")} & ${mapsLink("Champa Gali", "Champa Gali Saket New Delhi")}: Ideal for relaxing between South Delhi sightseeing stops.`
        ]
      }
    ],
    quickStats: {
      estimatedBudget: "₹400 – ₹1,200 per person per day (mix of street food & classic cafes)",
      idealDuration: "1 Dedicated Food Day (or weave stops into sightseeing)",
      bestMonths: "October – March (Winter brings seasonal treats like Daulat ki Chaat)",
      routeAccess: `${mapsLink("Chandni Chowk", "Chandni Chowk Metro Station Delhi")} (Yellow Line), ${mapsLink("Rajiv Chowk", "Rajiv Chowk Metro Station New Delhi")} for CP, ${mapsLink("Vidhan Sabha", "Vidhan Sabha Metro Station New Delhi")} for Majnu Ka Tila`,
      keyGear: "Small cash notes (₹20–₹100), pocket tissues/hand sanitizer, comfy walking shoes"
    },
    closingQuestion: "Are you craving spicy Chandni Chowk chole bhature or a quiet coffee corner in Connaught Place first?"
  },

  // 3: How to Travel Efficiently in Delhi
  {
    id: "how-to-travel-efficiently-in-delhi",
    rootSlug: true,
    title: "How to Travel Efficiently in Delhi: Metro, Apps & Route Tips",
    seoTitle: "How to Travel Efficiently in Delhi (Metro) | Lens & Latitude",
    tag: "Travel Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "/assets/aistudio/delhi_metro_transit.jpg",
    excerpt:
      "Move across Delhi faster and cheaper using the Delhi Metro, Airport Express, ride apps, prepaid autos, and smart zone-by-zone route planning.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Beat Delhi Traffic Without Paying Surge Fares",
    introHook:
      "Delhi covers a huge footprint, and a bad cab ride at 6:00 PM can easily take 90 minutes. Relying on the clean, air-conditioned [Delhi Metro](https://www.delhimetrorail.com) for long hops and short autos for the last kilometer cuts both travel time and cost in half.",
    highlights: [
      "How to use Delhi Metro Tourist Smart Cards, mobile QR tickets, and the fast Airport Express Line.",
      "Exact peak office hours to skip (8:30–10:30 AM & 5:30–8:00 PM) plus safe app-based rides.",
      "Smart zone-grouping trick so you never waste time zig-zagging across the city."
    ],
    tableOfContents: [
      { id: "delhi-metro-basics", title: "1. Master the Delhi Metro & Airport Express" },
      { id: "last-mile-rides", title: "2. Autos, E-Rickshaws & Ride Apps" },
      { id: "zone-planning", title: "3. Group Sightseeing by City Zone" },
      { id: "logistics-stats", title: "Delhi Transit Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "delhi-metro-basics",
        title: "Master the Delhi Metro (Your Fastest Lifeline)",
        badge: "Core Transit",
        items: [
          `Airport Express Line (Orange Line): Connects ${mapsLink("IGI Airport Terminal 3", "Indira Gandhi International Airport Terminal 3 New Delhi")} to ${mapsLink("New Delhi Railway Station", "New Delhi Railway Station Metro")} in about 20 minutes—far faster than highway cabs during traffic.`,
          "Smart Card or Mobile QR: Skip ticket counter lines by tapping a rechargeable Metro Smart Card, NCMC card, or buying instant QR tickets via WhatsApp, Paytm, or the official [DMRC Momentum 2.0](https://www.delhimetrorail.com) app.",
          "Tourist Card Option: Visiting heavily for 1–3 days? Buy a 1-day or 3-day Unlimited Tourist Smart Card at major stations for stress-free tapping.",
          "Women's Coach & Rules: The first coach in the moving direction is reserved exclusively for women. Keep bags ready for quick security scanning and avoid eating or photography inside platforms."
        ]
      },
      {
        type: "callout",
        calloutType: "tip",
        title: "TIME-SAVING RULE: Skip Rush-Hour Interchange Crowds",
        body: `Major hubs like ${mapsLink("Rajiv Chowk Metro", "Rajiv Chowk Metro Station New Delhi")} and ${mapsLink("Kashmere Gate Metro", "Kashmere Gate Metro Station New Delhi")} get very crowded between 8:30–10:30 AM and 5:30–8:00 PM on weekdays. Travel mid-morning or start early at 7:00 AM for empty seats and faster monument entry.`
      },
      {
        type: "bullet-list",
        id: "last-mile-rides",
        title: "Last-Mile Rides: Apps, Autos & E-Rickshaws",
        badge: "Short Hops",
        items: [
          "Uber, Ola & Rapido: Always easiest for fixed upfront fares in autos or AC cabs, especially late evening or from unfamiliar neighborhoods. Confirm the license plate before boarding.",
          `Shared E-Rickshaws: Great for tiny 1–2 km hops outside Metro exits (typically ₹10–₹20 per seat), especially around ${mapsLink("Chandni Chowk", "Chandni Chowk Old Delhi")}, ${mapsLink("Jama Masjid", "Jama Masjid Old Delhi")}, and ${mapsLink("Qutab Minar", "Qutab Minar Metro Station New Delhi")}.`,
          "Prepaid Auto & Taxi Booths: At railway stations and the airport, walk straight to the official Delhi Traffic Police prepaid counter rather than negotiating with drivers chasing you outside."
        ]
      },
      {
        type: "bullet-list",
        id: "zone-planning",
        title: "Smart 3-Zone Route Plan (Zero Zig-Zagging)",
        badge: "Efficient Routing",
        items: [
          `Day 1 — South Delhi (Yellow/Violet Line): Pair ${mapsLink("Qutub Minar", "Qutub Minar New Delhi")} → ${mapsLink("Lotus Temple", "Lotus Temple New Delhi")} → ${mapsLink("Humayun's Tomb", "Humayuns Tomb New Delhi")} → ${mapsLink("Lodhi Garden", "Lodhi Garden New Delhi")}.`,
          `Day 2 — Central Delhi (Blue/Yellow Line): Pair ${mapsLink("Gurudwara Bangla Sahib", "Gurudwara Bangla Sahib New Delhi")} → ${mapsLink("Connaught Place", "Connaught Place New Delhi")} → ${mapsLink("Agrasen ki Baoli", "Agrasen ki Baoli New Delhi")} → ${mapsLink("India Gate", "India Gate New Delhi")} at dusk.`,
          `Day 3 — Old & East Delhi: Morning at ${mapsLink("Red Fort", "Red Fort Delhi")}, ${mapsLink("Jama Masjid", "Jama Masjid Old Delhi")} & ${mapsLink("Chandni Chowk", "Chandni Chowk Old Delhi")}, then take the Blue Line straight to ${mapsLink("Swaminarayan Akshardham", "Swaminarayan Akshardham Temple New Delhi")} for late afternoon.`
        ]
      }
    ],
    quickStats: {
      estimatedBudget: "₹150 – ₹450 per day (Metro + short autos/e-rickshaws)",
      idealDuration: "15 – 40 min between most major monuments by Metro",
      bestMonths: "Year-round (AC Metro beats both May heat and December fog)",
      routeAccess: "Official [DMRC network](https://www.delhimetrorail.com) + Google Maps transit mode works reliably offline/online",
      keyGear: "Metro card or phone UPI for QR tickets, light cross-body bag for quick scans"
    },
    closingQuestion: "Do you prefer using the Metro for every hop or mixing in Uber autos for short evening rides?"
  },

  // 4: Things to Be Aware Of in Delhi
  {
    id: "things-to-be-aware-of-in-delhi",
    rootSlug: true,
    title: "Things to Be Aware Of in Delhi: Scams, Safety & Smart Tips",
    seoTitle: "Things to Be Aware Of in Delhi (Tips) | Lens & Latitude",
    tag: "Safety & Tips",
    read: "6 Min Read",
    date: CHECKED_DATE,
    img: "/assets/aistudio/delhi_bangla_sahib.jpg",
    excerpt:
      "Practical things every traveller should know before visiting Delhi—common tourist scams, weather & AQI months, shrine etiquette, and emergency numbers.",
    author: AUTHOR,
    authorRole: AUTHOR_ROLE,
    authorBio: AUTHOR_BIO,
    introSectionTitle: "Stay Confident, Safe & Comfortable in the Capital",
    introHook:
      "Delhi is warm, welcoming, and endlessly photogenic once you know a few street-smart ground rules. Keeping these simple precautions in mind helps you avoid tourist traps, dress comfortably at shrines, and handle extreme weather.",
    highlights: [
      "How to spot and politely walk past classic 'closed hotel / tourist office' auto and Connaught Place scams.",
      "Honest guidance on Delhi's winter smog (Nov–Jan), summer heat (May–Jun), and packing smart.",
      "Key shrine etiquette rules for Akshardham, Bangla Sahib, and Jama Masjid plus emergency numbers (112 & 1363)."
    ],
    tableOfContents: [
      { id: "scams-to-skip", title: "1. Common Scams to Watch Out For" },
      { id: "weather-and-aqi", title: "2. Weather, Heat & Air Quality Prep" },
      { id: "etiquette-and-safety", title: "3. Shrine Etiquette, Health & Emergency Numbers" },
      { id: "logistics-stats", title: "Delhi Awareness Quick Stats" }
    ],
    sections: [
      {
        type: "bullet-list",
        id: "scams-to-skip",
        title: "Common Tourist Scams (Simple Ways to Say No)",
        badge: "Street Smarts",
        items: [
          `The 'Your Hotel Is Closed / Street Is Blocked' Line: If an auto driver near ${mapsLink("New Delhi Railway Station", "New Delhi Railway Station")} claims your hotel burnt down or a festival closed the road, smile, check Google Maps yourself, and refuse a detour to a 'government tourist office.'`,
          `Unofficial 'Helpers' in ${mapsLink("Connaught Place", "Connaught Place New Delhi")}: Friendly strangers offering free directions or pointing at your shoe ('something fell on it') often lead to overpriced shops or shoe-cleaning charges. Keep walking politely.`,
          "Unmetered Ride Haggle: Confirm your fare upfront or use Uber, Ola, or official prepaid booths so price never jumps when you arrive.",
          "Monument Guides & Tickets: Buy entry tickets only at official ASI counters or online via the [official ASI portal](https://asi.nic.in). Agree on a clear total fee before starting any private guide tour."
        ]
      },
      {
        type: "callout",
        calloutType: "warning",
        title: "NO-PHONE RULE AT AKSHARDHAM",
        body: `Before entering ${mapsLink("Swaminarayan Akshardham Temple", "Swaminarayan Akshardham Temple New Delhi")}, note that mobile phones, cameras, smartwatches, power banks, and big bags are not permitted inside. Use the free guarded cloakroom counter and carry a small pouch for cash and spectacles.`
      },
      {
        type: "bullet-list",
        id: "weather-and-aqi",
        title: "Weather, Fog & Air Quality (Pick Your Window)",
        badge: "Seasonal Prep",
        items: [
          "November – Mid January (Winter Smog & Fog): Mornings can be chilly (6–10°C) with heavy fog that delays flights and trains. Check daily AQI and pack a well-fitted N95/KF94 mask if you are sensitive to dust or smoke.",
          "April – June (Peak Summer Heat): Midday temperatures regularly climb past 40°C. Sightsee from 6:30–10:30 AM, rest indoors at cafes or museums afternoon, and stay hydrated with sealed water and ORS.",
          "July – September (Monsoon Showers): Humidity rises and brief heavy rains cause waterlogging on main roads—keep waterproof sandals and a light umbrella handy."
        ]
      },
      {
        type: "bullet-list",
        id: "etiquette-and-safety",
        title: "Shrine Etiquette, Night Safety & Helplines",
        badge: "Respect & Safety",
        items: [
          `Dress Modestly at Religious Sites: Cover shoulders and knees at ${mapsLink("Gurudwara Bangla Sahib", "Gurudwara Bangla Sahib New Delhi")}, ${mapsLink("Akshardham", "Swaminarayan Akshardham Temple New Delhi")}, and ${mapsLink("Jama Masjid", "Jama Masjid Old Delhi")}. Cover your head inside Sikh gurudwaras (free scarves provided outside).`,
          `Crowded Market Awareness: Keep wallets and phones zipped in a front cross-body bag in busy spots like ${mapsLink("Chandni Chowk", "Chandni Chowk Old Delhi")}, ${mapsLink("Sarojini Nagar", "Sarojini Nagar Market New Delhi")}, and ${mapsLink("Rajiv Chowk Metro", "Rajiv Chowk Metro Station New Delhi")} exits.`,
          `Late-Night Commutes: Stick to well-lit main areas like ${mapsLink("Connaught Place", "Connaught Place New Delhi")}, ${mapsLink("Aerocity", "Aerocity New Delhi")}, or ${mapsLink("Khan Market", "Khan Market New Delhi")} after dark, share live location via Uber/WhatsApp when riding alone, and stay near metro corridors.`,
          "Save Key Emergency Numbers: Dial 112 for all-India police/medical emergencies and 1363 for the official 24×7 Incredible India Tourist Helpline."
        ]
      }
    ],
    quickStats: {
      estimatedBudget: "₹0 extra — smart awareness saves thousands on inflated fares & scams",
      idealDuration: "Read in 5 minutes before landing in Delhi",
      bestMonths: "October & February – March offer the cleanest skies and gentlest weather",
      routeAccess: "Verify routes on live Google Maps + stick to [DMRC Metro](https://www.delhimetrorail.com) & app rides",
      keyGear: "Cross-body zip bag, N95 mask (winter), light scarf, sealed water bottle"
    },
    closingQuestion: "Have you run into any unexpected street tips or surprises during a past trip to Delhi?"
  }
];
