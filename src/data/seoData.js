import { GARAGE_INFO } from './garageData';

export const CANONICAL_ORIGIN = GARAGE_INFO.canonicalOrigin;

export const HOME_SEO = {
  en: {
    path: '/',
    lang: 'en',
    title: 'Tadesse Asfaw Getahun Garage | Car Repair in Gondar, Ethiopia',
    description:
      'Looking for a reliable garage in Gondar, Ethiopia? Visit Tadesse Asfaw Getahun Garage in Kebele 15 for car repair, computer diagnostics, and vehicle maintenance. Call +251 91 196 3302.',
    keywords:
      'Tadesse Garage, Tadesse Asfaw Getahun Garage, Tadesse Asfaw Garage, Garage in Gondar, Auto Garage in Gondar, Car Repair in Gondar, Automotive Service Center in Gondar, Best Garage in Gondar, Car Maintenance in Gondar, Vehicle Repair in Gondar, Car Mechanic in Gondar, Professional Car Repair Ethiopia, Automotive Services Ethiopia',
    ogTitle: 'Tadesse Asfaw Getahun Garage | Car Repair in Gondar, Ethiopia',
    ogDescription:
      'Reliable automotive repair, computer diagnostics, and vehicle maintenance in Kebele 15, Gondar, Ethiopia. Open every day 8:00 AM – 6:00 PM.',
    ogLocale: 'en_ET',
    alternatePath: '/am/',
  },
  am: {
    path: '/am/',
    lang: 'am',
    title: 'ታደሰ አስፋው ጌታሁን ጋራዥ | የመኪና ጥገና እና ሰርቪስ በጎንደር፣ ኢትዮጵያ',
    description:
      'ጋራዥ በጎንደር ይፈልጋሉ? ታደሰ አስፋው ጌታሁን ጋራዥ በጎንደር ቀበሌ 15 ለሁሉም ዓይነት መኪናዎች የኮምፒውተር ምርመራ፣ የመኪና ሰርቪስ እና የመኪና ጥገና አገልግሎት ይሰጣል። ይደውሉ +251 91 196 3302።',
    keywords:
      'ጋራዥ በጎንደር, የመኪና ጥገና በጎንደር, የመኪና ሰርቪስ በጎንደር, የመኪና ጋራዥ ኢትዮጵያ, ታደሰ አስፋው ጌታሁን ጋራዥ, ታደሰ ጋራዥ ጎንደር, የሞተር ጥገና በጎንደር, የመኪና ዲያግኖስቲክስ ጎንደር',
    ogTitle: 'ታደሰ አስፋው ጌታሁን ጋራዥ | የመኪና ጥገና በጎንደር፣ ኢትዮጵያ',
    ogDescription:
      'በጎንደር ቀበሌ 15 የተሟላ የመኪና ሰርቪስ፣ የኮምፒውተር ዲያግኖስቲክስ እና ታማኝ የመኪና ጥገና። በየቀኑ ከ8:00 AM እስከ 6:00 PM ክፍት ነው።',
    ogLocale: 'am_ET',
    alternatePath: '/',
  },
};

