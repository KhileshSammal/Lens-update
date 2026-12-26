export interface FoodItem {
  name: string;
  desc: string;
}

export interface PackingCategory {
  category: string;
  items: string;
}

export interface PlanningStep {
  timeframe: string;
  action: string;
}

export interface PremiumTravelResource {
  topFoods: FoodItem[];
  packingChecklist: PackingCategory[];
  planningChecklist: PlanningStep[];
  culturalEtiquette: string[];
  practicalTips: string[];
}

export const TRAVEL_RESOURCES_BY_POST: Record<string, PremiumTravelResource> = {
  // --------------------------------------------------------------------------
  // 1. PHUKET EXPEDITION
  // --------------------------------------------------------------------------
  "phuket-expedition-guide": {
    topFoods: [
      { name: "Tom Yum Goong", desc: "Spicy & sour lemongrass soup with jumbo Andaman prawns" },
      { name: "Moo Hong", desc: "Phuket's legendary braised sweet pork belly with star anise" },
      { name: "Pad Thai Boran", desc: "Traditional tamarind stir-fried noodles with crushed peanuts" },
      { name: "Mango Sticky Rice", desc: "Sweet warm coconut sticky rice with golden honey mango" },
      { name: "Roti with Thai Milk Tea", desc: "Crispy flaky flatbread with sweet condensed milk" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [TDAC confirmation](https://tdac.immigration.go.th) & visa/exemption check via [Thai Embassy New Delhi](https://newdelhi.thaiembassy.org/en/page/visa), travel insurance, digital boarding passes" },
      { category: "Clothing", items: "Lightweight linen shirts, UV-protective swimwear, modest temple attire (covered knees/shoulders)" },
      { category: "Footwear", items: "Breathable slip-on sandals, water shoes for boat landings, walking sneakers" },
      { category: "Weather & Sun", items: "Reef-safe sunscreen SPF 50+, polarized sunglasses, wide-brim sun hat, compact rain shell" },
      { category: "Tech & Gear", items: "15L waterproof dry bag, 20,000mAh power bank, waterproof phone pouch, Type A/B/C/O universal adapter" },
      { category: "Health", items: "Motion-sickness tablets (essential for speedboats), mosquito spray, electrolyte sachets" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book international flights to HKT and reserve central boutique stays in Old Phuket Town or Kata" },
      { timeframe: "6–8 weeks", action: "Verify passport validity and check live visa/exemption rules via [Thai Embassy New Delhi](https://newdelhi.thaiembassy.org/en/page/visa); submit free [TDAC](https://tdac.immigration.go.th) within 72 hours before arrival" },
      { timeframe: "1 month", action: "Reserve early morning private longtail boat to Phang Nga Bay or Phi Phi to beat tour crowds" },
      { timeframe: "2 weeks", action: "Download Grab and Bolt apps; purchase comprehensive travel insurance covering water activities" },
      { timeframe: "On arrival", action: "Activate 5G eSIM at Phuket Airport, withdraw Thai Baht cash for night markets, confirm hotel transfer" }
    ],
    culturalEtiquette: [
      "Perform the 'Wai' greeting (palms together at chest level with a slight bow) when greeted by locals or hotel hosts.",
      "Always dress modestly (shoulders, chest, and knees covered) when visiting temples such as Wat Chalong and Big Buddha.",
      "Remove your shoes before stepping into temples, traditional shops, massage spas, and Thai homes.",
      "Never touch anyone on top of their head or point the soles of your feet toward people or Buddha statues.",
      "Show absolute respect to depictions of the Thai Royal Family and sacred Buddhist relics."
    ],
    practicalTips: [
      "Use Bolt or InDrive instead of street tuk-tuks, which charge inflated flat tourist rates.",
      "Always carry cash (100, 500 THB notes) as street food stalls, boat charters, and night markets do not accept cards.",
      "Rent scooters only if you possess an International Driving Permit (IDP) with motorcycle endorsement and wear a helmet.",
      "Stay hydrated in high humidity by drinking bottled water and fresh coconut water readily available at street stands."
    ]
  },

  // --------------------------------------------------------------------------
  // 2. HANOI OLD QUARTER
  // --------------------------------------------------------------------------
  "hanoi-old-quarter-diaries": {
    topFoods: [
      { name: "Phở Bò Gia Truyền", desc: "Hanoi's soul-food aromatic beef noodle soup with slow-simmered bone broth" },
      { name: "Bún Chả", desc: "Charcoal-grilled pork patties and belly in warm dipping broth with rice vermicelli" },
      { name: "Bánh Mì 25", desc: "Warm crispy baguette loaded with liver pâté, pork roast, cucumber, and cilantro" },
      { name: "Cà Phê Trứng (Egg Coffee)", desc: "Creamy whipped egg yolk custard over robust Robusta dark coffee at Cafe Giảng" },
      { name: "Chả Cá Lã Vọng", desc: "Sizzling turmeric catfish fillet pan-fried with heaps of fresh dill and spring onions" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), printed Vietnam 90-day e-Visa PDF, return flight proof" },
      { category: "Clothing", items: "Breathable cotton layers, light linen pants, light sweater/jacket (Hanoi winter/evenings)" },
      { category: "Footwear", items: "Cushioned walking sneakers for cracked Old Quarter sidewalks, slip-on shoes" },
      { category: "Weather & Sun", items: "Compact travel umbrella, UV sunglasses, light rain jacket for sudden drizzle" },
      { category: "Tech & Gear", items: "Cross-body anti-theft sling bag, 10,000mAh power bank, Type A/C universal power adapter" },
      { category: "Health", items: "Activated charcoal, probiotics, insect repellent, eye drops for city dust" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book boutique heritage hotel inside Hanoi's French Quarter or Old Quarter near Hoan Kiem Lake" },
      { timeframe: "6–8 weeks", action: "Apply for Vietnam e-Visa via the official immigration website and double-check passport name match" },
      { timeframe: "1 month", action: "Book a guided evening street food walking tour with a local culinary insider" },
      { timeframe: "2 weeks", action: "Install Grab app and download offline Google Maps and Google Translate Vietnamese language pack" },
      { timeframe: "On arrival", action: "Pick up Viettel 4G/5G eSIM at Noi Bai Airport (HAN); withdraw Vietnamese Dong (VND) from VPBank/Techcombank ATMs" }
    ],
    culturalEtiquette: [
      "Use both hands when handing or receiving cash, business cards, tea, or food items as a sign of respect.",
      "Dress conservatively with covered shoulders and knees when visiting Tran Quoc Pagoda, Temple of Literature, and Ho Chi Minh Mausoleum.",
      "Never leave your chopsticks stuck vertically upright in a rice bowl, as this resembles incense sticks for the deceased.",
      "Remove your shoes before entering Vietnamese homes, temple prayer halls, and traditional homestays.",
      "Speak in a calm, moderate tone in public and avoid public displays of anger or frustration."
    ],
    practicalTips: [
      "Cross Hanoi's busy motor-scooter streets at a steady, predictable walking pace without stopping suddenly; drivers will flow around you.",
      "Order a GrabBike or GrabCar for transparent metered fares and avoid haggling with unmetered street taxis.",
      "Look for eateries crowded with locals sitting on tiny low plastic stools—that is where the freshest food is served.",
      "Keep small Vietnamese Dong banknotes (10,000, 20,000, 50,000 VND) accessible in your pocket for swift street purchases."
    ]
  },

  // --------------------------------------------------------------------------
  // 3. RISHIKESH SPIRITUAL HAVEN
  // --------------------------------------------------------------------------
  "rishikesh-spiritual-haven": {
    topFoods: [
      { name: "Garhwali Pahadi Thali", desc: "Aloo ke Gutke, Mandua Roti, Gahat Dal, and homemade mountain radish raita" },
      { name: "Parmarth Ganga Chai", desc: "Freshly brewed ginger-cardamom masala chai with crushed tulsi leaves" },
      { name: "Chotiwala Traditional Thali", desc: "Iconic North Indian feast with slow-cooked Dal Makhani, Paneer, and hot rotis" },
      { name: "Ayurvedic Kitchari Bowl", desc: "Healing mung dal and rice porridge cooked with digestive cumin, turmeric, and ghee" },
      { name: "Organic Wood-Fired Pizza", desc: "Artisan sourdough pizza crafted at Tapovan's Bohemian riverside cafes" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Government ID / Passport, train/flight confirmations to Dehradun (DED), emergency contact info" },
      { category: "Clothing", items: "Loose cotton kurtas, linen yoga pants, light wool shawl for cool ghat mornings, modest temple attire" },
      { category: "Footwear", items: "Slip-on walking sandals (easy to take off outside temples and ghats), sturdy trail shoes" },
      { category: "Weather & Sun", items: "Sun hat, polarized sunglasses for intense river glare, light sweater for October-March evenings" },
      { category: "Tech & Gear", items: "Waterproof dry bag for river rafting, compact headlamp, reusable steel water bottle" },
      { category: "Health", items: "Ayurvedic mosquito repellent, digestive enzymes, altitude/motion sickness meds for mountain drives" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Reserve authentic Ashram retreat (Parmarth Niketan / Anand Prakash) or Tapovan riverside boutique stay" },
      { timeframe: "6–8 weeks", action: "Book Vande Bharat / Shatabdi Express train tickets from New Delhi to Haridwar/Dehradun" },
      { timeframe: "1 month", action: "Book licensed Grade III+ white-water rafting permit (Shivpuri to Muni Ki Reti) and yoga masterclasses" },
      { timeframe: "2 weeks", action: "Prepare comfortable modest clothing and plan timings for Parmarth Niketan and Triveni Ghat Ganga Aarti" },
      { timeframe: "On arrival", action: "Take electric rickshaw to Ram Jhula, confirm walking routes across the suspension bridges" }
    ],
    culturalEtiquette: [
      "Rishikesh is a strictly vegetarian and alcohol-free holy municipality—respect the sacred food and lifestyle laws.",
      "Always remove your footwear before stepping onto the sacred stone steps of the river ghats and ashrams.",
      "Dress respectfully with shoulders, chest, and legs covered when exploring ghats, ashrams, and temple markets.",
      "Do not photograph cremations, solemn Hindu funeral rites, or deep meditators without explicit permission.",
      "Treat the sacred river Ganga with veneration—avoid littering, plastic usage, or using chemical soaps directly in the stream."
    ],
    practicalTips: [
      "Beware of mischievous rhesus macaque monkeys around Ram Jhula and Lakshman Jhula—keep food, sunglasses, and phones tucked in bags.",
      "Arrive at least 45 minutes prior to sunset at Triveni Ghat or Parmarth Niketan to secure peaceful front-row seating for Ganga Aarti.",
      "Use shared electric autos (Vikrams) for budget travel between Tapovan, Lakshman Jhula, and Rishikesh Main Town.",
      "Carry sufficient cash as small riverside cafes and boatmen may experience intermittent digital payment connectivity."
    ]
  },

  // --------------------------------------------------------------------------
  // 4. MOBILE PHOTOGRAPHY / IPHONE MASTERCLASS
  // --------------------------------------------------------------------------
  "mobile-photography-masterclass": {
    topFoods: [
      { name: "Field Drip Coffee", desc: "Fresh pour-over single-origin roast brewed before dawn for sunrise photography" },
      { name: "High-Protein Trail Mix", desc: "Raw almonds, roasted pumpkin seeds, goji berries, and dark chocolate chunks" },
      { name: "Electrolyte Hydration Flask", desc: "Filtered water infused with Himalayan pink salt, lime, and raw honey" },
      { name: "Street Food Bites", desc: "Quick local savory dumplings and flatbreads that sustain long walking photo safaris" },
      { name: "Artisan Dark Chocolate", desc: "75% cacao bar for rapid sustained energy during blue-hour cityscape shoots" }
    ],
    packingChecklist: [
      { category: "Camera Gear", items: "iPhone 16/17 Pro with ProRAW enabled, magnetic ND & CPL clip-on filters, microfiber cloths" },
      { category: "Mounts & Tripods", items: "Ultra-compact carbon fiber travel tripod, MagSafe phone clamp mount, bluetooth remote shutter" },
      { category: "Power & Cables", items: "20,000mAh PD fast-charging power bank, braided USB-C cables, compact GaN wall charger" },
      { category: "Storage & Backup", items: "1TB rugged external SSD (e.g. SanDisk Extreme), USB-C dual flash drive, cloud backup access" },
      { category: "Field Protection", items: "Waterproof hard-shell pouch, weather-sealed camera sling, silicone phone bumper case" },
      { category: "Post-Processing", items: "iPad / Mac with Lightroom Mobile, RAW power presets, calibrated screen brightness" }
    ],
    planningChecklist: [
      { timeframe: "1 month out", action: "Audit iPhone storage and offload non-essential media to free up at least 60GB for ProRAW and ProRes logs" },
      { timeframe: "2 weeks", action: "Use SunCalc and PhotoPills to map exact golden hour, blue hour, and celestial alignment coordinates" },
      { timeframe: "1 week", action: "Calibrate Lightroom presets, clean lens elements thoroughly, and inspect cable connectors" },
      { timeframe: "24 hours before", action: "Fully charge power banks, enable Gridlines + Level in camera settings, lock 4K 24fps video profile" },
      { timeframe: "On location", action: "Lock focus and exposure manually; shoot in 48MP RAW during optimum soft natural lighting" }
    ],
    culturalEtiquette: [
      "Always ask for friendly permission with a warm smile before taking close-up portraits of locals, artisans, or street vendors.",
      "Show genuine respect at historical monuments, sacred shrines, and memorial sites by refraining from intrusive posing.",
      "Never use flash photography inside ancient temples, cave grottos, or heritage museums where delicate frescoes exist.",
      "If a subject declines to be photographed, politely put your camera away and offer a grateful nod.",
      "Share your photographs with subjects on screen or via social media/email whenever they express curiosity."
    ],
    practicalTips: [
      "Wipe your smartphone lens with a microfiber cloth every single time before taking a shot—finger oils ruin contrast and create flaring.",
      "Use the 2x or 3x/5x optical telephoto lens instead of pinch-to-zoom to preserve genuine optical resolution and compress backgrounds.",
      "Underexpose your frame slightly (tap and slide down the sun icon) to protect bright skies and highlight details from clipping.",
      "Wake up 45 minutes before sunrise to capture empty streets and surreal blue-hour tones without crowds."
    ]
  },

  // --------------------------------------------------------------------------
  // 5. PATAL BHUVANESHWAR CAVE SECRETS
  // --------------------------------------------------------------------------
  "patal-bhuvneswar-cave-secrets": {
    topFoods: [
      { name: "Bhatt ki Churkani", desc: "Rich Kumaoni black soybean curry slow-simmered in an iron kadhai with whole spices" },
      { name: "Bal Mithai", desc: "Iconic Almora roasted condensed milk fudge coated in crunchy sugar globules" },
      { name: "Singori", desc: "Sweet thickened milk delicacy wrapped in aromatic indigenous Malu leaves" },
      { name: "Gahat (Kulath) ke Paranthe", desc: "Crispy griddled flatbreads stuffed with spiced horse gram lentils" },
      { name: "Pahadi Ginger Masala Chai", desc: "Robust hill tea spiced with crushed fresh ginger, bay leaf, and cardamom" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Valid Government photo ID (Aadhaar / Passport), KMVN booking voucher, cash reserves" },
      { category: "Clothing", items: "Fleece jacket, thermal inner wear (for crisp mornings), comfortable stretch pants for cave climbing" },
      { category: "Footwear", items: "High-traction trail shoes with deep rubber lugs (rock surfaces outside can be slick), clean socks" },
      { category: "Cave Gear", items: "Hands-free compact headlamp (for dark approach trails), soft microfiber cloth, knee support sleeve" },
      { category: "Weather & Sun", items: "Warm woolen beanie, compact windbreaker jacket, UV protection sunglasses for ridge views" },
      { category: "Health", items: "Asthma inhaler (if prone to tight spaces), glucose energy tablets, basic first-aid kit" }
    ],
    planningChecklist: [
      { timeframe: "2 months out", action: "Reserve accommodation at KMVN Tourist Rest House Patal Bhuvaneshwar or nearby Gangolihat" },
      { timeframe: "1 month", action: "Arrange mountain transit from Kathgodam railway station—hire an experienced hill cab or reserve a mountain touring bike from [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) located at Kathgodam" },
      { timeframe: "2 weeks", action: "Monitor Himalayan weather forecasts and road condition advisories along the Almora-Berinag route" },
      { timeframe: "1 day before", action: "Hydrate well and rest to acclimatize to high Himalayan ridge elevation (1,350m)" },
      { timeframe: "On arrival", action: "Arrive at temple gate by 8:00 AM to secure early entrance token and avoid mid-day queues" }
    ],
    culturalEtiquette: [
      "Remove all leather belts, shoes, wallets, and bags at the designated locker counter before entering the sacred cave complex.",
      "Maintain quiet, solemn reverence inside the subterranean sanctum—chanting and prayers should be peaceful.",
      "Follow the instructions of the official temple priest (Pujari) who guides pilgrims through the ancient limestone chamber.",
      "Photography and video recording inside the underground inner cave sanctum are strictly prohibited.",
      "Assist fellow elderly or nervous travelers along the steep iron chain descent into the cave."
    ],
    practicalTips: [
      "The descent involves holding heavy iron chains through a narrow 80-foot rock crevice—wear flexible, non-restrictive clothing.",
      "Motorcycle road-trippers tackling the scenic Kathgodam-Almora-Gangolihat highway should secure well-serviced machines with good hill climbing torque from credible providers like [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) at Kathgodam before climbing into high Kumaon passes.",
      "Travelers with severe claustrophobia, heart conditions, or advanced respiratory ailments should evaluate the steep descent carefully.",
      "Cash is king in Gangolihat and Berinag; mountain ATMs frequently run out of bills or face power outages.",
      "Avoid visiting during peak monsoon months (July to August) when heavy rains cause landslides on Kumaon mountain roads."
    ]
  },

  // --------------------------------------------------------------------------
  // 6. SLOW TRAVEL PHILOSOPHY
  // --------------------------------------------------------------------------
  "slow-travel-philosophy": {
    topFoods: [
      { name: "Farm-to-Table Seasonal Stew", desc: "Slow-simmered regional vegetables and heritage grains sourced from local growers" },
      { name: "Neighborhood Baker's Sourdough", desc: "Fresh wood-fired sourdough loaf enjoyed with artisan regional cheeses" },
      { name: "Morning Market Fresh Produce", desc: "Sun-ripened orchard fruits, heirloom tomatoes, and freshly pressed cold olive oils" },
      { name: "Home-Cooked Regional Staples", desc: "Dishes prepared in your apartment kitchenette using morning market purchases" },
      { name: "Corner Cafe Espresso & Pastry", desc: "Daily espresso enjoyed while observing the authentic waking rhythm of local residents" }
    ],
    packingChecklist: [
      { category: "Luggage", items: "Single carry-on backpack (30-35L capacity) with compression cubes to ensure total mobility" },
      { category: "Wardrobe", items: "7-piece versatile capsule wardrobe in neutral shades (merino wool, linen, and breathable cotton)" },
      { category: "Footwear", items: "One pair of premium ergonomic walking shoes, one pair of versatile minimalist slip-on loafers" },
      { category: "Mindfulness & Notes", items: "Hardbound travel journal, fountain/gel ink pen, lightweight Kindle/e-reader" },
      { category: "Eco Essentials", items: "Reusable insulated water bottle, compact canvas grocery tote bag, stainless steel cutlery set" },
      { category: "Tech & Work", items: "Lightweight laptop, universal international adapter, noise-cancelling wireless earbuds" }
    ],
    planningChecklist: [
      { timeframe: "2 months out", action: "Select a single residential neighborhood to base yourself in for 2 to 4 weeks rather than moving every 2 days" },
      { timeframe: "6 weeks", action: "Book a serviced apartment or heritage home equipped with a full kitchen and laundry facilities" },
      { timeframe: "1 month", action: "Research local cultural libraries, community botanical gardens, and neighborhood artisan workshops" },
      { timeframe: "2 weeks", action: "Leave at least 40% of your weekly schedule completely open with zero fixed sightseeing bookings" },
      { timeframe: "On arrival", action: "Unpack completely into closet wardrobes; establish your favorite local grocer and morning coffee shop" }
    ],
    culturalEtiquette: [
      "Learn 10 to 15 core phrases in the local language (greetings, thank you, please, numbers, how much) and use them daily.",
      "Support small family-owned independent vendors, bakeries, and farmers markets rather than multinational tourist chains.",
      "Respect local siesta and rest hours—observe when neighborhood shops close for family meals and lower your volume.",
      "Engage in courteous, patient conversations with shopkeepers and neighbors without rushing transactions.",
      "Leave every natural space, neighborhood trail, and public park cleaner than you found it."
    ],
    practicalTips: [
      "Dedicate at least two days every week as 'Zero-Agenda Days'—walk with no map and turn down intriguing alleyways.",
      "Use public commuter transit (trams, subways, suburban trains, bicycles) to experience the city like a resident.",
      "Shop at morning wet markets between 7:00 AM and 9:00 AM for the freshest seasonal ingredients and vibrant local banter.",
      "Prioritize depth of connection over breadth of sightseeing—spending 10 days in one village creates lifelong memories."
    ]
  },

  // --------------------------------------------------------------------------
  // 7. MALAYSIA EXPEDITION 2025
  // --------------------------------------------------------------------------
  "malaysia-expedition-2025": {
    topFoods: [
      { name: "Nasi Lemak Sambal Sotong", desc: "Fragrant coconut rice with spicy squid sambal, crispy anchovies, and roasted peanuts" },
      { name: "Penang Char Kway Teow", desc: "Wok-hei infused flat rice noodles stir-fried with juicy prawns, cockles, and duck egg" },
      { name: "Roti Canai with Dhal & Curry", desc: "Crispy, flaky stretched flatbread served with savory lentil dhal and fish curry" },
      { name: "Penang Asam Laksa", desc: "Tangy, spicy tamarind fish broth loaded with thick rice noodles, fresh mint, and ginger flower" },
      { name: "Cendol with Gula Melaka", desc: "Shaved ice dessert with green pandan jelly ribbons, coconut milk, and rich palm sugar" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), submitted Malaysia Digital Arrival Card (MDAC) confirmation, return ticket" },
      { category: "Clothing", items: "Breathable ultra-light cotton/linen clothes, modest attire for mosques and temples (covered knees/shoulders)" },
      { category: "Footwear", items: "Comfortable cushioned sneakers for walking George Town, slip-on shoes for quick temple entry" },
      { category: "Weather & Rain", items: "Compact pocket umbrella (equatorial afternoon showers), UV sunglasses, cooling face mist" },
      { category: "Tech & Gear", items: "Universal Type G (UK 3-pin) power adapter, 20,000mAh power bank, portable neck fan" },
      { category: "Health", items: "Mosquito repellent with DEET/Picaridin, hydration electrolyte packs, digestive probiotics" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book direct flights to Kuala Lumpur (KUL) and reserve heritage boutique stays in George Town, Penang" },
      { timeframe: "6 weeks", action: "Check passport expiry and fill the online MDAC (Malaysia Digital Arrival Card) within 3 days before travel" },
      { timeframe: "1 month", action: "Book ETS (Electric Train Service) Platinum tickets from KL Sentral to Butterworth (Penang)" },
      { timeframe: "2 weeks", action: "Install Grab and Touch 'n Go eWallet apps; download offline maps for KL and Penang" },
      { timeframe: "On arrival", action: "Pick up a Maxis/Celcom 5G SIM at KLIA terminal, withdraw Malaysian Ringgit (MYR) from Maybank ATM" }
    ],
    culturalEtiquette: [
      "Always use your right hand when eating, giving, or receiving items; the left hand is considered impolite in traditional customs.",
      "Remove your shoes before entering mosques, Chinese Buddhist temples, Hindu shrines, and Malaysian private residences.",
      "Dress conservatively when visiting the National Mosque (Masjid Negara) or Batu Caves—free robes/sarongs are provided at main gates.",
      "Respect multicultural norms (Malay, Chinese, Indian, Indigenous)—avoid touching people on the head or public arguments.",
      "When pointing to objects or directions, use your right thumb with the four fingers folded rather than an index finger."
    ],
    practicalTips: [
      "Use Grab for all taxi rides—fares are locked upfront, highly affordable, and eliminate haggling with street cab drivers.",
      "Ride the modern KL Monorail, LRT, and MRT lines for swift navigation through Kuala Lumpur during peak rush hours.",
      "Explore George Town's iconic street art murals between 7:30 AM and 9:30 AM before tropical heat and tour buses arrive.",
      "Tap water in Malaysia is generally not recommended for direct drinking; stick to filtered, boiled, or bottled mineral water."
    ]
  },

  // --------------------------------------------------------------------------
  // 8. AMRITSAR GRACE 2025
  // --------------------------------------------------------------------------
  "amritsar-grace-2025": {
    topFoods: [
      { name: "Amritsari Kulcha with Chole", desc: "Crispy tandoor-baked layered bread stuffed with spiced potatoes and smothered in desi ghee" },
      { name: "Guru ka Langar (Golden Temple)", desc: "Blessed community meal of slow-cooked Kali Dal, warm rotis, fragrant kheer, and fresh water" },
      { name: "Ahuja / Gian Di Lassi", desc: "Thick, creamy churned sweet yoghurt lassi crowned with a thick dollop of fresh malai" },
      { name: "Makki di Roti & Sarson da Saag", desc: "Traditional winter mustard greens simmered for hours, served with maize flatbread and white butter" },
      { name: "Beera Roasted Chicken", desc: "Tender, whole-roasted spiced chicken served with mint chutney and fresh roomali roti" }
    ],
    packingChecklist: [
      { category: "Head Coverings", items: "2-3 clean headscarves, bandanas, or rumaals (mandatory head covering inside Golden Temple)" },
      { category: "Clothing", items: "Modest cotton kurtas, salwar suits, or long trousers; warm shawl/fleece jacket (Nov-Feb nights)" },
      { category: "Footwear", items: "Slip-on sandals or loafers that can be easily deposited and retrieved at the Golden Temple shoe counters" },
      { category: "Personal Care", items: "Wet wipes, hand sanitizer, lip balm (for dry Punjab breezes), compact herbal throat lozenges" },
      { category: "Tech & Photo", items: "Smartphone with telephoto lens (iPhone 16 Pro), power bank, charging cable" },
      { category: "Health", items: "Digestive enzymes, motion sickness tablets (for highway trips to Wagah Border), basic first-aid" }
    ],
    planningChecklist: [
      { timeframe: "2 months out", action: "Book a heritage boutique stay within walking distance of the Golden Temple complex or Heritage Street" },
      { timeframe: "1 month", action: "Book Vande Bharat / Shatabdi Express train tickets from New Delhi to Amritsar Junction (ASR)" },
      { timeframe: "2 weeks", action: "Reserve private taxi for the Wagah-Attari Border Retreat Ceremony; arrive at stadium by 3:00 PM" },
      { timeframe: "1 day before", action: "Plan a two-visit strategy: 4:00 AM for the Palki Sahib ceremony and 8:30 PM for illuminated night reflections" },
      { timeframe: "On arrival", action: "Take an e-rickshaw directly to the pedestrian Heritage Walk; deposit heavy bags at hotel" }
    ],
    culturalEtiquette: [
      "Keep your head covered at all times inside the Sri Harmandir Sahib (Golden Temple) complex; bandanas are available at the entrance.",
      "Wash your feet in the shallow purifying water channel (charan amrit) before stepping onto the sacred marble parikrama.",
      "Smoking, tobacco, alcohol, chewing gum, and non-vegetarian food are strictly prohibited in the entire heritage precinct.",
      "Dress with utmost modesty—ensure legs, shoulders, and chest are fully covered with loose traditional or modest western attire.",
      "Sit cross-legged on the floor in straight rows during Guru ka Langar; accept the sanctified Karah Parshad with both hands cupped."
    ],
    practicalTips: [
      "Experience the Golden Temple at 4:00 AM during the divine Palki Sahib ceremony for serene, soul-stirring spiritual ambiance.",
      "Volunteer for 30 minutes in the Langar community kitchen (rolling rotis, washing dishes, or serving dal) for a humbling experience.",
      "Head to Kulcha Land, Pehalwan Kulcha, or Bhai Kulwant Singh Kulchian before 11:00 AM before daily fresh batches sell out.",
      "At the Wagah Border Ceremony, foreign passport holders and VIP ticket holders have dedicated express seating rows on the right."
    ]
  },

  // --------------------------------------------------------------------------
  // 9. KERALA BACKWATERS 2025
  // --------------------------------------------------------------------------
  "kerala-backwaters-2025": {
    topFoods: [
      { name: "Kerala Sadhya on Banana Leaf", desc: "Grand vegetarian banquet of 24+ dishes including Avial, Sambar, Pachadi, and Payasam" },
      { name: "Karimeen Pollichathu", desc: "Fresh pearl spot fish marinated in spicy shallot paste, wrapped in banana leaf and grilled" },
      { name: "Appam with Vegetable / Chicken Stew", desc: "Lacy, bowl-shaped fermented rice pancakes served with mild coconut milk stew" },
      { name: "Malabar Parotta with Beef / Paneer Roast", desc: "Flaky, layered griddled flatbread paired with rich caramelized onion gravy" },
      { name: "Tender Coconut Elaneer Payasam", desc: "Delicate warm dessert made with fresh coconut pulp, condensed milk, and crushed cardamom" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Valid photo ID/Passport, houseboat booking voucher, tea estate tour confirmations" },
      { category: "Clothing", items: "Lightweight, breathable linen and cotton clothing; light cardigan for cool Munnar mountain nights" },
      { category: "Footwear", items: "Non-slip boat sandals with good grip, slip-on shoes for temples, walking sneakers for tea garden trails" },
      { category: "Weather & Sun", items: "Compact umbrella or rain poncho (frequent coastal and mountain mist), polarized sunglasses" },
      { category: "Tech & Gear", items: "Binoculars for backwater birdwatching, waterproof pouch for phones/cameras, 20,000mAh power bank" },
      { category: "Health", items: "High-efficacy mosquito repellent lotion, motion-sickness meds for winding Munnar ghat roads, sunscreen" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book a government-licensed private Alleppey houseboat (Kettuvallam) with a dedicated chef and AC" },
      { timeframe: "2 months", action: "Reserve a heritage tea plantation bungalow in Munnar and boutique homestay in Fort Kochi" },
      { timeframe: "1 month", action: "Hire a reputable private chauffeured AC cab for the full Kochi -> Munnar -> Thekkady -> Alleppey circuit" },
      { timeframe: "2 weeks", action: "Book tickets for Kathakali dance and Kalaripayattu martial arts performances in Fort Kochi" },
      { timeframe: "On arrival", action: "Coordinate pickup at Cochin International Airport (COK); buy authentic Malabar spices in Mattancherry" }
    ],
    culturalEtiquette: [
      "Traditional Kerala Hindu temples follow strict dress codes (men may be asked to remove shirts and wear a mundu/dhoti).",
      "Greet locals with 'Namaskaram' (palms pressed together at chest level) to acknowledge elders and community members warmly.",
      "Remove your shoes before entering homes, homestays, ayurvedic centers, and temple premises.",
      "Eat traditional Sadhya using your right hand fingertips—it is culturally customary and connects you to the culinary texture.",
      "Treat local village communities along the canals respectfully; avoid photographing private bathing ghats without permission."
    ],
    practicalTips: [
      "Opt for an early morning 6:30 AM country canoe ride through narrow village canals where large houseboats cannot navigate.",
      "Ensure your houseboat has a 24-hour generator for uninterrupted air conditioning during warm, humid afternoon cruises.",
      "Purchase whole spices (cardamom, black pepper, cinnamon, nutmeg) from registered Spices Board outlets in Kumily/Thekkady.",
      "Carry cash for small village purchases, tender coconut water, and tips for your houseboat captain and personal chef."
    ]
  },

  // --------------------------------------------------------------------------
  // 10. GOA VIBRANCE 2025
  // --------------------------------------------------------------------------
  "goa-vibrance-2025": {
    topFoods: [
      { name: "Goan Fish Curry Thali", desc: "Kingfish simmered in spicy, tangy coconut kokum gravy served with rice, kismoor, and sol kadi" },
      { name: "Pork / Mushroom Vindaloo", desc: "Traditional Indo-Portuguese spicy braised curry with toddy vinegar, garlic, and red Kashmiri chilies" },
      { name: "Bebinca", desc: "Rich seven-layered traditional Goan dessert baked with coconut milk, egg yolks, and nutmeg" },
      { name: "Poee with Goan Sausage (Chorizo)", desc: "Warm crusty Goan wheat bread stuffed with spicy, smoky cured pork sausage" },
      { name: "Rava Fried Kingfish / Prawns", desc: "Crispy semolina-crusted coastal seafood fried to golden perfection with lemon" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Valid Driving License (mandatory for self-drive cars/scooters), government ID, hotel confirmations" },
      { category: "Clothing", items: "Resort wear, linen shirts, cotton shorts, modest shirts/dresses for historic Old Goa churches" },
      { category: "Footwear", items: "Waterproof flip-flops for beaches, canvas walking shoes for cobblestone heritage walks in Fontainhas" },
      { category: "Beach & Sun", items: "Reef-safe sunscreen SPF 50+, UV sunglasses, beach towel, waterproof phone dry bag" },
      { category: "Tech & Gear", items: "Action camera/GoPro for water sports, portable bluetooth speaker (for private balconies), power bank" },
      { category: "Health", items: "Mosquito repellent, electrolyte hydration tablets, liver detox supplements, aloe vera after-sun gel" }
    ],
    planningChecklist: [
      { timeframe: "2 months out", action: "Book boutique Portuguese heritage stay in Fontainhas (Panaji) or tranquil beachfront villa in South Goa" },
      { timeframe: "1 month", action: "Reserve tables at celebrated heritage culinary spots (Mum's Kitchen, Gunpowder, Martin's Corner, Cavatina)" },
      { timeframe: "2 weeks", action: "Arrange reliable self-drive car or scooter rental from a licensed commercial operator (verify yellow-on-black commercial plates and insurance)" },
      { timeframe: "1 week", action: "Download GoaMiles app for regulated taxi services; plan morning walks through Old Goa churches" },
      { timeframe: "On arrival", action: "Coordinate car pickup at Mopa (GOX) or Dabolim (GOI) airport; confirm Goa two-wheeler license, helmet, and commercial rental documents" }
    ],
    culturalEtiquette: [
      "Wear swimsuits and bikini wear strictly on beaches and pool decks—cover up with shirts/dresses when walking through towns and markets.",
      "Dress conservatively (no bare shoulders or short beachwear) when entering Basilica of Bom Jesus, Se Cathedral, and local temples.",
      "Do not litter on beaches or dunes—carry all plastic bottles, cans, and cigarette butts to designated public dustbins.",
      "Respect local Goan 'Susegad' lifestyle—afternoon hours (1:00 PM to 4:00 PM) are quiet rest periods for many heritage stores.",
      "Drive responsibly and never drink and drive; Goa enforces strict traffic police checkpoints with breathalyzers."
    ],
    practicalTips: [
      "Split your trip: stay 2 days in North Goa (Anjuna/Assagao) for food and energy, then 3 days in South Goa (Agonda/Palolem) for serene peace.",
      "Explore the Latin Quarter of Fontainhas at 7:30 AM for breathtaking photography of pastel heritage homes before cars clog the lanes.",
      "Only rent self-drive scooters or cars carrying legal yellow-on-black commercial plates alongside a valid license and helmet (private white-plate rentals are illegal in Goa).",
      "Avoid beach touts selling overpriced counterfeit water sports; book directly with certified operators on Calangute, Baga, or Grand Island."
    ]
  },

  // --------------------------------------------------------------------------
  // 11. VIETNAM SECRETS 2025
  // --------------------------------------------------------------------------
  "vietnam-secrets-2025": {
    topFoods: [
      { name: "Phở Bò Hà Nội", desc: "Simmered beef brisket noodle soup with aromatic cinnamon, star anise, and fresh green onions" },
      { name: "Bánh Mì Thịt Nướng", desc: "Warm crusty French baguette filled with lemongrass grilled pork, pâté, pickled daikon, and chili" },
      { name: "Cao Lầu (Hội An)", desc: "Chewy thick noodles infused with wood ash lye, sliced char siu pork, crispy croutons, and fresh greens" },
      { name: "Bánh Xèo", desc: "Crispy turmeric-yellow rice flour crepe stuffed with shrimp, pork, and bean sprouts, wrapped in mustard greens" },
      { name: "Cà Phê Muối (Salt Coffee)", desc: "Hue's velvety salted cream foam poured over rich Vietnamese dark drip coffee" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), printed Vietnam e-Visa PDF, return air ticket, copy of passport photo page" },
      { category: "Clothing", items: "Lightweight quick-dry linen shirts, loose trousers for temples, light rain jacket, swimwear for Halong Bay" },
      { category: "Footwear", items: "Comfortable walking shoes, slip-on sandals for temples, water shoes for Ninh Binh boat tours" },
      { category: "Weather & Sun", items: "Reef-safe sunscreen SPF 50+, wide-brim sun hat, UV polarized sunglasses, compact umbrella" },
      { category: "Tech & Gear", items: "Type A/C universal power adapter, 20,000mAh power bank, 10L dry bag for boat tours, phone strap" },
      { category: "Health", items: "Activated charcoal, doctor-advised motion-sickness tablets in original strips (for Ha Long cruise & sleeper trains), mosquito spray" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book 2D1N Lan Ha / Ha Long Bay luxury cruise, and reserve domestic flights (HCMC -> Da Nang -> Hanoi)" },
      { timeframe: "6–8 weeks", action: "Apply for Vietnam 90-day multi-entry e-Visa through the official [Vietnam Immigration portal](https://evisa.gov.vn/)" },
      { timeframe: "1 month", action: "Book private day excursion to Trang An / Tam Coc in Ninh Binh and custom tailoring in Hoi An" },
      { timeframe: "2 weeks", action: "Download [Grab](https://www.grab.com), Google Translate (Vietnamese offline), and [12Go Asia](https://12go.asia) for bus/train booking verification" },
      { timeframe: "On arrival", action: "Activate [Viettel](https://vietteltelecom.vn) 4G/5G SIM/eSIM at Tan Son Nhat (SGN) or Noi Bai (HAN) Airport; withdraw VND cash" }
    ],
    culturalEtiquette: [
      "Always remove your footwear before entering Vietnamese homes, pagoda sanctums, and traditional tatami-style restaurants.",
      "Dress with modest restraint when visiting historical monuments (Ho Chi Minh Mausoleum, Hue Imperial Citadel, Tran Quoc Pagoda).",
      "Hand and receive cash, credit cards, drinks, and food with both hands as an authentic gesture of courtesy.",
      "Do not touch someone on the head or point your feet toward people or sacred statues.",
      "Bargain with a friendly smile at local night markets; accept final agreed prices graciously."
    ],
    practicalTips: [
      "Use [Grab](https://www.grab.com) or licensed metered taxis instead of self-riding motorbikes (Vietnam requires an accepted 1968-Convention motorcycle IDP/local license, making tourist scooter rentals uninsured and illegal for most visitors).",
      "Always carry cash in small denominations (10k, 20k, 50k, 100k VND)—street vendors, boat rowers, and coffee shops do not take cards.",
      "When crossing busy scooter-filled intersections in Hanoi or Saigon, maintain a steady, predictable forward pace.",
      "Try local coffee varieties: Egg Coffee (Hanoi), Salt Coffee (Hue), and Coconut Coffee (Cộng Cà Phê across major cities)."
    ]
  },

  // --------------------------------------------------------------------------
  // 12. NAINITAL HEIGHTS 2025
  // --------------------------------------------------------------------------
  "nainital-heights-2025": {
    topFoods: [
      { name: "Kumaoni Aloo ke Gutke", desc: "Spiced mountain potatoes stir-fried with fragrant jamboo herb, served with fresh green chutney" },
      { name: "Ras-Bhaat", desc: "Nutritious slow-simmered mixed organic lentil soup served over steaming fragrant hill rice" },
      { name: "Tibetan Steamed Momos & Thukpa", desc: "Juicy steamed dumplings and piping-hot noodle soup served along the Tibetan Market" },
      { name: "Singori Sweet", desc: "Rich condensed milk sweet subtly flavored with cardamom and wrapped in fresh fragrant Malu leaves" },
      { name: "Fresh Hill Plum & Apple Jams", desc: "Artisan jams and preserves made from organic orchards in Ramgarh and Mukteshwar" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Valid Government ID/Passport, train tickets to Kathgodam, hotel reservation vouchers" },
      { category: "Clothing", items: "Layered clothing: warm fleece jacket, thermal inners (Oct-March), light windcheater (April-June)" },
      { category: "Footwear", items: "Sturdy grip walking sneakers for steep mountain inclines, trail walking shoes for Sattal" },
      { category: "Weather & Sun", items: "Woolen beanie/cap, sunglasses for high-altitude UV, compact rain umbrella for sudden mountain mist" },
      { category: "Tech & Gear", items: "Binoculars (essential for world-class birdwatching in Pangot and Sattal), power bank" },
      { category: "Health", items: "Doctor-advised motion-sickness remedies for winding hill roads (Kathgodam to Nainital), basic first-aid, lip balm" }
    ],
    planningChecklist: [
      { timeframe: "2 months out", action: "Book a heritage lake-facing stay along Mallital or a serene nature cottage in Sattal/Pangot" },
      { timeframe: "1 month", action: "Book Kathgodam Shatabdi Express train tickets from New Delhi to Kathgodam railway station" },
      { timeframe: "2 weeks", action: "Hire a trusted local hill cab or (if holding a valid Indian two-wheeler license) reserve a commercial-plated bike/scooter with helmet from [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) at Kathgodam" },
      { timeframe: "1 week", action: "Check mountain weather updates and pack proper thermal layers for cool evenings" },
      { timeframe: "On arrival", action: "Buy boating tickets only from official municipal ticket counters along Naini Lake" }
    ],
    culturalEtiquette: [
      "Keep the sacred Naini Lake and outer lake reservoirs pristine; disposal of any plastic, food, or garbage in the lakes is strictly penalized.",
      "Remove your shoes before entering the revered Maa Naina Devi Temple along the northern shore of Naini Lake.",
      "Respect the peaceful silence of Sattal and Pangot forest reserves—avoid playing loud music on mountain trails.",
      "Support local Kumaoni artisans by purchasing hand-knitted woolen shawls, wooden crafts, and locally produced fruit preserves.",
      "Do not feed wild monkeys or stray animals along Mall Road and Tiffin Top trails."
    ],
    practicalTips: [
      "Stroll along Thandi Sadak (the quiet pedestrian path opposite Mall Road) at 7:00 AM for tranquil lake views without vehicular noise.",
      "Licensed riders holding a valid Indian two-wheeler driving license can pick up a serviced two-wheeler with helmets and papers from commercial providers like [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) outside Kathgodam station.",
      "Take the aerial ropeway or hike to Snow View Point before 10:00 AM for clear, panoramic views of the Himalayan peaks (Trisul, Nanda Devi).",
      "Escape the Mall Road tourist crowds by spending a day kayaking and forest walking around the tranquil Seven Lakes of Sattal.",
      "Pre-book Kathgodam railway taxis or rental two-wheelers through registered transport counters to avoid inflated fares at the train station exit."
    ]
  },

  // --------------------------------------------------------------------------
  // 13. VIETNAM 12-DAY EXPEDITION
  // --------------------------------------------------------------------------
  "vietnam-12-day-expedition": {
    topFoods: [
      { name: "Phở Bò Tái Nạm", desc: "Northern style beef noodle soup served with fragrant herbs, lime, and chili garlic vinegar" },
      { name: "Bún Bò Huế", desc: "Spicy royal lemongrass beef noodle soup with thick rice noodles and tender shank" },
      { name: "Bún Chả Đắc Kim", desc: "Hanoi's legendary grilled pork patties in fish sauce broth with fresh herbs and rice noodles" },
      { name: "Cà Phê Trứng & Cà Phê Muối", desc: "Whipped egg yolk custard coffee in Hanoi and salted cream coffee in Hue" },
      { name: "Fresh Seafood at Lan Ha Bay", desc: "Catch-of-the-day grilled squid, king prawns, and steamed sea bass prepared aboard your cruise" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), printed Vietnam e-Visa PDF, internal flight & cruise confirmations" },
      { category: "Clothing", items: "Breathable moisture-wicking tees, linen shorts, long lightweight trousers for temples, swimwear" },
      { category: "Footwear", items: "Comfortable cushioned sneakers, water shoes for cave boat excursions, slip-on sandals" },
      { category: "Weather & Sun", items: "Compact umbrella, lightweight rain shell, SPF 50+ sunscreen, polarized sunglasses" },
      { category: "Tech & Gear", items: "40L carry-on travel pack, 20,000mAh power bank, 15L waterproof dry bag, universal plug adapter" },
      { category: "Health", items: "Doctor-advised motion-sickness remedies in original packaging (for Lan Ha Bay cruise and sleeper transport), mosquito spray, electrolyte mix" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book 2D1N Lan Ha Bay cruise and reserve Vietnam Airlines domestic flights (SGN -> DAD -> HAN)" },
      { timeframe: "2 months", action: "Apply for 90-day Vietnam e-Visa via the official [evisa.gov.vn](https://evisa.gov.vn/) portal with correct port of entry" },
      { timeframe: "1 month", action: "Book Trang An (Route 3) morning boat tour and tailor-made clothing appointments in Hoi An" },
      { timeframe: "2 weeks", action: "Install [Grab](https://www.grab.com), set up eSIM profile, and download offline maps for all four transit cities" },
      { timeframe: "On arrival", action: "Activate [Viettel](https://vietteltelecom.vn) 5G SIM/eSIM at Tan Son Nhat airport, withdraw VND cash at airport ATM" }
    ],
    culturalEtiquette: [
      "Dress with reverence (shoulders, chest, and knees fully covered) when visiting temples, pagodas, and mausoleums.",
      "Remove your shoes before stepping onto carpeted areas in temples, homestays, and cruise cabins.",
      "Hand and receive cash, menus, and business cards using both hands as an authentic mark of politeness.",
      "Speak in a gentle, conversational volume in public spaces and avoid public confrontations.",
      "Never touch anyone on top of the head, and avoid pointing the soles of your feet at sacred altars."
    ],
    practicalTips: [
      "Take the 7:30 AM early morning boat at Trang An (Route 3) in Ninh Binh to glide through limestone caves in total tranquility before tour buses arrive.",
      "Use GrabCar for fixed, metered city transit in Saigon, Da Nang, and Hanoi to avoid rogue street taxi meters.",
      "Get bespoke clothes tailored in Hoi An within your first 24 hours to allow ample time for final fittings and adjustments.",
      "Always keep 50,000 and 100,000 VND cash notes in your pocket for street food stalls, river sampans, and temple donations."
    ]
  },

  // --------------------------------------------------------------------------
  // 14. SOLO ASIA PACKING BLUEPRINT
  // --------------------------------------------------------------------------
  "solo-asia-packing": {
    topFoods: [
      { name: "Tropical Fruit Medley", desc: "Fresh dragonfruit, golden mango, rambutan, and sweet mangosteen bought at street stalls" },
      { name: "Night Market Pad Thai", desc: "Fresh wok-fried tamarind noodles prepared in under 2 minutes for less than $2 USD" },
      { name: "Fresh Vietnamese Summer Rolls", desc: "Rice paper rolls packed with fresh mint, basil, shrimp, and pork with peanut dip" },
      { name: "Chilled Young Coconut", desc: "Hydrating fresh coconut water opened with a machete on street corners across the region" },
      { name: "Nasi Goreng Kampung", desc: "Indonesian/Malaysian home-style fried rice crowned with a crispy fried egg and sambal" }
    ],
    packingChecklist: [
      { category: "Backpack & Storage", items: "35L-40L carry-on backpack (under 7kg), 3 compression packing cubes, 1 ultralight packable daypack" },
      { category: "Capsule Clothing", items: "5 lightweight merino/modal tees, 2 quick-dry shorts, 1 pair temple linen trousers, 1 rain shell" },
      { category: "Footwear", items: "1 pair lightweight trail/walking sneakers, 1 pair durable slip-on sandals (Chacos / Birkenstock EVA)" },
      { category: "Electronics", items: "Unlocked smartphone, 20,000mAh PD power bank (under 100Wh cabin limit), universal all-in-one travel adapter, braided USB-C cords" },
      { category: "Toiletries (TSA 3-1-1)", items: "Solid shampoo bar, reef-safe sunscreen stick, DEET mosquito spray, microfiber quick-dry towel" },
      { category: "Health & First Aid", items: "Oral rehydration salts, doctor-advised travel medications in original packaging with prescriptions, waterproof band-aids, blister patches" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Lock in multi-city open-jaw flights and confirm 7kg carry-on weight allowances across budget carriers" },
      { timeframe: "6 weeks", action: "Review visa requirements for all target countries (Vietnam e-Visa, Thailand digital entry, Malaysia MDAC)" },
      { timeframe: "1 month", action: "Conduct a trial packing test with luggage scale to ensure full bag weighs under 6.8kg with electronics" },
      { timeframe: "2 weeks", action: "Set up zero-foreign-transaction-fee debit and credit cards (Wise, Revolut, Charles Schwab)" },
      { timeframe: "On arrival", action: "Purchase bulky liquid toiletries (body wash, large sunscreen) locally at 7-Eleven to save luggage weight" }
    ],
    culturalEtiquette: [
      "Always carry one lightweight scarf or sarong in your daypack to quickly cover shoulders and knees when visiting temples.",
      "Remove your shoes before entering temples, pagodas, mosques, and private residential quarters across Southeast Asia.",
      "Show absolute reverence to Buddhist monks, royal family images, and sacred Hindu/Buddhist monuments.",
      "Never point your feet toward people, monks, or Buddha statues—tuck your feet behind you when sitting on the floor.",
      "Embrace bargaining as a friendly, lighthearted interaction—never argue aggressively over minor sums."
    ],
    practicalTips: [
      "Use neighborhood laundry services across Southeast Asia ($1 to $2 USD per kg, washed, dried, and folded within 24 hours).",
      "Pack clothing in neutral, mix-and-match earth tones (olive, charcoal, navy, beige) to create 15+ unique outfits from 7 garments.",
      "Keep digital PDF copies of your passport, visas, travel insurance, and vaccination cards stored offline in cloud files.",
      "Always reject ATM conversion rates (Dynamic Currency Conversion / DCC) and choose 'Without Conversion' to let your bank do the conversion."
    ]
  },

  // --------------------------------------------------------------------------
  // 15. PENANG TO LANGKAWI GUIDE
  // --------------------------------------------------------------------------
  "penang-to-langkawi-guide": {
    topFoods: [
      { name: "Penang Assam Laksa", desc: "Tangy mackerel tamarind broth with rice noodles, shredded pineapple, and torch ginger flower" },
      { name: "Nasi Kandar Line Clear", desc: "Steaming rice drenched in mixed aromatic curries (kari campur), fried chicken, and okra" },
      { name: "Langkawi Grilled Seafood BBQ", desc: "Fresh red snapper, squid, and tiger prawns grilled over coconut husk coals at Pantai Cenang" },
      { name: "Apom Balik (Penang Pancake)", desc: "Crispy folded golden street pancake filled with crushed peanuts, sweet corn, and sugar" },
      { name: "Musang King Durian Ice Cream", desc: "Rich and creamy artisan ice cream made with premium fresh Malaysian durian pulp" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport, valid International Driving Permit / National Driving License (for Langkawi car rental), e-tickets" },
      { category: "Clothing", items: "Breathable linen shirts, quick-dry beach shorts, UV rash guard for water sports, modest city attire" },
      { category: "Footwear", items: "Comfortable sneakers for walking George Town murals, water-friendly slip-on beach sandals" },
      { category: "Beach & Sun", items: "SPF 50+ sunscreen, polarized sunglasses, beach tote bag, waterproof phone case" },
      { category: "Tech & Gear", items: "15L waterproof dry bag for island boat hops, Type G plug adapter, 20,000mAh power bank" },
      { category: "Health", items: "Mosquito repellent with Picaridin, seasickness tablets (for ferry/boat tours), aloe vera after-sun gel" }
    ],
    planningChecklist: [
      { timeframe: "2 months out", action: "Book heritage hotel in George Town (Penang) and beachfront resort in Langkawi (Pantai Cenang/Datai)" },
      { timeframe: "1 month", action: "Book short 35-minute domestic flight (Firefly/AirAsia) or ferry between Penang and Langkawi" },
      { timeframe: "3 weeks", action: "Reserve a self-drive rental car for Langkawi pickup directly at Langkawi International Airport (LGK)" },
      { timeframe: "1 week", action: "Pre-book Langkawi SkyCab cable car VIP express tickets online to skip 2-hour ticket lines" },
      { timeframe: "On arrival", action: "Verify Langkawi duty-free and customs rules (such as minimum-stay requirements on duty-free alcohol/tobacco before flying back to mainland Malaysia or India)" }
    ],
    culturalEtiquette: [
      "Respect multicultural norms (Malay, Chinese, Indian, Peranakan) across street stalls and heritage temples.",
      "Remove your shoes before entering temples, clan houses, mosques, and private residential buildings.",
      "Use your right hand when paying vendors, receiving items, or sampling street food.",
      "Dress with modest discretion when exploring rural Langkawi villages (Kampungs) and local mosques.",
      "Always ask politely before photographing heritage artisans, clan jetty residents, or local street cooks."
    ],
    practicalTips: [
      "Rent a compact car in Langkawi only if carrying a valid driver's license & recognized IDP—roads are well-paved and traffic is light.",
      "Explore George Town's street art murals on foot or via [Grab](https://www.grab.com) between 7:30 AM and 9:30 AM before tropical humidity peaks.",
      "Book the Langkawi SkyCab Cable Car early morning on a clear day for 360-degree views of the Andaman Sea and Tarutao archipelago.",
      "Langkawi is a duty-free island—check mainland Malaysian and home-country customs allowances carefully before buying duty-free goods."
    ]
  },

  // --------------------------------------------------------------------------
  // 16. SWAP BANGKOK FOR PHUKET & PHI PHI
  // --------------------------------------------------------------------------
  "swap-bangkok-for-phuket-phi-phi": {
    topFoods: [
      { name: "Southern Massaman Curry", desc: "Rich and fragrant mild curry cooked with coconut cream, potatoes, peanuts, and tender beef/chicken" },
      { name: "Tom Yum Seafood Pot", desc: "Fiery lemongrass and galangal soup brimming with Andaman calamari, prawns, and mushrooms" },
      { name: "Pad See Ew", desc: "Wide flat rice noodles wok-fried with sweet dark soy sauce, crispy Chinese broccoli, and egg" },
      { name: "Chicken Satay with Peanut Sauce", desc: "Grilled marinated chicken skewers served with rich peanut dip and cucumber relish" },
      { name: "Fresh Phuket Pineapple", desc: "Crisp, naturally sweet local Phuket queen pineapples sold freshly sliced on beach stalls" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [TDAC confirmation](https://tdac.immigration.go.th) & visa/exemption check, boat charter confirmations, hotel vouchers" },
      { category: "Clothing", items: "Lightweight resort linens, UV swim rash guards, 2-3 swimsuits, modest temple wrap for Wat Chalong" },
      { category: "Footwear", items: "Water shoes (for rocky reef landings), non-slip boat flip-flops, walking sandals" },
      { category: "Sun & Water", items: "Reef-safe sunscreen SPF 50+, polarized sunglasses, 20L heavy-duty waterproof dry bag, snorkel mask" },
      { category: "Tech & Power", items: "Action camera/GoPro with floating handle, waterproof phone dry bag, 20,000mAh fast power bank" },
      { category: "Health", items: "Doctor-advised motion-sickness remedies in original packaging (helpful for speedboats), mosquito spray, rehydration salts" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book direct international flight to Phuket (HKT) to bypass Bangkok transit and save 2 travel days" },
      { timeframe: "2 months", action: "Reserve a private 6:30 AM sunrise longtail boat charter to Maya Bay and Pileh Lagoon from Koh Phi Phi Don" },
      { timeframe: "1 month", action: "Book high-speed ferry or private catamaran transfer from Rassada Pier (Phuket) to Ton Sai Pier (Phi Phi)" },
      { timeframe: "2 weeks", action: "Download [Grab](https://www.grab.com) and [Bolt](https://bolt.eu) apps; verify comprehensive travel insurance covering coastal marine excursions" },
      { timeframe: "On arrival", action: "Pick up [AIS](https://www.ais.th)/[TrueMove H](https://www.true.th) 5G SIM/eSIM at HKT airport, withdraw Thai Baht cash for National Park fees" }
    ],
    culturalEtiquette: [
      "Pay the posted Hat Noppharat Thara–Mu Ko Phi Phi National Park entry fee directly at authorized ranger stations and keep your ticket.",
      "Never touch, stand on, or kick live coral reefs, and avoid handling marine life while snorkeling.",
      "Wear proper shirts and shorts when walking through Phi Phi village or Old Phuket Town—swimsuits are for beaches only.",
      "Perform the 'Wai' gesture and return smiles to local boat captains, hotel hosts, and restaurant staff.",
      "Dispose of all trash responsibly; take all single-use plastics back to your resort for recycling."
    ],
    practicalTips: [
      "Arrive at Maya Bay before 8:00 AM on a private early-morning charter—you will experience the beach in total peace before ferry hordes arrive.",
      "Keep all electronic devices, cameras, wallets, and passports inside a sealed 20L dry bag whenever boarding speedboats or longtails.",
      "Choose Kata or Karon as your Phuket base rather than noisy Patong for pristine beaches, cleaner waters, and great dining.",
      "Always carry cash (Thai Baht) as boat captains, island entrance stations, and beach vendors do not accept card payments."
    ]
  },

  // --------------------------------------------------------------------------
  // 17. FIRST TIMER DIY GUIDE SE ASIA
  // --------------------------------------------------------------------------
  "first-timer-diy-guide-se-asia": {
    topFoods: [
      { name: "Street Hawker Noodle Soup", desc: "Steaming aromatic noodle broth customized with fresh chili, lime, fish sauce, and herbs" },
      { name: "Crispy Pork Bánh Mì", desc: "Warm crusty French baguette loaded with roasted pork, pâté, fresh cilantro, and pickled veggies" },
      { name: "Night Market Satay Skewers", desc: "Charcoal-grilled chicken and beef skewers basted with turmeric and served with sweet peanut sauce" },
      { name: "Fresh Mango Sticky Rice", desc: "Warm coconut glutinous rice topped with sweet ripe honey mango and roasted sesame" },
      { name: "Iced Condensed Milk Coffee", desc: "Robust slow-drip Robusta coffee poured over sweetened condensed milk and crushed ice" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), printed color copies of e-Visas, travel insurance policy, yellow fever card (if required)" },
      { category: "Finances & Cards", items: "2 zero-forex debit/credit cards (Visa/Mastercard), emergency backup $100 USD cash bills (crisp & uncreased)" },
      { category: "Clothing", items: "Lightweight quick-dry capsule wardrobe (4 tees, 2 shorts, 1 temple pants, 1 light rain jacket)" },
      { category: "Footwear", items: "1 pair supportive walking sneakers, 1 pair durable slip-on sandals" },
      { category: "Tech & Comms", items: "Unlocked smartphone, 20,000mAh PD power bank, universal multi-plug adapter, high-speed USB-C cables" },
      { category: "Health & Medical", items: "Mini first-aid pouch (Oral Rehydration Salts, Band-Aids, DEET mosquito spray, and doctor-advised travel medicines in original packaging)" }
    ],
    planningChecklist: [
      { timeframe: "3 months out", action: "Book long-haul international flights and establish a realistic, unhurried multi-country itinerary route" },
      { timeframe: "6–8 weeks", action: "Apply for required visas (such as Vietnam 90-day e-Visa on [evisa.gov.vn](https://evisa.gov.vn/)) and submit free digital arrival cards (Thailand [TDAC](https://tdac.immigration.go.th), Malaysia [MDAC](https://imigresen-online.imi.gov.my/mdac/main)) strictly on official government portals" },
      { timeframe: "1 month", action: "Notify your home banks of overseas travel dates to prevent automated card security freezes" },
      { timeframe: "2 weeks", action: "Install and set up Grab, Bolt, 12Go Asia, Google Maps (offline downloads), and Google Translate" },
      { timeframe: "On arrival", action: "Activate local 5G eSIM at airport terminal, withdraw local cash from major bank ATM without currency conversion" }
    ],
    culturalEtiquette: [
      "Always cover shoulders and knees when visiting sacred temples, pagodas, and royal heritage grounds.",
      "Remove your shoes before entering temples, shrines, traditional restaurants, and private homes.",
      "Use your right hand when giving or receiving money, food, and gifts.",
      "Avoid touching anyone on the top of their head, and never point the soles of your feet toward people or religious figures.",
      "Keep your composure—patience, smiling, and polite communication resolve issues much faster than anger."
    ],
    practicalTips: [
      "At ATMs, always decline the machine's offered conversion rate (DCC) and choose 'Without Conversion' for the best interbank rate.",
      "Use ride-hailing apps like Grab and Bolt to avoid street taxi meter scams, language barriers, and inflated tourist pricing.",
      "Drink only sealed bottled or purified water; avoid tap water and raw unwashed produce with non-peelable skin.",
      "Buy country-specific local eSIM packages online via Airalo or Maya Mobile before departure for immediate connectivity upon touchdown."
    ]
  },

  // --------------------------------------------------------------------------
  // 18. DELHI HERITAGE, FOOD, METRO & SAFETY GUIDES
  // --------------------------------------------------------------------------
  "top-10-places-to-visit-in-delhi": {
    topFoods: [
      { name: "Chole Bhature", desc: "Fluffy fried bhature with spicy dark chickpeas—iconic morning breakfast at [Sita Ram Diwan Chand, Paharganj](https://www.google.com/maps/search/?api=1&query=Sita+Ram+Diwan+Chand+Paharganj+New+Delhi)" },
      { name: "[Old Famous Jalebi](https://www.google.com/maps/search/?api=1&query=Old+Famous+Jalebi+Wala+Chandni+Chowk+Delhi)", desc: "Thick, crisp ghee-fried jalebis soaked in warm syrup at [Dariba Kalan, Chandni Chowk](https://www.google.com/maps/search/?api=1&query=Dariba+Kalan+Chandni+Chowk+Delhi)" },
      { name: "[Natraj Dahi Bhalle](https://www.google.com/maps/search/?api=1&query=Natraj+Dahi+Bhalle+Corner+Chandni+Chowk+Delhi)", desc: "Soft lentil dumplings with cool spiced curd and tangy tamarind chutney in [Chandni Chowk](https://www.google.com/maps/search/?api=1&query=Chandni+Chowk+Old+Delhi)" },
      { name: "[United Coffee House](https://www.google.com/maps/search/?api=1&query=United+Coffee+House+Connaught+Place+New+Delhi) & [Wenger's](https://www.google.com/maps/search/?api=1&query=Wengers+Deli+Connaught+Place+New+Delhi)", desc: "Classic filter coffee, keema samosas, and bakery puffs in [Connaught Place](https://www.google.com/maps/search/?api=1&query=Connaught+Place+New+Delhi)" },
      { name: "Kada Prasad & Langar", desc: "Warm ghee-and-wheat sweet prasad and free community meal served at [Gurudwara Bangla Sahib](https://www.google.com/maps/search/?api=1&query=Gurudwara+Bangla+Sahib+New+Delhi)" }
    ],
    packingChecklist: [
      { category: "Documents & Transit", items: "Valid photo ID (Aadhaar / Passport), [Delhi Metro](https://www.delhimetrorail.com) Smart Card or UPI app for instant QR tickets" },
      { category: "Clothing", items: "Breathable cottons for warm days, modest attire covering shoulders/knees for [Akshardham](https://www.google.com/maps/search/?api=1&query=Swaminarayan+Akshardham+Temple+New+Delhi), [Bangla Sahib](https://www.google.com/maps/search/?api=1&query=Gurudwara+Bangla+Sahib+New+Delhi) & [Jama Masjid](https://www.google.com/maps/search/?api=1&query=Jama+Masjid+Old+Delhi)" },
      { category: "Footwear", items: "Cushioned walking sneakers for monuments and slip-on comfort for easy removal at shrines" },
      { category: "Weather & Air Prep", items: "Light layers & N95/KF94 mask for winter smog (Nov–Jan); sunglasses, cap & sealed water for summer (Apr–Jun)" },
      { category: "Shrine Essentials", items: "Light scarf/rumaal to cover your head inside gurudwaras (free scarves also available at [Bangla Sahib](https://www.google.com/maps/search/?api=1&query=Gurudwara+Bangla+Sahib+New+Delhi))" },
      { category: "Tech & Safety", items: "Cross-body zip bag for crowded markets, power bank, small INR cash notes (₹20–₹100) for e-rickshaws & stalls" }
    ],
    planningChecklist: [
      { timeframe: "2–4 weeks out", action: "Book flights/trains to New Delhi ([DEL](https://www.google.com/maps/search/?api=1&query=Indira+Gandhi+International+Airport+New+Delhi) / [NDLS](https://www.google.com/maps/search/?api=1&query=New+Delhi+Railway+Station)) and stay near [Central Delhi](https://www.google.com/maps/search/?api=1&query=Connaught+Place+Central+Delhi), [Karol Bagh](https://www.google.com/maps/search/?api=1&query=Karol+Bagh+New+Delhi), or [Aerocity](https://www.google.com/maps/search/?api=1&query=Aerocity+New+Delhi) on a Metro line" },
      { timeframe: "1 week", action: "Group sightseeing by zone (South, Central, Old & East Delhi) and keep Mondays free of [Red Fort](https://www.google.com/maps/search/?api=1&query=Red+Fort+Lal+Qila+Delhi), [Lotus Temple](https://www.google.com/maps/search/?api=1&query=Lotus+Temple+New+Delhi) & [Akshardham](https://www.google.com/maps/search/?api=1&query=Swaminarayan+Akshardham+Temple+New+Delhi)" },
      { timeframe: "2–3 days", action: "Download [DMRC Momentum 2.0](https://www.delhimetrorail.com) / Google Maps and check live Delhi AQI or summer heat forecast before packing" },
      { timeframe: "1 day before", action: "Install Uber, Ola, or Rapido for short last-mile rides and confirm early opening times ([Qutub Minar](https://www.google.com/maps/search/?api=1&query=Qutub+Minar+Mehrauli+New+Delhi) 7:00 AM)" },
      { timeframe: "On arrival", action: "Take the [Airport Express Metro (Orange Line)](https://www.delhimetrorail.com) from [IGI Airport T3](https://www.google.com/maps/search/?api=1&query=Indira+Gandhi+International+Airport+Terminal+3+New+Delhi) to [New Delhi Station](https://www.google.com/maps/search/?api=1&query=New+Delhi+Railway+Station+Metro) in ~20 min; get a Metro Smart Card" }
    ],
    culturalEtiquette: [
      "Cover your head at [Gurudwara Bangla Sahib](https://www.google.com/maps/search/?api=1&query=Gurudwara+Bangla+Sahib+New+Delhi) (free scarves are provided outside) and remove shoes before stepping onto the marble courtyard.",
      "Dress modestly with covered shoulders and knees at [Swaminarayan Akshardham Temple](https://www.google.com/maps/search/?api=1&query=Swaminarayan+Akshardham+Temple+New+Delhi), [Jama Masjid](https://www.google.com/maps/search/?api=1&query=Jama+Masjid+Old+Delhi), and [Lotus Temple](https://www.google.com/maps/search/?api=1&query=Lotus+Temple+New+Delhi).",
      "Leave mobile phones, cameras, smartwatches, power banks, and large bags at [Akshardham](https://www.google.com/maps/search/?api=1&query=Swaminarayan+Akshardham+Temple+New+Delhi)'s free guarded cloakroom counter before entry.",
      "Maintain quiet silence inside the [Lotus Temple](https://www.google.com/maps/search/?api=1&query=Lotus+Temple+New+Delhi) prayer hall and follow posted photography rules at heritage shrines.",
      "Receive Kada Prasad with both hands cupped as a gesture of respect."
    ],
    practicalTips: [
      "Use the [Delhi Metro](https://www.delhimetrorail.com) (Yellow, Blue, Violet & Airport Express lines) to skip traffic; avoid weekday peak rush (8:30–10:30 AM & 5:30–8:00 PM).",
      "Politely walk past auto drivers or street helpers near railway stations and [Connaught Place](https://www.google.com/maps/search/?api=1&query=Connaught+Place+New+Delhi) claiming your hotel or street is closed.",
      "Eat only at busy high-turnover food stalls served piping hot, and stick to sealed bottled water.",
      "Keep emergency numbers saved: 112 (all-India police/medical) and 1363 (24×7 Incredible India Tourist Helpline)."
    ]
  },

  // --------------------------------------------------------------------------
  // 19. NORTHERN THAILAND (CHIANG MAI & CHIANG RAI)
  // --------------------------------------------------------------------------
  "northern-thailand-chiang-mai-chiang-rai": {
    topFoods: [
      { name: "Khao Soi", desc: "Northern Thai golden coconut curry noodle soup topped with crispy egg noodles, lime, and shallots" },
      { name: "Sai Ua", desc: "Fragrant grilled northern pork sausage packed with lemongrass, kaffir lime leaf, and galangal" },
      { name: "Nam Prik Ong / Num", desc: "Classic tomato-pork or roasted green chili dips served with sticky rice and steamed vegetables" },
      { name: "Gaeng Hang Lay", desc: "Slow-braised Burmese-influenced pork belly curry with ginger, tamarind, and garlic" },
      { name: "Single-Origin Lanna Pour-Over", desc: "Shade-grown northern Thai highland coffee roasted in Chiang Mai's Nimman and Old City cafes" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [TDAC confirmation](https://tdac.immigration.go.th) & visa/exemption check via [Thai Embassy New Delhi](https://newdelhi.thaiembassy.org/en/page/visa), travel insurance" },
      { category: "Clothing", items: "Breathable cotton layers for afternoons, light jacket/fleece for cool morning peaks (Doi Inthanon / Nov–Jan), modest temple wear" },
      { category: "Footwear", items: "Supportive walking sneakers for Old City alleys and forest trails; easy slip-on sandals for temples" },
      { category: "Weather & Air Prep", items: "Compact rain jacket (May–Oct), sunglasses, and N95 mask if visiting during northern burning season (Feb–Apr)" },
      { category: "Tech & Gear", items: "Type A/B/C/O universal adapter, 20,000mAh power bank, reusable water bottle" },
      { category: "Health", items: "Mosquito repellent, electrolyte sachets, motion-sickness tablets for mountain switchbacks" }
    ],
    planningChecklist: [
      { timeframe: "2–3 months out", action: "Book flights into Chiang Mai (CNX) and reserve Old City or Nimman boutique stays (book early for Yi Peng / Loi Krathong)" },
      { timeframe: "1 month", action: "Pre-book Greenbus VIP coach between Chiang Mai and Chiang Rai plus an ethical no-riding elephant sanctuary" },
      { timeframe: "2 weeks", action: "Check live northern AQI forecasts if travelling between February and April; download Grab and Bolt apps" },
      { timeframe: "72 hours prior", action: "Submit free [TDAC](https://tdac.immigration.go.th) online and save digital hotel & return ticket copies" },
      { timeframe: "On arrival", action: "Pick up Thai 5G SIM/eSIM at CNX airport, withdraw THB cash for night markets and temple entry fees" }
    ],
    culturalEtiquette: [
      "Cover shoulders and knees at Wat Phra That Doi Suthep, Wat Chedi Luang, and Chiang Rai's White Temple (Wat Rong Khun).",
      "Remove shoes before entering temple prayer halls and never point your feet toward Buddha statues or monks.",
      "Women should not touch monks or hand items directly to them—place offerings gently on the cloth or table provided.",
      "Choose strictly observation-only ethical elephant sanctuaries with zero riding or bathing tricks."
    ],
    practicalTips: [
      "Visit Doi Suthep and the White Temple right after opening to photograph golden/white details in soft light without tour buses.",
      "Use red songthaews (negotiate 30–50 THB in town) or Grab/Bolt for easy hops between Old City and Nimman.",
      "Carry small THB notes for Chiang Mai's Sunday Walking Street Market and local Khao Soi shophouses.",
      "Doi Inthanon summit sits above 2,500m and feels genuinely chilly at sunrise even in warm months—bring a warm layer."
    ]
  },

  // --------------------------------------------------------------------------
  // 20. BANGKOK, PATTAYA & KOH CHANG (EASTERN THAILAND)
  // --------------------------------------------------------------------------
  "thailand-bangkok-pattaya-koh-chang": {
    topFoods: [
      { name: "Pad Kra Pao", desc: "Wok-tossed holy basil stir-fry with minced chicken or pork, chili, garlic, and crispy fried egg" },
      { name: "Yaowarat Grilled River Prawns", desc: "Charcoal-seared seafood and peppery noodles along Bangkok's Chinatown night lane" },
      { name: "Mango Sticky Rice", desc: "Warm coconut-glazed glutinous rice topped with ripe honey mango" },
      { name: "Koh Chang Fresh Seafood BBQ", desc: "Grilled squid, red snapper, and crab along Kai Bae and Bang Bao pier restaurants" },
      { name: "Boat Noodles (Kuay Teow Reua)", desc: "Rich small-bowl spiced rice noodles sold around Victory Monument and Bangkok alleys" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [TDAC confirmation](https://tdac.immigration.go.th) & visa/exemption check via [Thai Embassy New Delhi](https://newdelhi.thaiembassy.org/en/page/visa), ferry/hotel vouchers" },
      { category: "Clothing", items: "Light breathable linens, modest temple attire for Grand Palace & Sanctuary of Truth, swimwear for Koh Chang" },
      { category: "Footwear", items: "Comfortable sneakers for Bangkok BTS/MRT walks, slip-on sandals and water shoes for Koh Chang reefs" },
      { category: "Beach & Rain", items: "Reef-safe SPF 50+ sunscreen, sunglasses, compact umbrella, 15L waterproof dry bag" },
      { category: "Tech & Gear", items: "Type A/B/C/O universal adapter, 20,000mAh power bank, waterproof phone pouch" },
      { category: "Health", items: "Motion-sickness tablets for highway vans and Ao Thammachat ferry, mosquito repellent, ORS sachets" }
    ],
    planningChecklist: [
      { timeframe: "2–3 months out", action: "Book flights into Bangkok (BKK or DMK) and stays near BTS/MRT in Bangkok plus White Sand/Kai Bae on Koh Chang" },
      { timeframe: "1 month", action: "Plan overland transfer from Ekkamai Bus Terminal or Suvarnabhumi (Bus 392) to Trat piers for Koh Chang" },
      { timeframe: "2 weeks", action: "Install Grab and Bolt apps; check Sanctuary of Truth tickets and Koh Chang ferry timings" },
      { timeframe: "72 hours prior", action: "Submit free [TDAC](https://tdac.immigration.go.th) online and confirm travel insurance covers marine activities" },
      { timeframe: "On arrival", action: "Use Airport Rail Link from BKK to central Bangkok; keep THB cash ready for Koh Chang ferries and national park fees" }
    ],
    culturalEtiquette: [
      "Dress strictly modestly (covered shoulders, knees, no sheer clothing) for Bangkok's Grand Palace, Wat Pho, and Pattaya's Sanctuary of Truth.",
      "Remove shoes before stepping into temple prayer halls and traditional Thai eateries.",
      "Show respect to Buddhist monks and Thai Royal Family imagery in all public spaces.",
      "Never touch or step on live coral during Koh Chang snorkeling trips."
    ],
    practicalTips: [
      "Take the Bangkok BTS Skytrain and MRT to beat heavy central road traffic—reserve Grab/Bolt for late evenings.",
      "Ao Thammachat Ferry has the shortest crossing to Koh Chang (~30 min); leave early on holidays to avoid car queue delays.",
      "Koh Chang's west-coast roads have very steep hairpin curves—only ride a scooter if you hold a valid motorcycle license and IDP.",
      "Exchange INR/USD at SuperRich branches in central Bangkok rather than airport arrival booths for far better THB rates."
    ]
  },

  // --------------------------------------------------------------------------
  // 21. AYUTTHAYA DAY TRIP FROM BANGKOK
  // --------------------------------------------------------------------------
  "ayutthaya-day-trip-from-bangkok": {
    topFoods: [
      { name: "Roti Sai Mai", desc: "Ayutthaya's signature wispy spun sugar candy floss wrapped inside soft pandan crepes" },
      { name: "Ayutthaya Boat Noodles", desc: "Savory dark broth rice noodles traditionally served in quick-bite bowls" },
      { name: "Grilled Giant River Prawns", desc: "Fresh local freshwater prawns split and charcoal-grilled with spicy green seafood sauce" },
      { name: "Thai Iced Milk Tea (Cha Yen)", desc: "Sweet chilled amber tea over crushed ice to cool down between temple ruins" },
      { name: "Khao Kluk Kapi", desc: "Shrimp-paste fried rice served with sweet pork, green mango, egg strips, and lime" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport copy/ID, return SRT train ticket, free [TDAC confirmation](https://tdac.immigration.go.th) for Thailand entry" },
      { category: "Clothing", items: "Light long pants or midi skirt and sleeved tops covering shoulders and knees for active temple ruins" },
      { category: "Footwear", items: "Supportive cushioned walking sneakers (easy to slip off inside active wat halls)" },
      { category: "Heat & Sun", items: "Wide-brim sun hat, SPF 50+ sunscreen, polarized sunglasses, cooling towel, refillable water bottle" },
      { category: "Tech & Gear", items: "Type A/B/C/O universal adapter, 10,000mAh power bank, lightweight daypack" },
      { category: "Health", items: "Electrolyte sachets (ruins are exposed to full sun) and mosquito spray for sunset river areas" }
    ],
    planningChecklist: [
      { timeframe: "2 weeks out", action: "Map key ruins: Wat Mahathat, Wat Phra Si Sanphet, Wat Ratchaburana, and sunset at Wat Chaiwatthanaram" },
      { timeframe: "1 week", action: "Check morning train departures from Bangkok's Krung Thep Aphiwat Central Terminal (SRT North Line)" },
      { timeframe: "1 day before", action: "Bring small THB cash notes (20, 50, 100 THB) for per-temple admission tickets (~50 THB each)" },
      { timeframe: "On arrival", action: "Rent a bicycle near the ferry pier or agree upfront on a fixed hourly rate with a licensed tuk-tuk driver" }
    ],
    culturalEtiquette: [
      "Keep shoulders and knees covered even at outdoor ruins—active temple sections enforce modest dress codes.",
      "Always crouch lower than the famous Buddha head entwined in tree roots at Wat Mahathat when taking photos.",
      "Never climb on ancient brick walls, chedis, or Buddha statues.",
      "Speak softly and remove footwear where signs indicate active prayer spaces."
    ],
    practicalTips: [
      "Catch a train before 8:00 AM from Bangkok to explore Wat Mahathat before peak midday heat hits.",
      "Save Wat Chaiwatthanaram for late afternoon golden hour—west-facing river light lights up the sandstone prangs beautifully.",
      "Agree clearly on total price, hours, and exact temple list before boarding a tuk-tuk outside Ayutthaya Station.",
      "Pack a light umbrella for both harsh midday sun and sudden tropical afternoon showers."
    ]
  },

  // --------------------------------------------------------------------------
  // 22. KRABI & ISLAND HOPPING
  // --------------------------------------------------------------------------
  "krabi-travel-guide": {
    topFoods: [
      { name: "Southern Thai Gaeng Som", desc: "Bold sour-and-spicy turmeric fish curry brimming with fresh local vegetables" },
      { name: "Grilled Andaman Sea Bass", desc: "Whole fish stuffed with lemongrass and grilled over charcoal at Ao Nang night stalls" },
      { name: "Pad Thai & Roti Pancakes", desc: "Crisp street roti with banana and condensed milk along Ao Nang and Krabi Town night markets" },
      { name: "Fresh Coconut Smoothie", desc: "Blended young coconut flesh and ice to beat coastal humidity" },
      { name: "Massaman Chicken Curry", desc: "Rich mild coconut curry with potatoes, cinnamon, and roasted peanuts" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [TDAC confirmation](https://tdac.immigration.go.th) & visa/exemption check via [Thai Embassy New Delhi](https://newdelhi.thaiembassy.org/en/page/visa), hotel & boat vouchers" },
      { category: "Clothing", items: "Quick-dry swimwear, UV rash guard, light linens, modest wrap for Tiger Cave Temple" },
      { category: "Footwear", items: "Water shoes for rocky longtail landings, slip-on sandals, sturdy sneakers for Tiger Cave Temple steps" },
      { category: "Sun & Water", items: "Reef-safe SPF 50+ sunscreen, sunglasses, 15L waterproof dry bag, microfiber towel" },
      { category: "Tech & Gear", items: "Type A/B/C/O universal adapter, waterproof phone pouch, 20,000mAh power bank" },
      { category: "Health", items: "Motion-sickness tablets for boat chop, mosquito repellent, electrolyte packs" }
    ],
    planningChecklist: [
      { timeframe: "2–3 months out", action: "Book flights into Krabi Airport (KBV) and pick your base: Ao Nang (boats), Railay (cliffs), or Krabi Town (markets)" },
      { timeframe: "1 month", action: "Plan 4-Island (Poda/Chicken/Tup) or Hong Island tours early in the morning via Ao Nang / Noppharat Thara Pier" },
      { timeframe: "2 weeks", action: "Download Grab and Bolt apps; check weather forecasts for monsoon wave advisories (May–Oct)" },
      { timeframe: "72 hours prior", action: "Submit free [TDAC](https://tdac.immigration.go.th) online and pack cash THB for national marine park entry fees" },
      { timeframe: "On arrival", action: "Take the fixed-rate airport shuttle bus (~150 THB) from KBV to Ao Nang or Krabi Town" }
    ],
    culturalEtiquette: [
      "Pay official marine national park fees directly at ranger booths on islands like Hong and Poda and keep your ticket.",
      "Cover shoulders and knees before climbing the 1,260 steps to Tiger Cave Temple (Wat Tham Suea).",
      "Wear shirts and shorts away from the beach sand—avoid walking into towns or temples in swimwear.",
      "Never touch coral reefs or feed fish during snorkeling stops."
    ],
    practicalTips: [
      "For Railay Beach, catch official cooperative longtail boats from Ao Nang or Ao Nam Mao—fixed posted fares apply.",
      "Start the Tiger Cave Temple climb at sunrise to avoid severe heat and keep snacks/bottles zipped away from monkeys.",
      "Compare longtail boats (scenic, slower, closer to cliffs) versus speedboats (faster for distant Phi Phi/Hong trips).",
      "Carry cash THB notes for longtail tickets, night market stalls, and national park marine fees."
    ]
  },

  // --------------------------------------------------------------------------
  // 23. KOH SAMUI (GULF COAST)
  // --------------------------------------------------------------------------
  "koh-samui-travel-guide": {
    topFoods: [
      { name: "Southern Yellow Curry", desc: "Fragrant turmeric-coconut curry served with fresh reef fish or tender chicken" },
      { name: "Fisherman's Village Night Market Eats", desc: "Grilled skewers, fresh pad thai, and mango sticky rice along Bophut waterfront" },
      { name: "Fresh Koh Samui Coconut", desc: "Naturally sweet coconuts straight from the island's historic palm groves" },
      { name: "Tom Kha Gai", desc: "Creamy galangal and coconut milk chicken soup balanced with kaffir lime" },
      { name: "Grilled Calamari with Chili Lime", desc: "Lightly charred squid drizzled with zesty garlic-lime-fish sauce dressing" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [TDAC confirmation](https://tdac.immigration.go.th) & visa/exemption check via [Thai Embassy New Delhi](https://newdelhi.thaiembassy.org/en/page/visa), ferry/flight tickets" },
      { category: "Clothing", items: "Breathable beach linens, UV swimwear, modest cover-up for Big Buddha & Wat Plai Laem" },
      { category: "Footwear", items: "Beach sandals, water shoes for marine park landings, walking shoes for waterfall hikes" },
      { category: "Sun & Water", items: "Reef-safe SPF 50+ sunscreen, sunglasses, waterproof dry bag, wide-brim hat" },
      { category: "Tech & Gear", items: "Type A/B/C/O universal adapter, 20,000mAh power bank, waterproof phone pouch" },
      { category: "Health", items: "Motion-sickness tablets for ferry crossings and Ang Thong boats, mosquito spray, ORS" }
    ],
    planningChecklist: [
      { timeframe: "2–3 months out", action: "Book direct flights to USM (Samui Airport) or budget flights to Surat Thani (URT) + Donsak ferry combo" },
      { timeframe: "1 month", action: "Choose your base: Bophut/Fisherman's Village (calm dining), Chaweng (lively), or Lamai (relaxed)" },
      { timeframe: "2 weeks", action: "Remember Gulf Coast weather peaks rainy Oct–Dec (opposite of Phuket/Krabi); confirm Ang Thong Marine Park opening dates" },
      { timeframe: "72 hours prior", action: "Submit free [TDAC](https://tdac.immigration.go.th) online and withdraw THB cash before boarding island ferries" }
    ],
    culturalEtiquette: [
      "Dress modestly (covered shoulders and knees) at Wat Phra Yai (Big Buddha) and Wat Plai Laem.",
      "Remove shoes before entering temple grounds and indoor pavilions.",
      "Keep beaches clean and avoid standing on coral around Ang Thong National Marine Park."
    ],
    practicalTips: [
      "Direct flights to USM save 4–5 hours over the Surat Thani bus + Donsak ferry combo, though the combo cuts airfare sharply.",
      "Songthaews (red shared pickup trucks) run along the main ring road—confirm the fare before stepping in.",
      "Only ride a scooter on Koh Samui if experienced and holding a motorcycle license plus valid IDP.",
      "Visit Fisherman's Village Walking Street (typically Monday/Wednesday/Friday evenings) for the island's best street food walk."
    ]
  },

  // --------------------------------------------------------------------------
  // 24. CAMERON HIGHLANDS (MALAYSIA HIGHLANDS)
  // --------------------------------------------------------------------------
  "cameron-highlands-tea-plantations-guide": {
    topFoods: [
      { name: "BOH Highland Tea & Scones", desc: "Freshly plucked Cameron black tea served with warm butter scones, strawberry jam, and cream" },
      { name: "Highland Steamboat (Hotpot)", desc: "Simmering herbal or tom yam broth with ultra-fresh local highland vegetables and tofu for cool nights" },
      { name: "Fresh Strawberries & Cream", desc: "Hand-picked local berries served fresh or blended into chilled milkshakes" },
      { name: "Sweet Corn (Pearl Corn)", desc: "Crisp steamed highland corn kernels brushed with light butter and sea salt" },
      { name: "Indian Banana Leaf Rice", desc: "Hearty warm rice with spiced vegetable dishes and papadam in Tanah Rata" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [MDAC](https://imigresen-online.imi.gov.my/mdac/main) confirmation, coach/hotel vouchers" },
      { category: "Warm Clothing", items: "Warm fleece or light sweater (evenings dip to 14°C), long trousers, waterproof windbreaker/rain shell" },
      { category: "Footwear", items: "Grippy hiking shoes or trail sneakers for muddy Mossy Forest boardwalks and tea ridge trails" },
      { category: "Weather & Rain", items: "Compact travel umbrella, spare pair of socks, lightweight daypack with rain cover" },
      { category: "Tech & Gear", items: "Type G (UK 3-pin) power adapter, 10,000mAh power bank, light microfiber cloth for mist on lenses" },
      { category: "Health", items: "Doctor-advised motion-sickness tablets for winding Simpang Pulai / Tapah mountain curves, lip balm" }
    ],
    planningChecklist: [
      { timeframe: "1–2 months out", action: "Book a cottage or hotel in Tanah Rata (walkable cafes) or Brinchang (closer to BOH Sungei Palas)" },
      { timeframe: "2–3 weeks", action: "Plan weekday travel (Mon–Thu) to avoid severe weekend holiday traffic on the single main highway; book bus from Ipoh (2h) or KL TBS (3.5–4h)" },
      { timeframe: "1 week", action: "Check BOH Sungei Palas Tea Centre opening hours (tea estates often close Mondays) and reserve a guided 4WD Mossy Forest tour" },
      { timeframe: "Within 3 days prior", action: "Submit free [Malaysia Digital Arrival Card (MDAC)](https://imigresen-online.imi.gov.my/mdac/main) online before flying" }
    ],
    culturalEtiquette: [
      "Stay strictly on marked wooden boardwalks inside the fragile Mossy Forest cloud ecosystem—never step on rare moss or pitcher plants.",
      "Do not pick tea leaves or trespass into fenced plantation plots during factory walks.",
      "Dress modestly in town markets and respect Malaysian multicultural norms across Malay, Chinese, and Indian-run shops."
    ],
    practicalTips: [
      "The approach from Ipoh via Simpang Pulai is wider, smoother, and far less steep than the older winding Tapah road.",
      "Do not drive standard low-clearance cars up the narrow Mossy Forest summit track—book a licensed local 4WD guide.",
      "Arrive at BOH Sungei Palas right at morning opening for misty valley views and short café lines.",
      "Carry small MYR cash notes for strawberry farms, night markets, and small Tanah Rata eateries."
    ]
  },

  // --------------------------------------------------------------------------
  // 25. IPOH, MALACCA & KL / PENINSULAR CIRCUIT
  // --------------------------------------------------------------------------
  "ipoh-caves-and-food-guide": {
    topFoods: [
      { name: "Ipoh White Coffee", desc: "Rich roasted coffee brewed smooth with condensed milk at Old Town coffee shops" },
      { name: "Bean Sprout Chicken (Nga Choi Kai)", desc: "Poached silky chicken paired with plump crunchy local bean sprouts and soy-sesame broth" },
      { name: "Tau Fu Fah", desc: "Silky warm soybean curd pudding drizzled with fragrant ginger or palm sugar syrup" },
      { name: "Salt-Baked Chicken", desc: "Aromatic herbal chicken wrapped in parchment and slow-baked in coarse sea salt" },
      { name: "Egg Tart & Heong Peng", desc: "Flaky warm caramelized puff pastries baked fresh along Old Town lanes" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [MDAC](https://imigresen-online.imi.gov.my/mdac/main) confirmation, KTM ETS e-ticket" },
      { category: "Clothing", items: "Light breathable cottons plus modest temple wear (covered shoulders/knees) for cave temples" },
      { category: "Footwear", items: "Grippy sneakers for limestone cave stairs and Concubine Lane walks; slip-on option for shrines" },
      { category: "Weather & Sun", items: "Compact umbrella for afternoon showers, sunglasses, refillable water bottle" },
      { category: "Tech & Gear", items: "Type G (UK 3-pin) power adapter, 10,000mAh power bank" },
      { category: "Health", items: "Mosquito spray for cave gardens, hydration salts" }
    ],
    planningChecklist: [
      { timeframe: "2–4 weeks out", action: "Book KTM ETS train tickets (~2h) from KL Sentral to Ipoh Railway Station via [ktmb.com.my](https://www.ktmb.com.my)" },
      { timeframe: "1 week", action: "Download Grab app to hop easily between Old Town, Kek Lok Tong, Perak Tong, and Mirror Lake (Tasik Cermin)" },
      { timeframe: "Within 3 days prior", action: "Submit free [Malaysia Digital Arrival Card (MDAC)](https://imigresen-online.imi.gov.my/mdac/main) online" },
      { timeframe: "On arrival", action: "Start with Old Town murals and coffee before 10:00 AM, then visit cave temples in the cooler late morning" }
    ],
    culturalEtiquette: [
      "Dress modestly when entering active Buddhist and Hindu cave temples (Kek Lok Tong, Sam Poh Tong, Perak Tong).",
      "Speak softly inside prayer caverns and remove shoes where posted.",
      "Do not feed wild monkeys or touch stalactites and ancient cave shrines."
    ],
    practicalTips: [
      "Old Town Ipoh is compact and walkable—save Grab for limestone cave temples outside the center.",
      "Many iconic Ipoh breakfast shops sell out before early afternoon; go early for white coffee and egg tarts.",
      "Carry small MYR cash for Concubine Lane stalls and cave temple donations."
    ]
  },

  "malacca-heritage-walking-route": {
    topFoods: [
      { name: "Chicken Rice Balls", desc: "Fragrant bite-sized pandan chicken rice balls served with poached chicken and ginger-chili dip" },
      { name: "Nyonya Asam Laksa", desc: "Rich Peranakan spicy coconut-tamarind noodle broth topped with prawns and egg" },
      { name: "Gula Melaka Cendol", desc: "Shaved ice dessert drenched in coconut milk and deep smoky Malacca palm sugar" },
      { name: "Satay Celup", desc: "Assorted skewers dipped into bubbling communal peanut-chili satay sauce" },
      { name: "Pineapple Tarts", desc: "Buttery crumbly Peranakan pastry filled with tangy slow-cooked pineapple jam" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [MDAC](https://imigresen-online.imi.gov.my/mdac/main) confirmation, TBS express coach ticket" },
      { category: "Clothing", items: "Breathable cottons, modest attire for Cheng Hoon Teng Temple, Kampung Kling Mosque & Sri Poyatha Temple" },
      { category: "Footwear", items: "Comfortable cushioned walking sneakers for cobblestone Dutch Square & St. Paul's Hill" },
      { category: "Weather & Sun", items: "Compact umbrella, SPF 50+ sunscreen, sunglasses, hand fan" },
      { category: "Tech & Gear", items: "Type G (UK 3-pin) power adapter, 10,000mAh power bank" },
      { category: "Health", items: "Water bottle, electrolyte sachets, mosquito repellent for evening river walks" }
    ],
    planningChecklist: [
      { timeframe: "2–4 weeks out", action: "Plan Fri–Sun if you want the famous Jonker Street Night Market; book TBS (KL) to Melaka Sentral coach (~2h)" },
      { timeframe: "1 week", action: "Reserve a heritage shophouse stay near Jonker Street or the Malacca Riverfront" },
      { timeframe: "Within 3 days prior", action: "Submit free [Malaysia Digital Arrival Card (MDAC)](https://imigresen-online.imi.gov.my/mdac/main) online" },
      { timeframe: "On arrival", action: "Take a Grab car (10–15 min) from Melaka Sentral bus terminal straight into Dutch Square / Jonker Walk" }
    ],
    culturalEtiquette: [
      "Dress respectfully and remove shoes before entering Kampung Kling Mosque, Hindu shrines, and inner temple halls along Harmony Street.",
      "Ask politely before photographing elderly residents or heritage artisans inside open shophouses.",
      "Use your right hand when paying or receiving food."
    ],
    practicalTips: [
      "Walk Dutch Square, A Famosa, and St. Paul's Hill before 9:30 AM to beat harsh midday sun and day-trip buses.",
      "Take the Malacca River walk or boat cruise at dusk when riverside murals and lanterns light up.",
      "Carry small MYR notes for Jonker Street stalls and heritage museums."
    ]
  },

  "kuala-lumpur-free-things-to-do": {
    topFoods: [
      { name: "Nasi Lemak", desc: "Malaysia's national dish: coconut milk rice, spicy sambal, egg, crispy anchovies, and peanuts" },
      { name: "Roti Canai & Teh Tarik", desc: "Flaky griddled flatbread paired with pulled frothy milk tea at 24-hour mamak stalls" },
      { name: "Petaling Street Hokkien Mee", desc: "Smoky dark-soy braised thick noodles cooked over fierce charcoal heat in Chinatown" },
      { name: "Brickfields Banana Leaf Rice", desc: "Traditional South Indian vegetarian meal served on fresh banana leaves near KL Sentral" },
      { name: "Cendol & Ais Kacang", desc: "Chilled shaved ice desserts ideal after walking Merdeka Square in afternoon heat" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [MDAC](https://imigresen-online.imi.gov.my/mdac/main) confirmation, return flight proof" },
      { category: "Clothing", items: "Breathable tropical wear plus covered shoulders/knees for Batu Caves, Thean Hou Temple & National Mosque" },
      { category: "Footwear", items: "Supportive walking sneakers for KLCC Park, Merdeka Square, and the 272 rainbow steps at Batu Caves" },
      { category: "Weather & Rain", items: "Compact pocket umbrella for sudden afternoon equatorial rainstorms, sunglasses" },
      { category: "Tech & Gear", items: "Type G (UK 3-pin) power adapter, Touch 'n Go card, 10,000mAh power bank" },
      { category: "Health", items: "Refillable water bottle, hydration salts, mosquito spray for park dusk hours" }
    ],
    planningChecklist: [
      { timeframe: "1–2 months out", action: "Book flights into KUL and stay near KL Sentral, Bukit Bintang, or Pasar Seni for direct rail access" },
      { timeframe: "2 weeks", action: "Install Grab and Touch 'n Go eWallet apps; download offline Kuala Lumpur map" },
      { timeframe: "Within 3 days prior", action: "Submit free [Malaysia Digital Arrival Card (MDAC)](https://imigresen-online.imi.gov.my/mdac/main) online" },
      { timeframe: "On arrival", action: "Take KLIA Ekspres (28 min) or airport coach to KL Sentral; use MRT/LRT/KTM Komuter to Batu Caves" }
    ],
    culturalEtiquette: [
      "Cover shoulders and knees before climbing Batu Caves or entering Masjid Negara / Masjid Jamek (free robes available at major mosques).",
      "Remove shoes where posted and keep belongings zipped tightly around Batu Caves monkeys.",
      "Use your right hand when giving or receiving items and point with your thumb rather than index finger."
    ],
    practicalTips: [
      "Visit Batu Caves around 7:30 AM to beat intense midday heat and crowded stair lines.",
      "Time the free Lake Symphony fountain show at KLCC Park in the evening for lit-up Petronas Twin Towers reflections.",
      "Check free walk loops linking Pasar Seni, Petaling Street, Merdeka Square, and the River of Life at blue hour."
    ]
  },

  // --------------------------------------------------------------------------
  // 26. SABAH (MALAYSIAN BORNEO)
  // --------------------------------------------------------------------------
  "sabah-travel-planning-guide": {
    topFoods: [
      { name: "Tuaran Mee", desc: "Golden springy egg noodles pan-fried with egg rolls and fresh greens—a Sabah classic" },
      { name: "Hinava", desc: "Traditional Kadazan-Dusun raw white fish marinated in lime juice, ginger, chili, and shallot" },
      { name: "Kota Kinabalu Night Market Seafood", desc: "Fresh grilled lobster, stingray, and tiger prawns cooked to order at the waterfront market" },
      { name: "Tenom Coffee", desc: "Bold local Borneo coffee traditionally roasted over wood fire" },
      { name: "Beaufort Mee", desc: "Smoky handmade noodles served with crisp pork or chicken and leafy greens" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity—mandatory even for domestic flights from KL/Penang into Sabah!), free [MDAC](https://imigresen-online.imi.gov.my/mdac/main)" },
      { category: "Clothing", items: "Quick-dry neutral colors for wildlife cruises, light fleece for Kundasang/Kinabalu cool air, rain poncho" },
      { category: "Footwear", items: "Trail shoes with deep grip for forest walks, water sandals for Tunku Abdul Rahman marine park boats" },
      { category: "Wildlife & Sun", items: "Binoculars, reef-safe SPF 50+ sunscreen, wide-brim hat, DEET/Picaridin insect repellent" },
      { category: "Tech & Gear", items: "Type G (UK 3-pin) power adapter, 20,000mAh power bank, waterproof dry bag for river safaris" },
      { category: "Health", items: "Motion-sickness meds, hydration salts, doctor-advised outdoor first-aid basics" }
    ],
    planningChecklist: [
      { timeframe: "4–6 months out", action: "Reserve Mount Kinabalu climbing permits & Laban Rata mountain huts early (strict daily quota)" },
      { timeframe: "2–3 months", action: "Book flights from KUL to Kota Kinabalu (BKI) and/or Sandakan (SDK) plus licensed Kinabatangan River lodges" },
      { timeframe: "2 weeks", action: "Install Grab for Kota Kinabalu rides; double-check passport immigration entry stamp upon landing in Sabah" },
      { timeframe: "Within 3 days prior", action: "Submit free [Malaysia Digital Arrival Card (MDAC)](https://imigresen-online.imi.gov.my/mdac/main) online" }
    ],
    culturalEtiquette: [
      "Keep quiet voices and avoid flash photography on Kinabatangan River wildlife cruises and at Sepilok Orangutan Centre.",
      "Always keep your passport handy—Sabah operates distinct Malaysian regional immigration entry control.",
      "Dress modestly in rural villages and respect indigenous Kadazan-Dusun traditions."
    ],
    practicalTips: [
      "Pack muted earthy colors (olive, brown, beige) for better wildlife spotting along Kinabatangan River.",
      "Check Tunku Abdul Rahman marine park jetty fees and buy tickets directly at Jesselton Point official counters.",
      "Bring extra cash MYR for Sandakan/Kinabatangan lodges where ATM access is limited."
    ]
  },

  // --------------------------------------------------------------------------
  // 27. HO CHI MINH CITY, DA NANG, NINH BINH & SAPA
  // --------------------------------------------------------------------------
  "ho-chi-minh-city-first-time-guide": {
    topFoods: [
      { name: "Cơm Tấm", desc: "Saigon's signature broken rice topped with charcoal-grilled pork chop, egg meatloaf, and scallions" },
      { name: "Bánh Mì Sài Gòn", desc: "Airy crisp baguette stuffed with cold cuts, pâté, pickled carrots, cucumber, and chili" },
      { name: "Hủ Tiếu Nam Vang", desc: "Sweet savory southern pork-and-shrimp rice noodle soup popular at breakfast" },
      { name: "Cà Phê Sữa Đá", desc: "Bold dark Vietnamese iced coffee poured over rich sweetened condensed milk" },
      { name: "Bánh Xèo Southern Style", desc: "Large crispy turmeric rice pancake loaded with shrimp, pork, and bean sprouts" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), printed Vietnam e-Visa PDF from [evisa.gov.vn](https://evisa.gov.vn/), return flight proof" },
      { category: "Clothing", items: "Ultra-light quick-dry cottons/linens for tropical Saigon heat, modest attire for Jade Emperor Pagoda & War Remnants Museum" },
      { category: "Footwear", items: "Comfortable cushioned walking sneakers for District 1 & 3 sidewalks" },
      { category: "Weather & Sun", items: "Compact umbrella (May–Nov afternoon downpours), sunglasses, SPF 50+ sunscreen" },
      { category: "Tech & Safety", items: "Cross-body zip sling worn in front (prevents motorbike phone snatches), Type A/C adapter, 10,000mAh power bank" },
      { category: "Health", items: "Electrolyte sachets, mosquito repellent, activated charcoal" }
    ],
    planningChecklist: [
      { timeframe: "4–6 weeks out", action: "Apply for Vietnam e-Visa strictly at [evisa.gov.vn](https://evisa.gov.vn/) with Tan Son Nhat (SGN) as entry port" },
      { timeframe: "2–4 weeks", action: "Book a District 1 or quieter leafy District 3 boutique hotel; reserve Cu Chi Tunnels morning tour" },
      { timeframe: "1 week", action: "Install Grab app and download offline Ho Chi Minh City Google Maps + Vietnamese Translate pack" },
      { timeframe: "On arrival", action: "Take official Airport Bus 109 or GrabCar from SGN (never unmetered touts outside arrivals); get Viettel SIM/eSIM" }
    ],
    culturalEtiquette: [
      "Keep a quiet, respectful demeanor inside the War Remnants Museum and Cu Chi Tunnels.",
      "Cover shoulders and knees when entering Jade Emperor Pagoda and local religious shrines.",
      "Use both hands when paying cash or accepting coffee from local elders."
    ],
    practicalTips: [
      "Never hold your phone loosely near the curb while walking—always step indoors or hold it securely away from passing motorbikes.",
      "Use GrabCar/GrabBike or metered green Mai Linh / white Vinasun taxis exclusively.",
      "Keep small VND notes (10k, 20k, 50k) ready for cafés, iced coffee stalls, and Bus 109."
    ]
  },

  "da-nang-beach-and-city-guide": {
    topFoods: [
      { name: "Mì Quảng", desc: "Central Vietnam's signature turmeric rice noodles with pork/shrimp, peanuts, and crispy rice cracker" },
      { name: "Bánh Xèo & Nem Lụi", desc: "Sizzling savory pancakes and lemongrass pork skewers wrapped in rice paper with fresh herbs" },
      { name: "Bún Chả Cá", desc: "Light sweet tomato-and-pineapple broth loaded with Da Nang fried fish cakes" },
      { name: "Coconut Coffee (Cà Phê Cốt Dừa)", desc: "Icy blended coconut cream swirled into strong Vietnamese espresso" },
      { name: "Fresh My Khe Seafood", desc: "Grilled clams, prawns, and red snapper chosen straight from coastal tanks" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), printed Vietnam e-Visa PDF from [evisa.gov.vn](https://evisa.gov.vn/), return flight details" },
      { category: "Clothing", items: "Beachwear, UV rash guard, modest covered attire for Marble Mountains caves & Lady Buddha pagoda" },
      { category: "Footwear", items: "Beach sandals plus grippy walking shoes for Marble Mountains stone steps" },
      { category: "Sun & Rain", items: "SPF 50+ sunscreen, polarized sunglasses, compact rain shell (especially Sep–Dec wet season)" },
      { category: "Tech & Gear", items: "Type A/C adapter, 10,000mAh power bank, waterproof phone pouch" },
      { category: "Health", items: "Mosquito spray, electrolyte packs, reef-safe aloe gel" }
    ],
    planningChecklist: [
      { timeframe: "4–6 weeks out", action: "Apply for Vietnam e-Visa at [evisa.gov.vn](https://evisa.gov.vn/) listing DAD (or your arrival port)" },
      { timeframe: "2–4 weeks", action: "Book flights to Da Nang (DAD) and stay near My Khe Beach (breezy coastal walks) or Han River (central dining)" },
      { timeframe: "1 week", action: "Schedule Dragon Bridge fire-and-water show (typically Saturday & Sunday at 9:00 PM); install Grab" },
      { timeframe: "On arrival", action: "Use GrabCar from DAD (10–15 min to beach); check daily swimming safety flags along My Khe" }
    ],
    culturalEtiquette: [
      "Dress modestly at Linh Ung Pagoda (Lady Buddha) and Marble Mountains sanctuaries.",
      "Always obey lifeguard zones and red warning flags at My Khe Beach during strong currents.",
      "Use both hands when handling cash or temple offerings."
    ],
    practicalTips: [
      "My Khe Beach is best around 5:30–7:00 AM when locals gather for calm sunrise swims before midday heat.",
      "Combine Da Nang with Hoi An (40–45 min south by GrabCar) to skip packing/unpacking if you have limited days.",
      "Check central Vietnam's typhoon/heavy rain window (September–November) before locking beach plans."
    ]
  },

  "ninh-binh-day-trip-guide": {
    topFoods: [
      { name: "Dê Núi Ninh Bình", desc: "Specialty tender mountain goat cooked with lemongrass, ginger, and sesame" },
      { name: "Cơm Cháy (Crispy Scorched Rice)", desc: "Golden puffed rice crisps topped with savory meat floss or rich goat dipping sauce" },
      { name: "Miến Lươn", desc: "Flavorful glass noodle soup served with crispy fried eel and fresh herbs" },
      { name: "Ốc Núi", desc: "Seasonal herb-scented limestone mountain snails steamed with lemongrass and chili" },
      { name: "Vietnamese Iced Coffee", desc: "Strong slow-drip coffee enjoyed overlooking karst rice paddies in Tam Coc" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport copy, Vietnam e-Visa copy, return train or limousine bus ticket to Hanoi" },
      { category: "Clothing", items: "Breathable quick-dry clothes, light sweater (Nov–Mar), modest covered wear for Bich Dong & Hoa Lu temples" },
      { category: "Footwear", items: "Grippy sneakers essential for Hang Mua Peak's ~500 steep stone steps" },
      { category: "Weather & Sun", items: "Wide-brim sun hat, SPF 50+ sunscreen, compact umbrella/poncho (boat rides are open-air)" },
      { category: "Tech & Gear", items: "10,000mAh power bank, light dry pouch for phone/camera on sampan boats" },
      { category: "Health", items: "Mosquito spray, refillable water bottle, hydration salts" }
    ],
    planningChecklist: [
      { timeframe: "2–3 weeks out", action: "Choose Trang An (long limestone cave loops Routes 1–3) or Tam Coc (rice paddies) plus Hang Mua Peak" },
      { timeframe: "1 week", action: "Book morning Reunification Express train (~2h from Hanoi) or door-to-door limousine van from the Old Quarter" },
      { timeframe: "1 day before", action: "Pack small VND cash for boat tickets, temple parking, and snacks" },
      { timeframe: "On arrival", action: "Arrive at Trang An pier before 8:00 AM to beat tour buses and glide through quiet water caves" }
    ],
    culturalEtiquette: [
      "Always wear your life jacket while riding sampans inside Trang An and Tam Coc.",
      "Cover shoulders and knees when stepping ashore at pagoda stops along the river loop.",
      "Never litter in the rice fields or river water—carry all bottles back to shore."
    ],
    practicalTips: [
      "Save Hang Mua Peak (~500 steps) for late afternoon golden hour for dramatic views over Tam Coc's winding river.",
      "Rent a bicycle in flat Tam Coc village lanes to explore Bich Dong Pagoda at a slow pace.",
      "Bring a sun hat and water before boarding—sampan boat trips last 2 to 3 hours with minimal shade."
    ]
  },

  "sapa-trekking-planning-guide": {
    topFoods: [
      { name: "Thắng Cố / Mountain Hotpot", desc: "Hearty herb-spiced Highland broth bubbling with local greens and mushrooms for cold nights" },
      { name: "Salmon & Sturgeon Hotpot", desc: "Fresh cold-water mountain fish simmered with sour bamboo shoots and dill" },
      { name: "Sapa Night Market Skewers", desc: "Charcoal-grilled pork, sticky bamboo rice (cơm lam), and eggs along town lanes" },
      { name: "Hmong Corn Wine (Optional)", desc: "Traditional warming mountain spirit shared modestly in homestays" },
      { name: "Artisan Vietnamese Ginger Tea", desc: "Steaming fresh honey-ginger tea ideal after misty ridge treks" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport, Vietnam e-Visa PDF, sleeper bus/train ticket to Lao Cai, travel insurance covering trekking" },
      { category: "Warm & Rain Layers", items: "Warm fleece/down jacket (winter dips near 0–5°C), breathable base layers, waterproof rain shell & dry bag" },
      { category: "Footwear", items: "Waterproof hiking boots or deep-lug trail shoes (rice-terrace trails get very muddy) + extra wool socks" },
      { category: "Trek Gear", items: "Compact headlamp, lightweight trekking poles, refillable water bottle" },
      { category: "Tech & Power", items: "Type A/C adapter, 20,000mAh power bank (cold drains batteries fast), lens cloth for fog" },
      { category: "Health", items: "Blister plasters, insect repellent, basic outdoor first-aid, motion-sickness tablets for mountain passes" }
    ],
    planningChecklist: [
      { timeframe: "1–2 months out", action: "Check rice season (golden harvest Sep–early Oct, lush green Jun–Aug, crisp mist Dec–Feb) and book homestay in Ta Van / Lao Chai" },
      { timeframe: "2–3 weeks", action: "Book express limousine/sleeper bus (~5.5h from Hanoi) or overnight train to Lao Cai + short mountain shuttle" },
      { timeframe: "1 week", action: "Hire a licensed local Hmong or Red Dao village guide for safe back-valley trekking trails" },
      { timeframe: "2 days before", action: "Check mountain fog/rain forecasts before buying Fansipan cable car tickets (visibility drops to zero in dense cloud)" }
    ],
    culturalEtiquette: [
      "Always ask polite permission before photographing local Hmong, Dao, or Tay villagers and children.",
      "Avoid buying goods from young school-age children during school hours—support licensed adult artisans and cooperatives instead.",
      "Stay strictly on trekking paths to protect terraced rice bunds and family crops."
    ],
    practicalTips: [
      "Check live Fansipan summit webcam/weather the same morning before paying for the cable car.",
      "Wear deep-lug shoes you don't mind getting muddy—clay paths along Lao Chai and Ta Van become very slick after rain.",
      "Carry small VND cash notes as village homestays and trailside stalls rarely accept cards."
    ]
  },
  "malaysia-kl-malacca-ipoh-itinerary": {
    topFoods: [
      { name: "Nasi Lemak & Roti Canai", desc: "Kuala Lumpur staples from morning stalls and 24-hour mamak eateries near KL Sentral & Bukit Bintang" },
      { name: "Chicken Rice Balls (Malacca)", desc: "Savory ginger-poached chicken served with hand-rolled fragrant rice balls off Jonker Street" },
      { name: "Cendol with Gula Melaka", desc: "Shaved ice topped with coconut milk, pandan jelly, and rich Melaka palm sugar" },
      { name: "Ipoh Hor Fun & Bean Sprouts", desc: "Silky rice noodles in light prawn-and-chicken broth paired with crisp local taugeh" },
      { name: "Ipoh White Coffee & Egg Tarts", desc: "Margarine-roasted aromatic coffee and flaky warm custard tarts around Ipoh Old Town" }
    ],
    packingChecklist: [
      { category: "Documents", items: "Passport (6+ mo validity), free [MDAC](https://imigresen-online.imi.gov.my/mdac/main) confirmation, return ticket & hotel bookings" },
      { category: "Clothing", items: "Breathable tropical wear plus covered shoulders/knees for Batu Caves, National Mosque & Ipoh cave temples" },
      { category: "Footwear", items: "Cushioned walking sneakers for Jonker Street, KLCC Park, and Ipoh's limestone temple steps" },
      { category: "Weather & Rain", items: "Compact pocket umbrella for sudden equatorial afternoon showers, UV sunglasses" },
      { category: "Tech & Gear", items: "Type G (UK 3-pin) power adapter, Touch 'n Go card/eWallet, 10,000mAh power bank" },
      { category: "Health", items: "Refillable water bottle, hydration salts, mosquito spray for riverside dusk walks" }
    ],
    planningChecklist: [
      { timeframe: "1–2 months out", action: "Book flights to KUL and stays in KL Sentral/Bukit Bintang, Melaka Old Town, and Ipoh Old Town" },
      { timeframe: "3–4 weeks", action: "Reserve [KTM ETS train](https://www.ktmb.com.my) seats between KL Sentral and Ipoh early for weekend departures" },
      { timeframe: "2 weeks", action: "Install Grab and Touch 'n Go eWallet; plan express coaches from TBS (Terminal Bersepadu Selatan) to Melaka Sentral" },
      { timeframe: "Within 3 days prior", action: "Submit free [Malaysia Digital Arrival Card (MDAC)](https://imigresen-online.imi.gov.my/mdac/main) online" },
      { timeframe: "On arrival", action: "Take KLIA Ekspres (28 min) to KL Sentral, then keep MYR cash handy for small hawker stalls in Malacca and Ipoh" }
    ],
    culturalEtiquette: [
      "Cover shoulders and knees at Batu Caves, Masjid Negara, Cheng Hoon Teng Temple, and Ipoh's limestone cave temples (Kek Lok Tong, Perak Cave).",
      "Remove shoes where posted and use your right hand when giving or receiving items.",
      "Keep bags zipped around Batu Caves monkeys and point with your right thumb rather than your index finger."
    ],
    practicalTips: [
      "Travel KL to Malacca on weekdays if possible—Friday–Sunday traffic around Jonker Street Night Market builds quickly.",
      "Book morning KTM ETS trains to Ipoh (~2 hr 15 min–2 hr 40 min) so you arrive ready for lunch in Old Town before afternoon rain.",
      "Use Grab for short hops from Melaka Sentral into the historic core and between Ipoh's limestone cave temples.",
      "Pack light so overhead racks on ETS trains and intercity coaches stay effortless."
    ]
  }
};

/**
 * Single-topic utility & logistics guides (also used for tightly scoped
 * Recommended Reads clustering in postIndex.ts).
 */
export const FOCUSED_UTILITY_POST_IDS = new Set<string>([
  "thailand-travel-insurance-guide",
  "money-exchange-guide-for-indian-travellers",
  "required-travel-forms-tdac-mdac-vietnam-air-suvidha",
  "thailand-entry-requirements-for-indians",
  "thailand-sim-card-and-esim-guide",
  "thailand-atm-and-money-guide",
  "malaysia-entry-requirements-for-indians",
  "malaysia-sim-card-and-esim-guide",
  "malaysia-public-transport-guide",
  "vietnam-visa-guide-for-indians",
  "vietnam-sim-card-and-esim-guide",
  "vietnam-cash-and-atm-guide"
]);

/**
 * All single-topic non-itinerary blogs (utility, budget, safety, mistakes, etiquette,
 * weather, photography technique, festival, and essay guides) where generic destination
 * food/packing resources and "copy this trip" banners are off-topic.
 */
export const SINGLE_TOPIC_NO_FALLBACK_POST_IDS = new Set<string>([
  ...FOCUSED_UTILITY_POST_IDS,
  "solo-asia-packing",
  "camera-gear-2025",
  "slow-travel-philosophy",
  "tomorrowland-thailand-2026-guide",
  "edc-thailand-2026-phuket-guide",
  "songkran-festival-2027-thailand-guide",
  "thailand-trip-cost-from-india",
  "thailand-ferry-booking-guide",
  "thailand-temple-etiquette-for-visitors",
  "thailand-night-markets-guide",
  "thailand-foods-first-time-visitors-should-try",
  "chiang-mai-temple-and-cafe-guide",
  "thailand-travel-mistakes-to-avoid",
  "thailand-for-first-time-solo-travellers",
  "thailand-rainy-season-travel-guide",
  "thailand-beach-photography-guide",
  "how-to-get-from-bangkok-to-koh-chang",
  "malaysia-trip-cost-from-india",
  "malaysia-food-court-guide",
  "malaysia-street-food-for-first-time-visitors",
  "kuala-lumpur-night-photography-guide",
  "langkawi-travel-cost",
  "penang-photography-walking-route",
  "cameron-highlands-travel-cost",
  "malaysia-solo-travel-safety-guide",
  "malaysia-rainy-season-travel-guide",
  "best-sunrise-spots-in-malaysia",
  "vietnam-trip-cost-from-india",
  "hoi-an-lantern-photography-guide",
  "ha-long-bay-cruise-planning-guide",
  "vietnam-street-food-guide",
  "vietnam-night-train-guide",
  "vietnam-rainy-season-travel-guide",
  "vietnam-solo-travel-safety-guide",
  "vietnam-photography-itinerary",
  "best-sunrise-spots-in-vietnam",
  "best-coffee-cities-in-vietnam",
  "vietnam-travel-mistakes-to-avoid",
  "bangkok-to-koh-chang-round-trip-cheapest",
  "bangkok-to-phuket-round-trip-cheapest",
  "bangkok-to-koh-samui-round-trip-cheapest",
  "bangkok-to-pattaya-round-trip-cheapest",
  "hanoi-to-ha-long-bay-round-trip-cheapest",
  "kuala-lumpur-to-langkawi-round-trip-cheapest"
]);

export function isFocusedUtilityPost(postId: string): boolean {
  return FOCUSED_UTILITY_POST_IDS.has(postId);
}

export function shouldShowTripResources(postId: string): boolean {
  return !SINGLE_TOPIC_NO_FALLBACK_POST_IDS.has(postId);
}

/**
 * Fallback generator in case a post ID isn't directly matched in the map
 */
export function getTravelResourcesForPost(postId: string, title?: string, tag?: string): PremiumTravelResource | null {
  if (!shouldShowTripResources(postId)) {
    return null;
  }

  if (TRAVEL_RESOURCES_BY_POST[postId]) {
    return TRAVEL_RESOURCES_BY_POST[postId];
  }

  // Exact curated alias mappings so city/region guides never inherit a mismatched country or climate checklist
  const DIRECT_ALIASES: Record<string, string> = {
    "best-food-to-try-in-delhi": "top-10-places-to-visit-in-delhi",
    "how-to-travel-efficiently-in-delhi": "top-10-places-to-visit-in-delhi",
    "things-to-be-aware-of-in-delhi": "top-10-places-to-visit-in-delhi",
    "hanoi-old-quarter-walking-guide": "hanoi-old-quarter-diaries",
    "krabi-island-hopping-guide": "krabi-travel-guide",
    "koh-chang-travel-guide": "thailand-bangkok-pattaya-koh-chang",
    "langkawi-island-hopping-guide": "penang-to-langkawi-guide",
    "phuket-secret-beaches-local-guide": "phuket-expedition-guide",
    "thailand-island-hopping-guide": "phuket-expedition-guide",
    "malaysia-for-first-time-visitors": "malaysia-expedition-2025",
    "vietnam-for-first-time-visitors": "vietnam-secrets-2025",
  };
  if (DIRECT_ALIASES[postId] && TRAVEL_RESOURCES_BY_POST[DIRECT_ALIASES[postId]]) {
    return TRAVEL_RESOURCES_BY_POST[DIRECT_ALIASES[postId]];
  }

  // Specific keyword fallback matching by destination before returning null (never leak an unrelated country)
  const lowerAll = `${postId} ${title || ""} ${tag || ""}`.toLowerCase();
  const lowerTitle = (title || "").toLowerCase();

  if (lowerAll.includes("delhi")) {
    return TRAVEL_RESOURCES_BY_POST["top-10-places-to-visit-in-delhi"];
  }
  if (lowerAll.includes("sapa")) {
    return TRAVEL_RESOURCES_BY_POST["sapa-trekking-planning-guide"];
  }
  if (lowerAll.includes("ninh binh")) {
    return TRAVEL_RESOURCES_BY_POST["ninh-binh-day-trip-guide"];
  }
  if (lowerAll.includes("da nang")) {
    return TRAVEL_RESOURCES_BY_POST["da-nang-beach-and-city-guide"];
  }
  if (lowerAll.includes("ho chi minh") || lowerAll.includes("saigon")) {
    return TRAVEL_RESOURCES_BY_POST["ho-chi-minh-city-first-time-guide"];
  }
  if (lowerAll.includes("hanoi")) {
    return TRAVEL_RESOURCES_BY_POST["hanoi-old-quarter-diaries"];
  }
  if (lowerAll.includes("vietnam") || lowerAll.includes("hoi an") || lowerAll.includes("ha long")) {
    return TRAVEL_RESOURCES_BY_POST["vietnam-secrets-2025"];
  }
  if (lowerAll.includes("chiang mai") || lowerAll.includes("chiang rai")) {
    return TRAVEL_RESOURCES_BY_POST["northern-thailand-chiang-mai-chiang-rai"];
  }
  if (lowerAll.includes("ayutthaya")) {
    return TRAVEL_RESOURCES_BY_POST["ayutthaya-day-trip-from-bangkok"];
  }
  if (lowerAll.includes("krabi")) {
    return TRAVEL_RESOURCES_BY_POST["krabi-travel-guide"];
  }
  if (lowerAll.includes("koh samui") || lowerAll.includes("samui")) {
    return TRAVEL_RESOURCES_BY_POST["koh-samui-travel-guide"];
  }
  if (lowerAll.includes("koh chang") || lowerAll.includes("bangkok") || lowerAll.includes("pattaya")) {
    return TRAVEL_RESOURCES_BY_POST["thailand-bangkok-pattaya-koh-chang"];
  }
  if (lowerAll.includes("phuket") || lowerAll.includes("thailand") || lowerAll.includes("thai")) {
    return TRAVEL_RESOURCES_BY_POST["phuket-expedition-guide"];
  }
  if (lowerAll.includes("cameron")) {
    return TRAVEL_RESOURCES_BY_POST["cameron-highlands-tea-plantations-guide"];
  }
  if (lowerAll.includes("sabah") || lowerAll.includes("borneo")) {
    return TRAVEL_RESOURCES_BY_POST["sabah-travel-planning-guide"];
  }
  if (lowerAll.includes("langkawi")) {
    return TRAVEL_RESOURCES_BY_POST["penang-to-langkawi-guide"];
  }
  if (lowerAll.includes("ipoh")) {
    return TRAVEL_RESOURCES_BY_POST["ipoh-caves-and-food-guide"];
  }
  if (lowerAll.includes("malacca") || lowerAll.includes("melaka")) {
    return TRAVEL_RESOURCES_BY_POST["malacca-heritage-walking-route"];
  }
  if (lowerAll.includes("kuala lumpur")) {
    return TRAVEL_RESOURCES_BY_POST["kuala-lumpur-free-things-to-do"];
  }
  if (lowerAll.includes("malaysia") || lowerAll.includes("penang")) {
    return TRAVEL_RESOURCES_BY_POST["malaysia-expedition-2025"];
  }
  if (lowerTitle.includes("amritsar") || lowerTitle.includes("punjab")) {
    return TRAVEL_RESOURCES_BY_POST["amritsar-grace-2025"];
  }
  if (lowerTitle.includes("kerala")) {
    return TRAVEL_RESOURCES_BY_POST["kerala-backwaters-2025"];
  }
  if (lowerTitle.includes("goa")) {
    return TRAVEL_RESOURCES_BY_POST["goa-vibrance-2025"];
  }
  if (lowerTitle.includes("rishikesh")) {
    return TRAVEL_RESOURCES_BY_POST["rishikesh-spiritual-haven"];
  }
  if (lowerTitle.includes("patal") || lowerTitle.includes("cave")) {
    return TRAVEL_RESOURCES_BY_POST["patal-bhuvneswar-cave-secrets"];
  }
  if (lowerTitle.includes("nainital")) {
    return TRAVEL_RESOURCES_BY_POST["nainital-heights-2025"];
  }
  if (lowerTitle.includes("photo") || lowerTitle.includes("camera") || lowerTitle.includes("iphone")) {
    return TRAVEL_RESOURCES_BY_POST["mobile-photography-masterclass"];
  }
  if (lowerTitle.includes("pack")) {
    return TRAVEL_RESOURCES_BY_POST["solo-asia-packing"];
  }
  if (lowerTitle.includes("slow")) {
    return TRAVEL_RESOURCES_BY_POST["slow-travel-philosophy"];
  }

  // Never show an unrelated country's checklist on an unmatched post
  return null;
}
