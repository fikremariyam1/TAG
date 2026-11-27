// Tadesse Asfaw Getahun Garage - Brand & Content Data

export const GARAGE_INFO = {
  name: "Tadesse Asfaw Getahun Garage",
  shortName: "Tadesse Garage",
  tagline: "Expert Care for Every Vehicle.",
  subTagline: "Professional Automotive Care. Every Make. Every Model.",
  category: "Automotive Repair & Maintenance",
  
  // Real Verified Contact & Location Information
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
  address: "Tadesse Asfaw Garage, Gondar",
  city: "Ethiopia",
  
  // Official Business Hours (International Time)
  openingHoursDisplay: "Every Day: 8:00 AM – 6:00 PM (International Time)",
  hoursSchedule: "Monday to Sunday: 8:00 AM – 6:00 PM (International Time)",
  
  socials: {
    facebook: "https://facebook.com",
    telegram: "https://t.me",
    instagram: "https://instagram.com"
  }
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
    src: "/images/service_bay.jpg",
    thumb: "/images/service_bay.jpg",
    span: "md:col-span-2 md:row-span-2"
  },
  {
    id: 2,
    title: "Workshop Yard",
    category: "Workshop Facility",
    description: "Vehicle holding and service yard",
    src: "/images/workshop_yard.jpg",
    thumb: "/images/workshop_yard.jpg",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    id: 3,
    title: "Main Entrance",
    category: "Facility",
    description: "Facility reception and parts entrance",
    src: "/images/facility_entrance.jpg",
    thumb: "/images/facility_entrance.jpg",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    id: 4,
    title: "Garage Compound",
    category: "Facility",
    description: "Secure perimeter and staging area",
    src: "/images/compound_view.jpg",
    thumb: "/images/compound_view.jpg",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    id: 5,
    title: "Aerial View",
    category: "Yard & Compound",
    description: "Elevated compound overview",
    src: "/images/aerial_compound.jpg",
    thumb: "/images/aerial_compound.jpg",
    span: "md:col-span-1 md:row-span-1"
  },
  {
    id: 6,
    title: "Street Access",
    category: "Facility",
    description: "Direct asphalt access road",
    src: "/images/street_view.jpg",
    thumb: "/images/street_view.jpg",
    span: "md:col-span-2 md:row-span-1"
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