export const SERVICE_PAGES = [
  {
    slug: 'general-car-repair',
    path: '/services/general-car-repair/',
    name: 'General Car Repair',
    serviceId: 'engine-repair',
    bookingValue: 'Engine Repair',
    title: 'General Car Repair in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Dependable general car repair in Kebele 15, Gondar, Ethiopia. Tadesse Asfaw Getahun Garage handles mechanical, cooling, transmission, and drivetrain repairs for all makes and models.',
    keywords:
      'Car Repair in Gondar, Auto Repair Shop Ethiopia, Vehicle Repair in Gondar, Car Mechanic in Gondar, Reliable car repair garage in Gondar, Tadesse Asfaw Getahun Garage',
    h1: 'General Car Repair in Gondar, Ethiopia',
    eyebrow: 'Kebele 15, Gondar • Mechanical & Workshop Repairs',
    lead: 'When your vehicle develops mechanical trouble, strange noises, fluid leaks, or cooling issues, Tadesse Asfaw Getahun Garage provides thorough car repair in Kebele 15, Gondar for sedans, SUVs, pickups, and commercial vehicles.',
    heroImage: '/images/service_bay.jpg',
    heroWebp: '/images/service_bay.webp',
    heroWebp480: '/images/service_bay-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Service bay with hydraulic lift for general car repair at Tadesse Asfaw Getahun Garage in Gondar, Ethiopia',
    included: [
      'Mechanical troubleshooting for unusual engine, drivetrain, and undercarriage noises',
      'Cooling system repairs including radiator flush, thermostat, hoses, and fan motors',
      'Manual, automatic, and CVT transmission servicing, fluid flushes, and clutch replacement',
      'Oil and coolant leak tracing, gasket resealing, and seal replacements',
      'Drive belt, tensioner, and water pump inspection and replacement',
      'Post-repair inspection and road verification before vehicle handover'
    ],
    whenToVisit: [
      'Visible oil, coolant, or transmission fluid spots under your parked vehicle',
      'Engine temperature rising above normal operating range in Gondar traffic or hills',
      'Slipping gears, delayed shifting, or rough clutch engagement',
      'Knocking, grinding, or rattling sounds when accelerating or turning'
    ],
    localContext:
      'Driving around Gondar and across northern Ethiopia puts real mechanical demand on cooling systems, clutches, and drivetrains. At our Kebele 15 workshop, our mechanics inspect the root cause before recommending repairs and walk you through what needs attention.',
    relatedServices: ['vehicle-maintenance', 'engine-repair', 'automotive-diagnostics', 'brake-system-repair'],
    relatedGuides: ['common-vehicle-problems-and-solutions', 'when-should-you-service-your-vehicle']
  },
  {
    slug: 'vehicle-maintenance',
    path: '/services/vehicle-maintenance/',
    name: 'Vehicle Maintenance',
    serviceId: 'general-maintenance',
    bookingValue: 'General Vehicle Maintenance',
    title: 'Vehicle Maintenance in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Routine car maintenance and preventive servicing in Gondar, Ethiopia. Oil and filter changes, belt checks, fluid top-ups, and multi-point inspections at Tadesse Asfaw Getahun Garage.',
    keywords:
      'Car Maintenance in Gondar, Vehicle Maintenance Ethiopia, Professional vehicle maintenance in Gondar, Car Service Center Ethiopia, Garage in Gondar',
    h1: 'Vehicle Maintenance & Routine Car Servicing in Gondar',
    eyebrow: 'Kebele 15, Gondar • Preventive Upkeep',
    lead: 'Consistent preventive maintenance keeps your car reliable and helps avoid expensive breakdowns on the road. Visit Tadesse Asfaw Getahun Garage in Kebele 15, Gondar for routine oil service, filter renewals, and multi-point checks.',
    heroImage: '/images/workshop_yard.jpg',
    heroWebp: '/images/workshop_yard.webp',
    heroWebp480: '/images/workshop_yard-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Vehicle maintenance yard at Tadesse Asfaw Getahun Garage in Kebele 15, Gondar, Ethiopia',
    included: [
      'Engine oil and oil filter replacement matched to vehicle manufacturer requirements',
      'Air intake filter, cabin air filter, and fuel filter inspection or renewal',
      'Multi-point fluid checks (coolant, brake fluid, power steering, and transmission fluid)',
      'Drive belts, radiator hoses, battery terminals, and spark plug inspection',
      'Tire condition, brake pad thickness, and suspension visual safety check',
      'Recommended service interval guidance (typically every 5,000 – 10,000 km depending on driving conditions)'
    ],
    whenToVisit: [
      'Every 5,000 to 10,000 km for routine oil, filter, and safety inspection',
      'Before long highway trips out of Gondar toward Bahir Dar, Debark, or Addis Ababa',
      'If fuel consumption has noticeably increased or idle feels slightly rough',
      'After dusty-season driving when air and cabin filters clog more quickly'
    ],
    localContext:
      'Dusty roads, elevation changes, and stop-and-go city driving in Gondar accelerate wear on engine oil, air filters, and cooling systems. Regular preventive checks at our Kebele 15 service center protect engine longevity across Toyota, Hyundai, Mercedes-Benz, Nissan, Ford, and other makes.',
    relatedServices: ['automotive-diagnostics', 'brake-system-repair', 'general-car-repair', 'suspension-and-steering-repair'],
    relatedGuides: ['basic-vehicle-maintenance-tips', 'when-should-you-service-your-vehicle']
  },
  {
    slug: 'engine-repair',
    path: '/services/engine-repair/',
    name: 'Engine Repair',
    serviceId: 'engine-repair',
    bookingValue: 'Engine Repair',
    title: 'Engine Repair in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Professional engine repair in Gondar, Ethiopia. Timing belts, head gaskets, valve work, oil leak sealing, and engine rebuilds at Tadesse Asfaw Getahun Garage in Kebele 15.',
    keywords:
      'Engine Repair Gondar, Car Mechanic in Gondar, Professional Car Repair Ethiopia, Reliable car repair garage in Gondar, Tadesse Asfaw Getahun Garage',
    h1: 'Engine Repair & Mechanical Overhaul in Gondar, Ethiopia',
    eyebrow: 'Kebele 15, Gondar • Engine Mechanical Specialists',
    lead: 'From timing belt and water pump replacements to cylinder head gasket repairs and full engine overhauls, Tadesse Asfaw Getahun Garage delivers careful, methodical engine repair in Gondar for petrol and diesel vehicles.',
    heroImage: '/images/about.jpg',
    heroWebp: '/images/about.webp',
    heroWebp480: '/images/about-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Automotive engine repair and servicing workshop at Tadesse Asfaw Getahun Garage in Gondar',
    included: [
      'Timing belt, timing chain, tensioner, and water pump replacement',
      'Cylinder head gasket replacement and valve assembly servicing',
      'Engine oil leak diagnosis and valve cover, sump, or crank seal resealing',
      'Compression testing, cooling circuit pressure checks, and overheating repair',
      'Complete engine teardown, inspection, and internal mechanical overhaul when required',
      'Careful torque verification and post-repair test run'
    ],
    whenToVisit: [
      'Persistent overheating, white exhaust smoke, or coolant mixing with engine oil',
      'Knocking, tapping, or metallic ticking sounds coming from the engine bay',
      'Noticeable loss of engine power, heavy oil consumption, or hard cold starts',
      'Approaching manufacturer mileage interval for timing belt replacement'
    ],
    localContext:
      'Engine problems should never be guessed at. At Tadesse Asfaw Getahun Garage in Kebele 15, Gondar, we combine physical mechanical inspection with computer diagnostics so we pinpoint whether an issue requires a sensor/ignition fix or mechanical engine repair.',
    relatedServices: ['automotive-diagnostics', 'general-car-repair', 'vehicle-maintenance', 'electrical-system-repair'],
    relatedGuides: ['signs-your-car-needs-engine-repair', 'common-vehicle-problems-and-solutions']
  },
  {
    slug: 'automotive-diagnostics',
    path: '/services/automotive-diagnostics/',
    name: 'Automotive Diagnostics',
    serviceId: 'engine-diagnostics',
    bookingValue: 'Engine Diagnostics',
    title: 'Automotive Diagnostics in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Computerized OBD-II automotive diagnostics in Gondar, Ethiopia. Check Engine light scanning, live sensor telemetry, and fault troubleshooting at Tadesse Asfaw Getahun Garage.',
    keywords:
      'Automotive Service Center in Gondar, Car Diagnostics Gondar, Check Engine Light Gondar, Auto Garage in Gondar, Automotive Services Ethiopia',
    h1: 'Computerized Automotive Diagnostics in Gondar, Ethiopia',
    eyebrow: 'Kebele 15, Gondar • OBD-II & Sensor Telemetry',
    lead: 'Modern vehicles rely on dozens of electronic sensors and control modules. Our computerized automotive diagnostics service in Gondar identifies exact fault codes and live sensor behavior before replacing parts unnecessarily.',
    heroImage: '/images/facility_entrance.jpg',
    heroWebp: '/images/facility_entrance.webp',
    heroWebp480: '/images/facility_entrance-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Tadesse Asfaw Getahun Garage main entrance and diagnostic service facility in Gondar, Ethiopia',
    included: [
      'Comprehensive OBD-II fault code scanning across engine, transmission, and ABS modules',
      'Check Engine light root-cause troubleshooting (not just resetting warning lights)',
      'Live telemetry review for oxygen (O2) sensors, MAF/MAP sensors, and fuel trims',
      'Ignition misfire, injector balance, and emission-related fault analysis',
      'Pre-purchase or annual vehicle health diagnostic check',
      'Clear explanation of diagnostic findings before repair work begins'
    ],
    whenToVisit: [
      'Check Engine, ABS, traction control, or transmission warning lights on the dashboard',
      'Rough idling, hesitation under acceleration, or sudden drop in fuel economy',
      'Intermittent stalling or hard starting when the engine is warm or cold',
      'Before buying a used vehicle in Gondar or surrounding towns'
    ],
    localContext:
      'Clearing a warning light without fixing the underlying fault only delays a breakdown. Located in Kebele 15, Gondar, Tadesse Asfaw Getahun Garage interprets live sensor data and performs physical verification to solve issues accurately the first time.',
    relatedServices: ['electrical-system-repair', 'engine-repair', 'vehicle-maintenance', 'general-car-repair'],
    relatedGuides: ['signs-your-car-needs-engine-repair', 'common-vehicle-problems-and-solutions']
  },
  {
    slug: 'brake-system-repair',
    path: '/services/brake-system-repair/',
    name: 'Brake System Repair',
    serviceId: 'brake-system',
    bookingValue: 'Brake System Inspection & Repair',
    title: 'Brake System Repair in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Brake inspection, pad replacement, rotor servicing, ABS diagnostics, and brake fluid bleeding in Gondar, Ethiopia at Tadesse Asfaw Getahun Garage in Kebele 15.',
    keywords:
      'Brake Repair Gondar, Car Repair in Gondar, Vehicle Repair in Gondar, Trusted automotive service center in Gondar, Car Mechanic in Gondar',
    h1: 'Brake System Inspection & Repair in Gondar, Ethiopia',
    eyebrow: 'Kebele 15, Gondar • Vehicle Safety Systems',
    lead: 'Reliable braking is essential on Gondar’s steep grades and busy streets. Tadesse Asfaw Getahun Garage provides thorough brake pad replacement, rotor and drum servicing, hydraulic line inspection, and ABS diagnostics.',
    heroImage: '/images/compound_view.jpg',
    heroWebp: '/images/compound_view.webp',
    heroWebp480: '/images/compound_view-480w.webp',
    heroWidth: 1024,
    heroHeight: 768,
    heroAlt: 'Tadesse Asfaw Getahun Garage workshop exterior in Kebele 15, Gondar, Ethiopia',
    included: [
      'Front and rear brake pad and brake shoe inspection and replacement',
      'Brake disc (rotor) and brake drum inspection, resurfacing, or replacement',
      'Brake caliper sliding pin cleaning, lubrication, and seal checks',
      'Brake fluid moisture inspection and DOT 4 hydraulic system bleeding',
      'ABS wheel speed sensor and hydraulic unit fault diagnosis',
      'Parking brake adjustment and post-service stopping inspection'
    ],
    whenToVisit: [
      'High-pitched squealing, grinding, or scraping sounds when pressing the brake pedal',
      'Steering wheel or pedal vibration while braking downhill',
      'Soft, spongy, or unusually low brake pedal feel',
      'Vehicle pulling to one side when braking, or an illuminated ABS / Brake warning light'
    ],
    localContext:
      'Gondar’s hilly roads put extra thermal and mechanical load on brake pads, rotors, and brake fluid. Have your braking system inspected every 15,000 km—or immediately if you notice noise or pedal changes—at our Kebele 15 workshop.',
    relatedServices: ['suspension-and-steering-repair', 'vehicle-maintenance', 'general-car-repair', 'automotive-diagnostics'],
    relatedGuides: ['basic-vehicle-maintenance-tips', 'when-should-you-service-your-vehicle']
  },
  {
    slug: 'suspension-and-steering-repair',
    path: '/services/suspension-and-steering-repair/',
    name: 'Suspension and Steering Repair',
    serviceId: 'suspension-steering',
    bookingValue: 'Suspension & Steering Repair',
    title: 'Suspension & Steering Repair in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Shock absorber replacement, tie-rods, ball joints, control arm bushings, and steering repair in Gondar, Ethiopia at Tadesse Asfaw Getahun Garage.',
    keywords:
      'Suspension Repair Gondar, Steering Repair Gondar, Car Repair in Gondar, Auto Garage in Gondar, Vehicle Maintenance Ethiopia',
    h1: 'Suspension & Steering Repair in Gondar, Ethiopia',
    eyebrow: 'Kebele 15, Gondar • Ride Stability & Handling',
    lead: 'Rough roads and potholes can quickly wear out shock absorbers, bushings, ball joints, and steering linkages. Tadesse Asfaw Getahun Garage restores safe handling and ride comfort for cars, SUVs, and pickups in Gondar.',
    heroImage: '/images/aerial_compound.jpg',
    heroWebp: '/images/aerial_compound.webp',
    heroWebp480: '/images/aerial_compound-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Compound overview of Tadesse Asfaw Getahun Garage in Kebele 15, Gondar, Ethiopia',
    included: [
      'Shock absorber, strut, mount, and coil spring inspection and replacement',
      'Tie-rod end, ball joint, stabilizer link, and control arm bushing replacement',
      'Power steering pump, fluid line, and steering rack inspection and repair',
      'Undercarriage clunk, rattle, and chassis noise troubleshooting',
      'Inspection for uneven tire wear caused by worn suspension components'
    ],
    whenToVisit: [
      'Clunking or knocking noises over bumps, cobblestones, or speed breakers',
      'Excessive bouncing after hitting a dip, or nose-diving during braking',
      'Loose steering wheel play, stiff steering, or whining power steering pump',
      'Rapid or uneven tire tread wear on inner or outer tire edges'
    ],
    localContext:
      'Driving on mixed paved and unpaved roads around Gondar and the Amhara region tests suspension joints and shock absorbers daily. Early replacement of worn tie-rods or ball joints prevents tire damage and protects steering control.',
    relatedServices: ['brake-system-repair', 'general-car-repair', 'vehicle-maintenance'],
    relatedGuides: ['common-vehicle-problems-and-solutions', 'basic-vehicle-maintenance-tips']
  },
  {
    slug: 'electrical-system-repair',
    path: '/services/electrical-system-repair/',
    name: 'Electrical System Repair',
    serviceId: 'electrical-diagnostics',
    bookingValue: 'Electrical System Diagnostics',
    title: 'Electrical System Repair in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Automotive electrical repair and diagnostics in Gondar, Ethiopia. Battery testing, alternator repair, starter troubleshooting, wiring, and fuse box checks at Tadesse Asfaw Getahun Garage.',
    keywords:
      'Car Electrical Repair Gondar, Auto Electrician Gondar, Car Mechanic in Gondar, Automotive Services Ethiopia, Garage in Gondar',
    h1: 'Automotive Electrical System Diagnostics & Repair in Gondar',
    eyebrow: 'Kebele 15, Gondar • Charging, Starting & Wiring',
    lead: 'Electrical faults can leave a vehicle stranded unexpectedly. At Tadesse Asfaw Getahun Garage in Kebele 15, Gondar, we systematically trace wiring issues, battery drains, alternator charging faults, and relay or module failures.',
    heroImage: '/images/office.jpg',
    heroWebp: '/images/office.webp',
    heroWebp480: '/images/office-480w.webp',
    heroWidth: 1024,
    heroHeight: 768,
    heroAlt: 'Customer office and service desk at Tadesse Asfaw Getahun Garage in Gondar, Ethiopia',
    included: [
      'Battery health testing, terminal cleaning, and parasitic draw (overnight drain) tracing',
      'Alternator output and voltage regulator testing and repair',
      'Starter motor circuit inspection and ignition switch troubleshooting',
      'Short-circuit tracing, wiring harness repair, and fuse/relay module diagnostics',
      'ECU, BCM, and lighting or accessory circuit checks'
    ],
    whenToVisit: [
      'Slow engine cranking or a battery that repeatedly goes dead overnight',
      'Battery warning light glowing on the dashboard or flickering headlights',
      'Blown fuses, non-working power windows, wipers, or cooling fans',
      'Intermittent electrical shutdowns or burning smell from wiring'
    ],
    localContext:
      'Before replacing an expensive battery or alternator, our Kebele 15 technicians test charging voltage, starter draw, and wiring continuity so you only fix what is genuinely faulty.',
    relatedServices: ['automotive-diagnostics', 'engine-repair', 'vehicle-maintenance'],
    relatedGuides: ['common-vehicle-problems-and-solutions', 'when-should-you-service-your-vehicle']
  }
];

