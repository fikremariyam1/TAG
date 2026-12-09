// Tadesse Asfaw Getahun Garage - Brand & Content Data

export const GARAGE_INFO = {
  name: "Tadesse Asfaw Getahun Garage",
  shortName: "Tadesse Garage",
  tagline: "Reliable Automotive Repair & Maintenance in Gondar, Ethiopia.",
  subTagline: "Professional Automotive Care. Every Make. Every Model.",
  category: "Automotive Repair & Maintenance",

  // Canonical Domain
  website: "https://tadessegarage.pro.et/",
  canonicalOrigin: "https://tadessegarage.pro.et",

  // Real Verified Contact & Location Information (NAP)
  phone: "+251 91 196 3302",
  phoneRaw: "+251911963302",
  whatsappNumber: "+251911963302",
  whatsappLink: "https://wa.me/251911963302",
  email: "tadesseasfawgetahungarage@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/QXPx436gKsKPYPZY8",
  googleMapsEmbed: "https://maps.google.com/maps?q=12.6195685,37.4618053&t=&z=16&ie=UTF8&iwloc=&output=embed",
  coordinates: {
    lat: 12.6195685,
    lng: 37.4618053
  },
  streetAddress: "Kebele 15",
  locality: "Gondar",
  region: "Amhara",
  country: "Ethiopia",
  countryCode: "ET",
  address: "Kebele 15, Gondar",
  city: "Ethiopia",
  fullAddress: "Kebele 15, Gondar, Ethiopia",

  // Official Business Hours (International Time)
  openingHoursDisplay: "Every Day: 8:00 AM – 6:00 PM",
  hoursSchedule: "Monday to Sunday: 8:00 AM – 6:00 PM",

  // Only verified external profiles (no generic placeholder social URLs)
  verifiedProfiles: []
};

export const SERVICES = [
  {
    id: "general-maintenance",
    title: "General Vehicle Maintenance",
    category: "Maintenance",
    icon: "Wrench",
    shortDesc: "Routine multi-point servicing, fluid top-ups, belt inspections, and tune-ups engineered to preserve vehicle longevity.",
    details: [
      "Multi-point safety inspection",
      "Drive belts, hoses & tensioner check",
      "Spark plug & ignition inspection",
      "Cabin air & intake filter renewal"
    ],
    recommendedInterval: "Every 5,000 – 10,000 km"
  },
  {
    id: "engine-diagnostics",
    title: "Engine Diagnostics",
    category: "Diagnostics",
    icon: "Cpu",
    shortDesc: "Advanced computer diagnostics scanning ECU fault codes, live sensor telemetry, and fuel trims for precise troubleshooting.",
    details: [
      "OBD-II comprehensive computer scanning",
      "Check engine light code clearing & root-cause diagnosis",
      "Oxygen & MAF sensor signal waveform testing",
      "Live data graphing & emission analysis"
    ],
    recommendedInterval: "At first Check Engine light or annual health check"
  },
  {
    id: "engine-repair",
    title: "Engine Repair",
    category: "Mechanical",
    icon: "Cog",
    shortDesc: "Complete mechanical repairs from timing belt replacements and head gaskets to precision engine rebuilds.",
    details: [
      "Timing belt / chain & water pump replacement",
      "Cylinder head gasket & valve repair",
      "Engine oil leak diagnosis & gasket resealing",
      "Complete engine overhaul & internal machining"
    ],
    recommendedInterval: "As needed based on diagnosis"
  },
  {
    id: "transmission-repair",
    title: "Transmission Repair & Maintenance",
    category: "Mechanical",
    icon: "Layers",
    shortDesc: "Precision servicing for automatic, manual, and CVT gearboxes, fluid flushes, clutch replacements, and valve body repairs.",
    details: [
      "Automatic transmission fluid (ATF) & filter flush",
      "Manual clutch disc, pressure plate & release bearing",
      "CVT gearbox servicing & computer calibration",
      "Transmission leak repair and solenoid checks"
    ],
    recommendedInterval: "Every 40,000 – 60,000 km"
  },
  {
    id: "brake-system",
    title: "Brake System Inspection & Repair",
    category: "Safety",
    icon: "Disc",
    shortDesc: "Safety maintenance covering brake pad renewals, rotor machining, caliper servicing, and ABS hydraulic system bleeding.",
    details: [
      "Ceramic & semi-metallic brake pad replacement",
      "Brake rotor / drum surface resurfacing & renewal",
      "Brake fluid moisture testing & DOT 4 bleeding",
      "ABS sensor & hydraulic unit diagnostics"
    ],
    recommendedInterval: "Every 15,000 km or upon squeal/vibration"
  },
  {
    id: "electrical-diagnostics",
    title: "Electrical System Diagnostics",
    category: "Diagnostics",
    icon: "Zap",
    shortDesc: "Systematic tracing and repair of wiring harnesses, parasitic battery drains, fuses, relay circuits, and control modules.",
    details: [
      "Parasitic draw current drain testing",
      "Alternator output & voltage regulator testing",
      "Short circuit & wiring harness pin testing",
      "ECU, BCM, and fuse module diagnostics"
    ],
    recommendedInterval: "Whenever electrical anomalies occur"
  },
  {
    id: "suspension-steering",
    title: "Suspension & Steering Repair",
    category: "Mechanical",
    icon: "Compass",
    shortDesc: "Restoring ride comfort and highway stability with shock absorber renewals, tie-rods, ball joints, and steering repairs.",
    details: [
      "Strut, shock absorber & spring replacement",
      "Tie-rod ends, ball joints & control arm bushings",
      "Power steering pump & electronic rack repairs",
      "Chassis noise elimination & ride height calibration"
    ],
    recommendedInterval: "Every 20,000 km or upon uneven tire wear"
  },
  {
    id: "cooling-ac",
    title: "Cooling System & AC Services",
    category: "Climate & Cooling",
    icon: "ThermometerSnowflake",
    shortDesc: "Air conditioning leak detection, refrigerant recharge, compressor repair, radiator flushing, and thermostat renewals.",
    details: [
      "AC refrigerant vacuuming, leak test & recharge",
      "Compressor clutch, condenser & evaporator repair",
      "Radiator flush & coolant temperature testing",
      "Thermostat & cooling fan motor replacement"
    ],
    recommendedInterval: "Annual spring/summer inspection"
  }
];

