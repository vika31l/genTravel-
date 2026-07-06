// Gen.T sample itinerary dataset.
// Prices are per person, in USD, and are illustrative starting estimates —
// final costs are always confirmed with a specialist before booking.

const TOURS = [

  // ---------------- INBOUND: visiting Uzbekistan ----------------
  {
    id: "in-silkroad-classic",
    direction: "inbound",
    code: "TAS · SKD · BHK · KHI",
    title: "Silk Road Classics",
    days: 9,
    styles: ["culture", "food"],
    group: ["couple", "smallgroup", "family"],
    destinations: ["tashkent", "samarkand", "bukhara", "khiva"],
    description: "Tashkent, Samarkand, Bukhara, and Khiva — the full arc of Silk Road cities, with a local historian for each stop and evenings built around each city's own food traditions.",
    costs: { flight: 750, hotel: 900, transfer: 150, insurance: 60, visa: 50 }
  },
  {
    id: "in-chimgan-nature",
    direction: "inbound",
    code: "TAS · CHIMGAN",
    title: "Tashkent & the Chimgan Mountains",
    days: 6,
    styles: ["nature", "relaxation"],
    group: ["couple", "solo", "family"],
    destinations: ["tashkent", "chimgan"],
    description: "A short, easy introduction — Tashkent's modern and Soviet-era architecture, then three days hiking and unwinding in the Chimgan foothills an hour outside the city.",
    costs: { flight: 700, hotel: 500, transfer: 100, insurance: 40, visa: 50 }
  },
  {
    id: "in-silkroad-luxury",
    direction: "inbound",
    code: "TAS · SKD · BHK",
    title: "Deep Silk Road, Privately Guided",
    days: 12,
    styles: ["luxury", "culture"],
    group: ["couple", "solo"],
    destinations: ["samarkand", "bukhara"],
    description: "The classic route slowed down and elevated — boutique riads in restored merchant houses, a private car and guide throughout, and after-hours access to sites closed to day-trippers.",
    costs: { flight: 900, hotel: 2400, transfer: 300, insurance: 80, visa: 50 }
  },
  {
    id: "in-kyzylkum-expedition",
    direction: "inbound",
    code: "TAS · KYZYLKUM",
    title: "Nomadic Kyzylkum Desert Expedition",
    days: 8,
    styles: ["nature", "adventure"],
    group: ["smallgroup", "solo", "couple"],
    destinations: ["kyzylkum"],
    description: "Yurt camps on the edge of the Kyzylkum, a night on Aydar Lake, and a route planned around a nomadic family who've hosted travellers for three generations.",
    costs: { flight: 750, hotel: 700, transfer: 250, insurance: 60, visa: 50 }
  },
  {
    id: "in-fergana-artisans",
    direction: "inbound",
    code: "TAS · FERGANA VALLEY",
    title: "Fergana Valley Artisans Trail",
    days: 7,
    styles: ["culture", "food"],
    group: ["couple", "solo", "smallgroup"],
    destinations: ["fergana"],
    description: "Silk weaving in Margilan, ceramics in Rishtan, and home-hosted meals across the valley that rarely appears on standard Uzbekistan itineraries.",
    costs: { flight: 750, hotel: 550, transfer: 120, insurance: 50, visa: 50 }
  },

  // ---------------- OUTBOUND: departing Tashkent ----------------
  {
    id: "out-slow-italy",
    direction: "outbound",
    code: "TAS → FCO",
    title: "Slow Italy",
    days: 18,
    styles: ["luxury", "culture", "food"],
    group: ["couple", "family"],
    destinations: ["italy"],
    description: "Three weeks off the Amalfi crowds — Le Marche farmhouses, a private sommelier in Piedmont, and a villa outside Lucca with no other guests.",
    costs: { flight: 1200, hotel: 5400, transfer: 400, insurance: 150, visa: 120 }
  },
  {
    id: "out-japan-offseason",
    direction: "outbound",
    code: "TAS → KYO",
    title: "Japan, Off-Season",
    days: 14,
    styles: ["culture", "food"],
    group: ["family", "couple"],
    destinations: ["japan"],
    description: "Kyoto before the cherry blossoms, a ryokan reserved a year out, and three days in the Iya Valley most guidebooks skip entirely.",
    costs: { flight: 1400, hotel: 4200, transfer: 350, insurance: 140, visa: 60 }
  },
  {
    id: "out-cape-winelands",
    direction: "outbound",
    code: "TAS → CPT",
    title: "Cape to Winelands",
    days: 12,
    styles: ["luxury", "relaxation"],
    group: ["couple", "solo"],
    destinations: ["southafrica"],
    description: "A private driver-guide for the Cape, a working stay on a Franschhoek estate, and a final week in the Karoo under genuinely dark skies.",
    costs: { flight: 1600, hotel: 3600, transfer: 500, insurance: 130, visa: 100 }
  },
  {
    id: "out-andes-amazon",
    direction: "outbound",
    code: "TAS → UIO",
    title: "Andes to Amazon",
    days: 16,
    styles: ["nature", "adventure"],
    group: ["smallgroup", "solo"],
    destinations: ["ecuador"],
    description: "Quito's old town, a hacienda at altitude, then five days at a research-run lodge deep in the Ecuadorian Amazon.",
    costs: { flight: 1500, hotel: 2800, transfer: 450, insurance: 150, visa: 40 }
  },
  {
    id: "out-anatolia",
    direction: "outbound",
    code: "TAS → IST",
    title: "Anatolia, Unhurried",
    days: 11,
    styles: ["culture", "adventure"],
    group: ["couple", "solo", "smallgroup"],
    destinations: ["turkey"],
    description: "Istanbul for four days, then east — Cappadocia at dawn, a night with a nomadic family near Van, and the black-stone churches of Kars.",
    costs: { flight: 500, hotel: 1300, transfer: 200, insurance: 90, visa: 20 }
  },
  {
    id: "out-iceland-interior",
    direction: "outbound",
    code: "TAS → RKV",
    title: "Iceland's Interior",
    days: 9,
    styles: ["nature", "luxury"],
    group: ["couple", "solo"],
    destinations: ["iceland"],
    description: "The highland F-roads in a private 4x4, geothermal valleys with no signage, and three nights watching for aurora from a glass-roofed hut.",
    costs: { flight: 1300, hotel: 2700, transfer: 400, insurance: 110, visa: 100 }
  },
  {
    id: "out-himalayan-foothills",
    direction: "outbound",
    code: "TAS → KTM",
    title: "Himalayan Foothills",
    days: 15,
    styles: ["nature", "adventure"],
    group: ["smallgroup", "solo"],
    destinations: ["nepal"],
    description: "A slow trek through the Annapurna foothills with a private guide, tea-house stays chosen for their families rather than their views, and four days in the Kathmandu Valley's older towns.",
    costs: { flight: 900, hotel: 1200, transfer: 200, insurance: 130, visa: 30 }
  },
  {
    id: "out-peru-trail",
    direction: "outbound",
    code: "TAS → LIM",
    title: "Peru, Beyond the Trail",
    days: 13,
    styles: ["culture", "food"],
    group: ["family", "couple"],
    destinations: ["peru"],
    description: "Lima's food markets, a private train to a lesser-known Sacred Valley entrance, and two nights with a weaving cooperative outside Cusco.",
    costs: { flight: 1600, hotel: 2000, transfer: 350, insurance: 130, visa: 0 }
  },
  {
    id: "out-mozambique-coast",
    direction: "outbound",
    code: "TAS → MPM",
    title: "Mozambique Coast",
    days: 10,
    styles: ["relaxation", "luxury"],
    group: ["couple"],
    destinations: ["mozambique"],
    description: "A dhow crossing to a private island, a marine biologist-led reef survey, and a final stretch on the mainland with no set schedule at all.",
    costs: { flight: 1400, hotel: 2600, transfer: 400, insurance: 110, visa: 80 }
  }
];

function tourTotal(t){
  const c = t.costs;
  return c.flight + c.hotel + c.transfer + c.insurance + c.visa;
}

function lengthBucket(days){
  if (days <= 7) return "short";
  if (days <= 14) return "medium";
  return "long";
}

function budgetBucket(total){
  if (total < 2000) return 1;
  if (total < 4000) return 2;
  if (total < 6000) return 3;
  return 4;
}