export const GUIDE_ARTICLES = [
  {
    slug: 'basic-vehicle-maintenance-tips',
    path: '/guides/basic-vehicle-maintenance-tips/',
    title: 'Basic Vehicle Maintenance Tips for Drivers in Gondar | Tadesse Garage',
    metaDescription:
      'Practical basic vehicle maintenance tips for Ethiopian driving conditions: oil checks, coolant, air filters, tire pressure, and brake checks from Tadesse Asfaw Getahun Garage in Gondar.',
    keywords:
      'Basic Vehicle Maintenance Tips, Car Maintenance in Gondar, Vehicle Maintenance Ethiopia, Auto Care Gondar',
    h1: 'Basic Vehicle Maintenance Tips for Everyday Reliability',
    category: 'Preventive Care',
    readTime: '4 min read',
    publishedDate: '2026-12-09',
    excerpt:
      'Simple, practical checks every car owner in Gondar can follow between workshop visits to protect engine health, brakes, and tires.',
    heroImage: '/images/workshop_yard.jpg',
    heroWebp: '/images/workshop_yard.webp',
    heroWebp480: '/images/workshop_yard-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Vehicle maintenance yard at Tadesse Asfaw Getahun Garage in Gondar, Ethiopia',
    sections: [
      {
        heading: '1. Check Engine Oil Level & Condition Regularly',
        body: 'Check your dipstick on level ground when the engine has cooled for a few minutes. Clean oil lubricates moving internal parts and carries heat away. Dark, gritty, or low oil signals it is time for an oil and filter service rather than simply topping off.'
      },
      {
        heading: '2. Never Ignore the Cooling System',
        body: 'In hilly terrain around Gondar, engines work hard on climbs. Inspect the coolant reservoir level (never open a hot radiator cap) and watch for green, pink, or rusty stains under the car. Using proper coolant instead of plain tap water helps prevent internal radiator corrosion.'
      },
      {
        heading: '3. Keep Air & Cabin Filters Clean in Dusty Conditions',
        body: 'Dusty roads restrict airflow into the engine if the air filter clogs. A clogged air filter reduces power and increases fuel consumption. Having the filter inspected during routine maintenance keeps combustion clean.'
      },
      {
        heading: '4. Inspect Tire Pressure, Tread & Brake Feel',
        body: 'Under-inflated tires heat up faster, wear unevenly, and lengthen braking distances. Check tire pressure when tires are cold, look for uneven edge wear (a common sign of worn suspension bushings or alignment drift), and pay attention to any new brake squeal.'
      },
      {
        heading: '5. Watch Dashboard Warning Lights Early',
        body: 'An illuminated Check Engine, Battery, Oil Pressure, or ABS light is an early warning. Addressing a fault code promptly often prevents minor sensor or fluid problems from turning into major mechanical repairs.'
      }
    ],
    relatedServiceSlugs: ['vehicle-maintenance', 'brake-system-repair', 'automotive-diagnostics']
  },
  {
    slug: 'signs-your-car-needs-engine-repair',
    path: '/guides/signs-your-car-needs-engine-repair/',
    title: 'Signs Your Car Needs Engine Repair | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Learn the warning signs your car needs engine repair or diagnostics: knocking noises, overheating, exhaust smoke, oil leaks, and power loss. Service available in Gondar, Ethiopia.',
    keywords:
      'Signs Your Car Needs Engine Repair, Engine Repair Gondar, Car Mechanic in Gondar, Vehicle Repair in Gondar',
    h1: 'Signs Your Car Needs Engine Repair or Diagnostics',
    category: 'Diagnostics & Engine',
    readTime: '4 min read',
    publishedDate: '2026-12-09',
    excerpt:
      'Knowing the early symptoms of engine trouble—from unusual knocking sounds to overheating—can save your engine from severe internal damage.',
    heroImage: '/images/about.jpg',
    heroWebp: '/images/about.webp',
    heroWebp480: '/images/about-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Engine repair and inspection bay at Tadesse Asfaw Getahun Garage in Gondar',
    sections: [
      {
        heading: '1. Persistent Check Engine Light or Rough Idling',
        body: 'A steady or flashing Check Engine light, combined with shaking at idle or hesitation on hills, points to misfires, ignition faults, fuel delivery issues, or sensor failures. A flashing Check Engine light means you should reduce load and have the car inspected promptly.'
      },
      {
        heading: '2. Overheating or Coolant Loss',
        body: 'If the temperature gauge climbs into the red zone or you keep adding coolant, stop driving safely and let the engine cool. Causes range from a stuck thermostat or failing radiator fan to a leaking water pump or blown cylinder head gasket.'
      },
      {
        heading: '3. Unusual Exhaust Smoke Colors',
        body: 'Thick white steamy smoke after warm-up can indicate coolant entering combustion chambers; blue-gray smoke suggests oil burning past worn piston rings or valve seals; heavy black smoke typically points to overly rich fuel mixture or clogged air/fuel components.'
      },
      {
        heading: '4. Knocking, Tapping, or Squealing Under the Hood',
        body: 'Rhythmic metallic knocking that speeds up with engine RPM warrants immediate inspection. High-pitched belt squealing may indicate a worn serpentine belt or failing tensioner bearing.'
      },
      {
        heading: '5. Visible Oil Leaks or Drop in Oil Pressure',
        body: 'Fresh oil puddles under the engine bay or an illuminated oil pressure warning light should never be ignored. Low oil pressure rapidly damages crankshaft bearings and camshafts.'
      }
    ],
    relatedServiceSlugs: ['engine-repair', 'automotive-diagnostics', 'general-car-repair']
  },
  {
    slug: 'when-should-you-service-your-vehicle',
    path: '/guides/when-should-you-service-your-vehicle/',
    title: 'When Should You Service Your Vehicle? | Tadesse Asfaw Getahun Garage',
    metaDescription:
      'Service interval guide for car owners in Ethiopia: when to change oil, inspect brakes, service transmissions, check suspension, and run diagnostics in Gondar.',
    keywords:
      'When Should You Service Your Vehicle, Car Service Center Ethiopia, Car Maintenance in Gondar, Vehicle Maintenance Ethiopia',
    h1: 'When Should You Service Your Vehicle? Practical Interval Guide',
    category: 'Service Intervals',
    readTime: '4 min read',
    publishedDate: '2026-12-09',
    excerpt:
      'How mileage, dust, hills, and stop-and-go city driving affect oil change, brake, suspension, and transmission service intervals.',
    heroImage: '/images/service_bay.jpg',
    heroWebp: '/images/service_bay.webp',
    heroWebp480: '/images/service_bay-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Hydraulic lift service bay at Tadesse Asfaw Getahun Garage in Gondar, Ethiopia',
    sections: [
      {
        heading: 'Every 5,000 – 10,000 km: Engine Oil, Filters & Safety Check',
        body: 'Depending on whether your engine uses mineral, semi-synthetic, or full-synthetic oil—and how dusty your daily routes are—change engine oil and the oil filter every 5,000 to 10,000 km, and inspect air filters, belts, and fluid levels.'
      },
      {
        heading: 'Every 15,000 km: Brake System Inspection',
        body: 'Have brake pads, shoes, rotors, and brake fluid checked regularly, especially if you drive steep inclines or carry heavy loads. Catching worn pads early saves brake discs from scoring.'
      },
      {
        heading: 'Every 20,000 km: Suspension & Steering Check',
        body: 'Inspect shock absorbers, tie-rod ends, ball joints, and control arm bushings for play or leaks, or sooner if you notice clunks over bumps or uneven tire wear.'
      },
      {
        heading: 'Every 40,000 – 60,000 km: Transmission & Cooling System Service',
        body: 'Automatic, CVT, and manual gearboxes benefit from scheduled fluid inspection and renewal. Similarly, periodic coolant flushing keeps the radiator and thermostat free of scale and deposits.'
      },
      {
        heading: 'Before Any Major Long-Distance Trip',
        body: 'If you are planning highway travel outside Gondar, a quick pre-trip check of battery charging, coolant, brakes, spare tire, and wipers gives peace of mind before leaving town.'
      }
    ],
    relatedServiceSlugs: ['vehicle-maintenance', 'brake-system-repair', 'suspension-and-steering-repair']
  },
  {
    slug: 'common-vehicle-problems-and-solutions',
    path: '/guides/common-vehicle-problems-and-solutions/',
    title: 'Common Vehicle Problems and Their Solutions | Tadesse Garage Gondar',
    metaDescription:
      'Common car problems and solutions explained clearly: dead battery, overheating, brake squeal, rough shifting, and Check Engine lights—serviced in Gondar, Ethiopia.',
    keywords:
      'Common Vehicle Problems and Their Solutions, Car Repair in Gondar, Auto Repair Shop Ethiopia, Car Mechanic in Gondar',
    h1: 'Common Vehicle Problems and Their Practical Solutions',
    category: 'Troubleshooting',
    readTime: '5 min read',
    publishedDate: '2026-12-09',
    excerpt:
      'A straightforward guide to common everyday vehicle symptoms, what typically causes them, and how proper diagnosis resolves them.',
    heroImage: '/images/facility_entrance.jpg',
    heroWebp: '/images/facility_entrance.webp',
    heroWebp480: '/images/facility_entrance-480w.webp',
    heroWidth: 768,
    heroHeight: 1024,
    heroAlt: 'Tadesse Asfaw Getahun Garage entrance in Kebele 15, Gondar, Ethiopia',
    sections: [
      {
        heading: 'Problem: Car Won’t Start or Cranks Slowly',
        body: 'Common causes include a discharged battery, corroded battery terminals, a failing alternator not recharging the battery, or a worn starter motor. Solution: Test battery load, alternator charging output, and starter draw before replacing components.'
      },
      {
        heading: 'Problem: Engine Overheating in Traffic or on Hills',
        body: 'Common causes include low coolant from a hose or radiator leak, a stuck thermostat, an electric cooling fan failure, or a slipping water pump belt. Solution: Pressure-test the cooling system and check fan relay/thermostat operation.'
      },
      {
        heading: 'Problem: Squealing or Vibrating Brakes',
        body: 'Squealing often comes from worn brake pad wear indicators or glazed pads; steering wheel vibration while braking points to warped brake rotors. Solution: Inspect pad thickness and rotor runout, then replace pads and resurface or renew rotors as needed.'
      },
      {
        heading: 'Problem: Knocking Over Bumps & Pulling Steering',
        body: 'Worn ball joints, stabilizer links, tie-rod ends, or leaking shock absorbers cause clunking noises and unstable handling. Solution: Perform a thorough underbody inspection and replace worn steering or suspension linkages.'
      },
      {
        heading: 'Problem: Check Engine Light & Poor Fuel Economy',
        body: 'Faulty oxygen sensors, dirty air filters, spark plug wear, or vacuum leaks disrupt air-fuel balance. Solution: Run a live OBD-II diagnostic scan to pinpoint the failing circuit rather than guessing.'
      }
    ],
    relatedServiceSlugs: ['automotive-diagnostics', 'electrical-system-repair', 'general-car-repair']
  }
];