export const VALUES = [
  {
    title: "Professional Automotive Service",
    description: "Experienced technicians utilizing industry-standard repair techniques, digital diagnostics, and verified repair procedures for every vehicle.",
    icon: "ShieldAlert"
  },
  {
    title: "Solutions for All Car Brands",
    description: "From Japanese and European sedans to American trucks and modern SUVs, our workshop is equipped to service all makes and models.",
    icon: "Car"
  },
  {
    title: "Attention to Detail",
    description: "Every bolt, torque specification, fluid level, and electrical connection is double-checked against factory guidelines.",
    icon: "Crosshair"
  },
  {
    title: "Reliable Maintenance",
    description: "We focus on honest preventive upkeep to prolong your car's operational life and prevent unneeded road breakdowns.",
    icon: "Clock"
  },
  {
    title: "Customer-Focused Service",
    description: "Transparent explanations of repair needs, clear upfront estimates, and direct consultation with our lead mechanics before work begins.",
    icon: "Users"
  },
  {
    title: "Commitment to Quality",
    description: "We use dependable replacement parts, high-grade synthetic lubricants, and meticulous care so you drive away with complete confidence.",
    icon: "Award"
  }
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Book Your Appointment",
    description: "Contact us via online booking or WhatsApp and tell us what your vehicle needs, whether routine service or a specific symptom.",
    icon: "Calendar"
  },
  {
    step: "02",
    title: "Vehicle Inspection",
    description: "We perform a hands-on physical and computer inspection to accurately identify the root issue and prepare a clear plan.",
    icon: "Search"
  },
  {
    step: "03",
    title: "Professional Service",
    description: "Our technicians carry out the agreed maintenance or repair using proper tools and quality components.",
    icon: "Wrench"
  },
  {
    step: "04",
    title: "Final Check & Delivery",
    description: "Your vehicle undergoes a strict post-service verification and road check before being handed back, ready for the road.",
    icon: "CheckCircle"
  }
];

