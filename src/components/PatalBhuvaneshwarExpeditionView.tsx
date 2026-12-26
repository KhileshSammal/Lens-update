import React, { useState, useMemo, memo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Info, 
  Plus, 
  Building, 
  Compass, 
  Receipt, 
  CreditCard,
  Sun,
  Coffee,
  Moon,
  UtensilsCrossed,
  Instagram,
  Youtube,
  AlertTriangle,
  Milestone
} from "lucide-react";
import { SocialShareButtons } from "./SocialShareButtons";
import { TripCopyBanner } from "./TripCopyBanner";
import { TripUtilityBar } from "./TripUtilityBar";
import { DestinationBlogLinkCard } from "./DestinationBlogLinkCard";
import { formatInlineText } from "../utils/formatText";

interface DayItinerary {
  day: number;
  date: string;
  city: string;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
  route: string;
  stop: string;
  food: string;
}

interface DirectoryHotel {
  name: string;
  location: string;
  feature: string;
}

interface DirectoryStop {
  name: string;
  location: string;
  description: string;
}

interface LedgerCategory {
  category: string;
  cost: string;
  detail: string;
  icon: React.ComponentType<any>;
}

interface LogEntry {
  item: string;
  cost: string;
  sub: string;
}

const ITINERARY_DATA: DayItinerary[] = [
  { 
    day: 1, 
    date: "Day 1: Rise to Nainital Lake Town", 
    city: "Kathgodam / Haldwani to Nainital", 
    theme: "Hills Transition & Lake View", 
    morning: "Begin early in Haldwani or the [Kathgodam Railway Station](https://www.irctc.co.in/) railhead. Secure your mountain-ready rental scooty or motorcycle (available through credible local sources like [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) located right at Kathgodam). Ascend from the plains into the lower Kumaon hills, feeling the temperature drop as winding valley roads reveal themselves.", 
    afternoon: "Reach Nainital and complete check-in. Spend the afternoon boating along peaceful [Naini Lake](https://www.google.com/maps/search/?api=1&query=Naini+Lake+Nainital) and walking along [Mall Road Nainital](https://www.google.com/maps/search/?api=1&query=Mall+Road+Nainital).", 
    evening: "Enjoy a scenic sunset overlooking the lake, dine at local hotspots near [Naina Devi Temple](https://www.google.com/maps/search/?api=1&query=Naina+Devi+Temple+Nainital), and settle in Nainital for Night 1.",
    route: "Ascending via [IRCTC](https://www.irctc.co.in/) railhead at Kathgodam into the winding lake-view Kumaon hills.",
    stop: "[Naini Lake](https://www.google.com/maps/search/?api=1&query=Naini+Lake+Nainital), [Naina Devi Temple](https://www.google.com/maps/search/?api=1&query=Naina+Devi+Temple+Nainital) & [Mall Road](https://www.google.com/maps/search/?api=1&query=Mall+Road+Nainital).",
    food: "Hot lakeside momos, bun tikki, and Kumaoni street snacks along Tibetan Market."
  },
  { 
    day: 2, 
    date: "Day 2: Sacred Ashram & Long Mountain Ridge Run", 
    city: "Nainital to Kainchi Dham to Almora to Patal Bhuvaneshwar", 
    theme: "Spiritual Stop, Heavy Drive & Rest", 
    morning: "06:00 AM Depart early from Nainital. Ride to [Kainchi Dham Ashram](https://www.google.com/maps/search/?api=1&query=Kainchi+Dham+Ashram+Uttarakhand) for tranquil morning darshan and quiet meditation at the revered mountain sanctuary.", 
    afternoon: "Depart Kainchi Dham, pause near [Khairna Market](https://www.google.com/maps/search/?api=1&query=Khairna+Uttarakhand) and Almora, and continue the long scenic highway ride toward Patal Bhuvaneshwar.", 
    evening: "Reach Patal Bhuvaneshwar, check into [Hotel Moon](https://www.google.com/maps/search/?api=1&query=Hotel+Moon+Patal+Bhuvaneshwar) / [BN Resort](https://www.google.com/maps/search/?api=1&query=BN+Resort+Patal+Bhuvaneshwar). Spend the evening resting after the ridge ride (rest only, no cave entry today).",
    route: "Scenic mountain highways passing [Kainchi Dham](https://www.google.com/maps/search/?api=1&query=Kainchi+Dham+Ashram+Uttarakhand) and Almora alpine ridges.",
    stop: "[Kainchi Dham Ashram](https://www.google.com/maps/search/?api=1&query=Kainchi+Dham+Ashram+Uttarakhand) darshan and remote Kumaon ridge navigation.",
    food: "Hot highway samosas near [Khairna](https://www.google.com/maps/search/?api=1&query=Khairna+Uttarakhand) and home-style mountain dinner at Patal Bhuvaneshwar."
  },
  { 
    day: 3, 
    date: "Day 3: Mystical Cave Descent & Stone Temples", 
    city: "Patal Bhuvaneshwar to Jageshwar Dham to Almora", 
    theme: "Subterranean Wonder & Ancient Forest Heritage", 
    morning: "08:00 AM Participate in morning darshan and guided descent inside the deep limestone cavern of [Patal Bhuvaneshwar Cave Temple](https://www.google.com/maps/search/?api=1&query=Patal+Bhuvaneshwar+Cave+Temple+Uttarakhand).", 
    afternoon: "Ride through dense deodar pine forests to reach the ancient stone-carved temple complex of [Jageshwar Dham](https://www.google.com/maps/search/?api=1&query=Jageshwar+Dham+Temple+Almora).", 
    evening: "Continue toward Almora, check into [Almora Heritage Retreat](https://www.google.com/maps/search/?api=1&query=Almora+Mall+Road+Uttarakhand), and stroll Almora's historic Mall Road before resting.",
    route: "Deodar valleys connecting [Patal Bhuvaneshwar](https://www.google.com/maps/search/?api=1&query=Patal+Bhuvaneshwar+Cave+Temple+Uttarakhand), [Jageshwar](https://www.google.com/maps/search/?api=1&query=Jageshwar+Dham+Temple+Almora), and Almora.",
    stop: "[Patal Bhuvaneshwar Caves](https://www.google.com/maps/search/?api=1&query=Patal+Bhuvaneshwar+Cave+Temple+Uttarakhand) & [Jageshwar Dham](https://www.google.com/maps/search/?api=1&query=Jageshwar+Dham+Temple+Almora).",
    food: "Steaming local-favorite [Sonam Momos](https://www.google.com/maps/search/?api=1&query=Sonam+Momos+Almora) and hot regional rhododendron tea."
  },
  { 
    day: 4, 
    date: "Day 4: Ridge Back-Run to Lake District", 
    city: "Almora to Nainital", 
    theme: "Valley Overlooks & Lakeside Return", 
    morning: "Capture crisp morning ridge views over the Almora valleys before checkout, then ride west back toward the Nainital lake district.", 
    afternoon: "Re-enter Nainital, check into your stay, and ride to tranquil viewpoints at [Sariyatal](https://www.google.com/maps/search/?api=1&query=Sariyatal+Nainital) and [Khurpatal Lake](https://www.google.com/maps/search/?api=1&query=Khurpatal+Lake+Nainital).", 
    evening: "Stroll beside [Naini Lake](https://www.google.com/maps/search/?api=1&query=Naini+Lake+Nainital) after dusk, enjoy comfort street food, and rest peacefully for Night 4.",
    route: "Westward Almora ridge return descending smoothly into the Nainital lakes.",
    stop: "[Sariyatal](https://www.google.com/maps/search/?api=1&query=Sariyatal+Nainital) & [Khurpatal](https://www.google.com/maps/search/?api=1&query=Khurpatal+Lake+Nainital) overlooks.",
    food: "Warm mountain snacks, hot ginger-lemon tea, and hearty Kumaoni thalis."
  },
  { 
    day: 5, 
    date: "Day 5: High-elevation Descent Loop Completion", 
    city: "Nainital to Haldwani", 
    theme: "Downhill Glides & Return", 
    morning: "Leisurely lake-view breakfast in Nainital before packing bags for the final mountain descent.", 
    afternoon: "Ride downhill via Jeolikote and Kathgodam, soaking in final valley bends along the Kumaon foothills.", 
    evening: "Return the rented two-wheeler safely to [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) near [Kathgodam Railhead](https://www.irctc.co.in/) and conclude the loop in Haldwani.",
    route: "Downhill descent back to Kathgodam ([IRCTC](https://www.irctc.co.in/)) and Haldwani plains.",
    stop: "Rental check-in at [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/) and Kathgodam return.",
    food: "Celebrate the loop with authentic Kumaoni Bal Mithai and Singauri sweets."
  }
];