export const SERVICES_HUB_SEO = {
  path: '/services/',
  title: 'Automotive Services in Gondar, Ethiopia | Tadesse Asfaw Getahun Garage',
  metaDescription:
    'Explore full automotive services in Kebele 15, Gondar, Ethiopia: general car repair, vehicle maintenance, engine repair, computer diagnostics, brakes, suspension, and electrical repair.',
  keywords:
    'Automotive Services Ethiopia, Automotive Service Center in Gondar, Car Repair in Gondar, Car Maintenance in Gondar, Garage in Gondar',
  h1: 'Automotive Repair & Maintenance Services in Gondar, Ethiopia'
};

export const GUIDES_HUB_SEO = {
  path: '/guides/',
  title: 'Vehicle Maintenance & Repair Guides | Tadesse Asfaw Getahun Garage Gondar',
  metaDescription:
    'Helpful automotive maintenance tips, engine repair warning signs, service interval schedules, and troubleshooting guides from Tadesse Asfaw Getahun Garage in Gondar, Ethiopia.',
  keywords:
    'Basic Vehicle Maintenance Tips, Vehicle Maintenance Ethiopia, Car Maintenance in Gondar, Tadesse Asfaw Getahun Garage',
  h1: 'Automotive Care & Maintenance Guides'
};

export const NOT_FOUND_SEO = {
  path: '/404.html',
  title: 'Page Not Found (404) | Tadesse Asfaw Getahun Garage',
  metaDescription:
    'The page you are looking for could not be found. Visit Tadesse Asfaw Getahun Garage in Gondar, Ethiopia for car repair, maintenance, and diagnostics.',
};

export function getServiceBySlug(slug) {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}

export function getGuideBySlug(slug) {
  return GUIDE_ARTICLES.find((g) => g.slug === slug);
}

export function normalizeRoutePath(pathname) {
  if (!pathname) return '/';
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean === '/' || clean === '/index.html') return '/';
  if (clean === '/am' || clean === '/am/' || clean === '/am/index.html') return '/am/';
  const trimmed = clean.replace(/\/index\.html$/, '').replace(/\/+$/, '');
  return `${trimmed}/`;
}