export const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Service Bay",
    category: "Workshop Facility",
    description: "Service bay with hydraulic lift",
    alt: "Service bay with hydraulic lift inside Tadesse Asfaw Getahun Garage in Gondar, Ethiopia",
    altAm: "በጎንደር ታደሰ አስፋው ጌታሁን ጋራዥ ውስጥ የሚገኝ የሃይድሮሊክ ማንሻ ሰርቪስ ክፍል",
    src: "/images/service_bay.jpg",
    webp: "/images/service_bay.webp",
    webp480: "/images/service_bay-480w.webp",
    thumb: "/images/service_bay-480w.webp",
    width: 768,
    height: 1024
  },
  {
    id: 2,
    title: "Workshop Yard",
    category: "Workshop Facility",
    description: "Vehicle holding and service yard",
    alt: "Vehicle service and holding yard at Tadesse Asfaw Getahun Garage in Kebele 15, Gondar",
    altAm: "በጎንደር ቀበሌ 15 የሚገኘው የታደሰ አስፋው ጌታሁን ጋራዥ የተሽከርካሪ መስሪያ ግቢ",
    src: "/images/workshop_yard.jpg",
    webp: "/images/workshop_yard.webp",
    webp480: "/images/workshop_yard-480w.webp",
    thumb: "/images/workshop_yard-480w.webp",
    width: 768,
    height: 1024
  },
  {
    id: 3,
    title: "Workshop Exterior",
    category: "Workshop Facility",
    description: "Workshop building from the road",
    alt: "Tadesse Asfaw Getahun Garage workshop exterior view in Kebele 15, Gondar, Ethiopia",
    altAm: "ከመንገድ የሚታይ የታደሰ አስፋው ጌታሁን ጋራዥ ውጫዊ ገጽታ በጎንደር",
    src: "/images/compound_view.jpg",
    webp: "/images/compound_view.webp",
    webp480: "/images/compound_view-480w.webp",
    thumb: "/images/compound_view-480w.webp",
    width: 1024,
    height: 768
  },
  {
    id: 4,
    title: "Main Entrance",
    category: "Facility",
    description: "Facility reception and parts entrance",
    alt: "Main entrance and customer reception area at Tadesse Asfaw Getahun Garage in Gondar",
    altAm: "በጎንደር የሚገኘው የታደሰ አስፋው ጌታሁን ጋራዥ ዋና መግቢያ",
    src: "/images/facility_entrance.jpg",
    webp: "/images/facility_entrance.webp",
    webp480: "/images/facility_entrance-480w.webp",
    thumb: "/images/facility_entrance-480w.webp",
    width: 768,
    height: 1024
  },
  {
    id: 5,
    title: "Garage Office",
    category: "Facility",
    description: "Customer reception and office",
    alt: "Customer service and reception office at Tadesse Asfaw Getahun Garage in Gondar, Ethiopia",
    altAm: "የደንበኞች መቀበያ ቢሮ በታደሰ አስፋው ጌታሁን ጋራዥ ጎንደር",
    src: "/images/office.jpg",
    webp: "/images/office.webp",
    webp480: "/images/office-480w.webp",
    thumb: "/images/office-480w.webp",
    width: 1024,
    height: 768
  },
  {
    id: 6,
    title: "Aerial View",
    category: "Yard & Compound",
    description: "Elevated compound overview",
    alt: "Elevated overview of Tadesse Asfaw Getahun Garage compound in Gondar, Ethiopia",
    altAm: "የታደሰ አስፋው ጌታሁን ጋራዥ አጠቃላይ የግቢው እይታ በጎንደር",
    src: "/images/aerial_compound.jpg",
    webp: "/images/aerial_compound.webp",
    webp480: "/images/aerial_compound-480w.webp",
    thumb: "/images/aerial_compound-480w.webp",
    width: 768,
    height: 1024
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    author: "Client Feedback (Placeholder #1)",
    carModel: "Toyota Land Cruiser Prado",
    service: "Full Engine Diagnostic & Timing Service",
    comment: "“Tadesse Garage diagnosed an intermittent engine misfire that two other shops couldn't locate. Clear explanation, honest price estimate, and the car runs smooth as new. Highly recommended for thorough automotive service.”",
    date: "Recent Customer"
  },
  {
    id: 2,
    author: "Client Feedback (Placeholder #2)",
    carModel: "Mercedes-Benz C-Class",
    service: "Suspension & Brake System Renewal",
    comment: "“Very professional handling of European vehicle electronics and brake overhaul. They kept me informed throughout the repair and completed the final check before handing the keys back.”",
    date: "Recent Customer"
  },
  {
    id: 3,
    author: "Client Feedback (Placeholder #3)",
    carModel: "Hyundai Tucson 2.0L",
    service: "Periodic Maintenance & AC Service",
    comment: "“Clean workshop, respectful staff, and timely turnaround. AC blows ice cold now and the regular service check gave me peace of mind for highway driving.”",
    date: "Recent Customer"
  },
  {
    id: 4,
    author: "Client Feedback (Placeholder #4)",
    carModel: "Ford Ranger Pickup",
    service: "Transmission & Drivetrain Maintenance",
    comment: "“Trustworthy garage where the mechanics actually listen to the problem. Solid workmanship and no surprise charges. This will be my regular garage going forward.”",
    date: "Recent Customer"
  }
];

export const VEHICLE_MAKES = [
  "Toyota",
  "Mercedes-Benz",
  "BMW",
  "Hyundai",
  "Nissan",
  "Ford",
  "Volkswagen",
  "Kia",
  "Mitsubishi",
  "Honda",
  "Land Rover / Range Rover",
  "Audi",
  "Suzuki",
  "Peugeot",
  "Renault",
  "Mazda",
  "Chevrolet",
  "Other Make"
];