const DIRECTORY_DATA = {
  hotels: [
    { name: "[Hotel Moon](https://www.google.com/maps/search/?api=1&query=Hotel+Moon+Patal+Bhuvaneshwar)", location: "Patal Bhuvaneshwar", feature: "Close to the cave, panoramic Himalayan vistas" },
    { name: "[BN Resort](https://www.google.com/maps/search/?api=1&query=BN+Resort+Patal+Bhuvaneshwar)", location: "Patal Bhuvaneshwar", feature: "Peaceful alpine setting, local organic food" },
    { name: "[Almora Heritage Retreat](https://www.google.com/maps/search/?api=1&query=Almora+Mall+Road+Uttarakhand)", location: "Almora Ridge", feature: "Forest viewpoints & quiet ridge stay" }
  ] as DirectoryHotel[],
  stops: [
    { name: "[Kathgodam Bike Rental Hub](https://uttarakhandbikerental.in/)", location: "Kathgodam Railhead", description: "Serviced mountain bikes and automatic scooties for Bhimtal, Nainital, Almora, and Patal Bhuvaneshwar ([uttarakhandbikerental.in](https://uttarakhandbikerental.in/))." },
    { name: "[Kainchi Dham Ashram](https://www.google.com/maps/search/?api=1&query=Kainchi+Dham+Ashram+Uttarakhand)", location: "Bhowali Highway", description: "World-famous serene spiritual retreat of Neem Karoli Baba." },
    { name: "[Jageshwar Dham](https://www.google.com/maps/search/?api=1&query=Jageshwar+Dham+Temple+Almora)", location: "Jageshwar Forest", description: "Cluster of 124 ancient stone-carved heritage temples." },
    { name: "[Patal Bhuvaneshwar Cave](https://www.google.com/maps/search/?api=1&query=Patal+Bhuvaneshwar+Cave+Temple+Uttarakhand)", location: "Patal Bhuvaneshwar", description: "Deep limestone cave with ancient mythological rock formations." },
    { name: "[Sonam Momos](https://www.google.com/maps/search/?api=1&query=Sonam+Momos+Almora)", location: "Almora Mall Road", description: "Local favorite serving legendary steamed Kumaon-style momos." }
  ] as DirectoryStop[]
};

const LEDGER_CATEGORIES: LedgerCategory[] = [
  { category: "Stays & Resorts", cost: "₹14,000", detail: "4 Nights Total at [Hotel Moon](https://www.google.com/maps/search/?api=1&query=Hotel+Moon+Patal+Bhuvaneshwar) / [BN Resort](https://www.google.com/maps/search/?api=1&query=BN+Resort+Patal+Bhuvaneshwar) (₹3,500 avg/night)", icon: Building },
  { category: "Fuel & Bike Upkeep", cost: "₹2,500", detail: "Mountain running via [Uttarakhand Bike Rental](https://uttarakhandbikerental.in/), petrol refills", icon: Compass },
  { category: "Food & Local Trails", cost: "₹3,500", detail: "Khairna Samosas, [Sonam Momos](https://www.google.com/maps/search/?api=1&query=Sonam+Momos+Almora), authentic Kumaoni dishes & tea", icon: UtensilsCrossed },
  { category: "Misc & Entry Fees", cost: "₹500", detail: "[Patal Bhuvaneshwar](https://www.google.com/maps/search/?api=1&query=Patal+Bhuvaneshwar+Cave+Temple+Uttarakhand) entrance, registered guides & parking", icon: Info },
];

const LOG_ENTRIES: LogEntry[] = [
  { item: "Accommodations (4 Nights)", cost: "₹14,000", sub: "[Hotel Moon](https://www.google.com/maps/search/?api=1&query=Hotel+Moon+Patal+Bhuvaneshwar) / [BN Resort](https://www.google.com/maps/search/?api=1&query=BN+Resort+Patal+Bhuvaneshwar) base rate (twin sharing split)" },
  { item: "Mountain Fuel & Rental Upkeep", cost: "₹2,500", sub: "Two-wheeler rental from Kathgodam ([uttarakhandbikerental.in](https://uttarakhandbikerental.in/)), refills & check" },
  { item: "Kumaoni Food Trails", cost: "₹3,500", sub: "Khairna Samosas, [Sonam Momos](https://www.google.com/maps/search/?api=1&query=Sonam+Momos+Almora), hot mountain tea & thalis" },
  { item: "Cave Guided Entrance", cost: "₹300", sub: "Mandatory local guide and cave access fee" },
  { item: "Secure Mountain Parking", cost: "₹100", sub: "Parking fees at temple checkpoints & Jageshwar" },
  { item: "Incidentals & Extras", cost: "₹100", sub: "Small cash payments along ridge checkposts" }
];

interface PatalBhuvaneshwarExpeditionViewProps {
  onBackToHome: () => void;
  onOpenBlog?: (postId: string) => void;
}

export const PatalBhuvaneshwarExpeditionView = memo(({ onBackToHome, onOpenBlog }: PatalBhuvaneshwarExpeditionViewProps) => {
  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);

  const activeDay = useMemo(() => ITINERARY_DATA[activeDayIdx], [activeDayIdx]);

  return (
    <div className="min-h-screen bg-bg text-text-main relative overflow-hidden font-sans selection:bg-amber-400 selection:text-black pt-24 pb-32 transition-colors duration-300">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        
        {/* Navigation back Header */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-between items-center gap-4 mb-16 pb-6 border-b border-border-main"
        >
          <button 
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 group text-text-dim hover:text-accent font-ui font-semibold text-xs uppercase tracking-widest transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Journeys
          </button>
          
          <SocialShareButtons title="Patal Bhuvaneshwar Expedition — Lens & Latitude" variant="minimal" />
        </motion.div>

        {/* Hero Banner Section */}
        <div className="relative rounded-[2.5rem] overflow-hidden mb-24 aspect-[16/8] md:aspect-[21/9] border border-border-main bg-zinc-950 always-dark shadow-xl">
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2000&fm=webp" 
            width={2000}
            height={900}
            alt="Ancient cedar pine forests and Himalayan mountain ranges surrounding Patal Bhuvaneshwar in Pithoragarh" 
            title="Patal Bhuvaneshwar Cedar Forests & Kumaon Himalayas — Uttarakhand Scooty Loop"
            className="w-full h-full object-cover brightness-[0.75]"
            loading="eager"
          decoding="async"
          fetchPriority="high"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />
          
          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] w-8 bg-amber-400/60"></div>
              <span className="text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase text-amber-400 font-ui">
                Series 05 • Uttarakhand Mountain Odyssey
              </span>
              <div className="h-[1px] w-8 bg-amber-400/60"></div>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-bold font-serif text-white tracking-tight leading-tight md:leading-none mb-5 md:mb-6">
              Patal <br/> <span className="text-amber-200 font-normal italic">Bhuvaneshwar</span>
            </h1>

            <p className="text-white/90 text-base md:text-lg font-normal max-w-4xl leading-relaxed mb-8 font-sans">
              A high-efficiency 5-Day mountain scooty loop tracing pristine ridges, ancient deodar sanctuaries, and mystical deep limestone caves.
            </p>

            <div className="flex gap-12 border-t border-white/15 pt-6 w-fit">
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1 font-semibold">Total Per Person Budget</span>
                <span className="text-lg md:text-2xl font-medium text-white italic font-serif">₹20,500</span>
              </div>
              <div className="w-[1px] h-10 bg-white/15"></div>
              <div>
                <span className="text-[9px] text-amber-300 uppercase tracking-widest block mb-1 font-semibold">Rider Profile</span>
                <span className="text-lg md:text-2xl font-medium text-white italic font-serif">Khilesh's Itinerary</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rider Prep & Safety Banner */}
        <section className="mb-24 bg-card-bg border border-border-main p-8 rounded-[2rem] flex flex-col md:flex-row gap-8 items-start md:items-center shadow-sm">
          <div className="p-4 rounded-2xl bg-amber-500/15 text-accent shrink-0">
            <AlertTriangle size={28} />
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-serif font-bold text-text-main italic">Rider Prep & Safety Protocols</h3>
            <div className="grid md:grid-cols-2 gap-8 text-sm text-text-dim leading-relaxed">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-accent mb-1 font-ui">Mechanical Check</span>
                Inspect brake pads, throttle response, and engine oil with {formatInlineText("[Uttarakhand Bike Rental](https://uttarakhandbikerental.in/)")} before tackling high-elevation loops.
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-accent mb-1 font-ui">Weather Shielding</span>
                Pack heavy thermal layers and riding windbreakers; mountain valley temperatures drop sharply after dusk.
              </div>
            </div>
          </div>
        </section>

        {/* Itinerary Navigator Section */}
        <section id="itinerary" className="mb-32 destination-itinerary-section">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Sidebar Navigation */}
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <div className="mb-6">
                <h2 className="text-3xl md:text-4xl font-serif text-text-main italic mb-2">The Journey</h2>
                <p className="text-text-dim text-[10px] font-bold uppercase tracking-widest font-ui">5 Days of High-altitude Trails</p>
              </div>

              <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {ITINERARY_DATA.map((item, idx) => {
                  const isActive = idx === activeDayIdx;
                  return (
                    <button
                      key={item.day}
                      onClick={() => setActiveDayIdx(idx)}
                      className={`w-full text-left p-5 rounded-2xl transition-all flex items-center justify-between border cursor-pointer ${
                        isActive 
                          ? "bg-amber-400 border-amber-400 text-slate-950 shadow-md translate-x-1" 
                          : "bg-card-bg border-border-main text-text-main hover:border-amber-400/50"
                      }`}
                    >
                      <div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest block mb-1 ${
                          isActive ? "text-slate-900" : "text-accent"
                        }`}>
                          Day 0{item.day}
                        </span>
                        <span className="font-bold text-sm md:text-base font-sans block leading-tight">
                          {item.city}
                        </span>
                      </div>
                      <Plus size={14} className={isActive ? "opacity-100" : "opacity-50"} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Panel */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div 
                  key={activeDay.day}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card-bg border border-border-main p-8 md:p-14 rounded-[2.5rem] min-h-[520px] flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex justify-between items-start mb-12 pb-6 border-b border-border-main">
                      <div>
                        <h3 className="text-2xl md:text-4xl font-serif text-text-main italic mb-2 leading-snug">
                          {activeDay.theme}
                        </h3>
                        <div className="flex items-center gap-1.5 text-accent text-[10px] font-bold uppercase tracking-widest font-ui">
                          <Calendar size={12} />
                          {activeDay.date}
                        </div>
                      </div>
                      <div className="h-12 w-12 rounded-xl bg-bg border border-border-main flex items-center justify-center text-lg font-bold italic text-accent font-serif shrink-0">
                        {activeDay.day}
                      </div>
                    </div>

                    {/* Mountain Details Block */}
                    <div className="mb-10 p-5 rounded-2xl bg-bg border border-border-main grid gap-4 md:grid-cols-3 text-xs">
                      <div>
                        <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim mb-1 font-ui">Ridge Route</span>
                        <p className="text-text-main font-sans font-medium">{formatInlineText(activeDay.route)}</p>
                      </div>
                      <div>
                        <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim mb-1 font-ui">Peak Target</span>
                        <p className="text-text-main font-sans font-medium">{formatInlineText(activeDay.stop)}</p>
                      </div>
                      <div>
                        <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim mb-1 font-ui">Food Trail</span>
                        <p className="text-accent font-sans italic font-medium">{formatInlineText(activeDay.food)}</p>
                      </div>
                    </div>

                    <div className="space-y-8">
                      {/* Morning */}
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all shrink-0">
                          <Sun size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim font-ui">Morning block</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.morning)}
                          </p>
                        </div>
                      </div>

                      {/* Midday */}
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all shrink-0">
                          <Coffee size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim font-ui">Midday block</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.afternoon)}
                          </p>
                        </div>
                      </div>

                      {/* Evening */}
                      <div className="flex gap-5 items-start group">
                        <div className="mt-0.5 p-2.5 rounded-xl bg-bg border border-border-main text-accent transition-all shrink-0">
                          <Moon size={16} />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-dim font-ui">Evening block</span>
                          <p className="text-text-main text-base md:text-lg leading-relaxed max-w-xl font-sans">
                            {formatInlineText(activeDay.evening)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-border-main flex items-center justify-between flex-wrap gap-3">
                    <span className="text-text-dim text-[10px] font-bold tracking-[0.2em] uppercase font-ui flex items-center gap-1.5">
                      <MapPin size={12} className="text-accent" /> {activeDay.city}
                    </span>
                    {activeDay.day === 3 && (
                      <span className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-3.5 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest border border-emerald-500/30 font-ui flex items-center gap-1.5">
                        <Milestone size={10} /> Ultimate Destination
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* Directory Stay & Cuisine Section */}
        <section id="directory" className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-serif italic text-text-main">Directory</h2>
            <div className="h-[1px] flex-grow bg-border-main"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Hotels */}
            <div className="bg-card-bg border border-border-main p-8 md:p-10 rounded-[2.5rem] shadow-sm">
              <div className="flex items-center gap-3 mb-10 text-accent">
                <Building size={20} />
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] font-ui">Accommodations</h3>
              </div>
              <div className="space-y-8">
                {DIRECTORY_DATA.hotels.map((h, i) => (
                  <div key={i} className="group">
                    <h4 className="text-xl font-semibold text-text-main mb-1 font-sans">
                      {formatInlineText(h.name)}
                    </h4>
                    <div className="flex justify-between items-center text-xs gap-4 flex-wrap">
                      <span className="text-text-dim font-medium uppercase tracking-widest font-ui">{h.location}</span>
                      <span className="text-accent italic font-serif font-medium">{h.feature}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Culinary Trail Stops & Experiences */}
            <div className="bg-card-bg border border-border-main p-8 md:p-10 rounded-[2.5rem] shadow-sm">
              <div className="flex items-center gap-3 mb-10 text-accent">
                <UtensilsCrossed size={20} />
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] font-ui">Kumaon Highlights</h3>
              </div>
              <div className="space-y-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {DIRECTORY_DATA.stops.map((r, i) => (
                  <div key={i} className="group border-b border-border-main pb-4 last:border-b-0">
                    <h4 className="text-lg font-semibold text-text-main mb-1 font-sans">
                      {formatInlineText(r.name)}
                    </h4>
                    <div className="flex flex-col gap-1 text-xs md:text-sm">
                      <span className="text-text-dim font-medium uppercase tracking-wider text-[10px] font-ui">{r.location}</span>
                      <span className="text-text-dim italic font-sans leading-relaxed">{formatInlineText(r.description)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Financial Section - The Ledger */}
        <section id="ledger" className="mb-32">
          <div className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-16 overflow-hidden shadow-sm">
            <div className="grid lg:grid-cols-12 gap-12 md:gap-16">
              
              {/* Category Breakdown */}
              <div className="lg:col-span-6">
                <h2 className="text-4xl md:text-5xl font-serif italic text-text-main mb-6">The Ledger</h2>
                <p className="text-text-dim leading-relaxed mb-10 text-sm md:text-base">
                  A comprehensive per-person budget of <span className="text-text-main font-semibold">₹20,500</span> designed for the 5-day mountain odyssey on a twin-sharing base.
                </p>
                
                <div className="space-y-6">
                  {LEDGER_CATEGORIES.map((c, i) => (
                    <div key={i} className="group">
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-bg border border-border-main text-accent group-hover:bg-amber-400 group-hover:text-slate-950 transition-colors duration-300">
                            <c.icon size={16} />
                          </div>
                          <span className="text-text-main uppercase tracking-widest text-xs font-bold font-ui">
                            {c.category}
                          </span>
                        </div>
                        <span className="text-lg font-semibold text-accent font-serif italic">
                          {c.cost}
                        </span>
                      </div>
                      <p className="text-xs text-text-dim ml-11 font-medium italic">
                        {formatInlineText(c.detail)}
                      </p>
                      <div className="h-[1px] w-full bg-border-main mt-4" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Log Ledger Panel */}
              <div className="lg:col-span-6">
                <div className="bg-bg rounded-[2rem] p-8 border border-border-main h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-8 border-b border-border-main pb-4">
                      <div className="flex items-center gap-2">
                        <Receipt size={18} className="text-accent" />
                        <h4 className="text-[10px] uppercase tracking-[0.25em] font-bold text-text-main font-ui">
                          Itemized Kumaon Outlay
                        </h4>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-text-dim block uppercase font-bold font-ui">Estimated Total</span>
                        <span className="text-sm font-bold text-accent font-mono">₹20,500 / Person</span>
                      </div>
                    </div>

                    <div className="space-y-5 max-h-[380px] overflow-y-auto pr-2 custom-scrollbar">
                      {LOG_ENTRIES.map((l, i) => (
                        <div key={i} className="border-b border-border-main pb-4 last:border-b-0">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-text-main font-semibold text-xs md:text-sm">
                              {l.item}
                            </span>
                            <span className="text-accent font-mono text-xs md:text-sm font-bold">
                              {l.cost}
                            </span>
                          </div>
                          <p className="text-xs text-text-dim font-medium italic">
                            {formatInlineText(l.sub)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border-main flex justify-between items-end">
                    <div>
                      <p className="text-accent text-[9px] tracking-[0.3em] uppercase font-bold mb-1.5 font-ui">
                        Budget Status
                      </p>
                      <p className="text-3xl font-bold italic text-text-main tracking-tight font-serif">
                        ₹20,500 <span className="text-sm text-text-dim not-italic uppercase font-bold ml-1">INR</span>
                      </p>
                    </div>
                    
                    <div className="h-14 w-14 rounded-full border border-emerald-500/30 flex items-center justify-center relative bg-emerald-500/10">
                      <span className="text-emerald-700 dark:text-emerald-400 font-bold text-[8px] uppercase tracking-widest font-ui">
                        Ready
                      </span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FULL BLOG ITINERARY LINK */}
        <DestinationBlogLinkCard 
          blogPostId="patal-bhuvneswar-cave-secrets"
          destinationLabel="Patal Bhuvaneshwar, Uttarakhand"
          onOpenBlog={onOpenBlog}
        />

        {/* CUSTOM ITINERARY PLANNER PROMO */}
        <TripUtilityBar
          tripId="patal-bhuvaneshwar-2025"
          tripTitle="Patal Bhuvaneshwar (2025)"
        />
        <TripCopyBanner destination="Patal Bhuvaneshwar (Kumaon Himalayas)" />

        {/* Social Connection Footer Panel */}
        <section className="bg-card-bg border border-border-main rounded-[2.5rem] p-8 md:p-12 shadow-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <h2 className="text-3xl md:text-5xl font-bold text-text-main font-serif italic mb-4">
                Social <br/><span className="text-accent not-italic font-normal">Handles</span>
              </h2>
              <h3 className="text-lg font-medium text-text-main mb-2 font-serif">
                Stay connected with Khilesh
              </h3>
              <p className="text-text-dim leading-relaxed text-xs md:text-sm max-w-lg font-sans">
                Follow high-definition updates, creative stories, reel insights, and cinematic travel diaries from this Patal Bhuvaneshwar trip across Instagram and YouTube.
              </p>
            </div>
            
            <div className="lg:col-span-5 w-full space-y-4">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-accent block font-ui">
                Active Chronicles Channels
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <a 
                  href="https://www.instagram.com/mr.khilesh__/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Follow Khilesh Sammal Patal Bhuvaneshwar travel reels on Instagram @mr.khilesh__"
                  className="bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-amber-400/60 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-amber-400 to-amber-200 p-2.5 rounded-xl text-black shrink-0">
                    <Instagram size={16} />
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim group-hover:text-accent transition-colors font-ui">Instagram</span>
                    <span className="block text-text-main font-semibold text-xs">@mr.khilesh__</span>
                  </div>
                </a>
                
                <a 
                  href="https://www.youtube.com/c/KhileshSammalVlogs2125" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Watch Khilesh Sammal Patal Bhuvaneshwar travel vlogs on YouTube"
                  className="bg-bg border border-border-main p-4 rounded-2xl flex items-center gap-3 hover:border-red-400/60 transition-all group"
                >
                  <div className="bg-gradient-to-tr from-red-500 to-red-400 p-2.5 rounded-xl text-white shrink-0">
                    <Youtube size={16} />
                  </div>
                  <div>
                    <span className="block text-[9px] font-bold uppercase tracking-widest text-text-dim group-hover:text-red-500 transition-colors font-ui">YouTube</span>
                    <span className="block text-text-main font-semibold text-xs">Khilesh Vlogs</span>
                  </div>
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Footer & Social Share */}
        <div className="mt-16 pt-8 border-t border-border-main flex flex-col sm:flex-row justify-between items-center gap-6">
          <button 
            onClick={onBackToHome}
            className="min-h-[44px] inline-flex items-center gap-2 border border-border-main text-text-main hover:border-amber-400 hover:text-accent px-6 py-3 rounded-md text-xs font-bold font-ui uppercase tracking-widest transition-all cursor-pointer"
          >
            <ArrowLeft size={14} /> Back to Journeys
          </button>
          <SocialShareButtons title="Patal Bhuvaneshwar Expedition — Lens & Latitude" />
        </div>

      </div>
    </div>
  );
});

PatalBhuvaneshwarExpeditionView.displayName = "PatalBhuvaneshwarExpeditionView";
