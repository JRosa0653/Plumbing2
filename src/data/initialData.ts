import { Service, Testimonial, TeamMember, BlogPost, CompanyInfo, SEOSettings, Lead, PageContent } from '../types';

export const initialServices: Service[] = [
  {
    id: 's1',
    name: 'Emergency Plumbing',
    category: 'Emergency',
    slug: 'emergency-plumbing',
    shortDescription: '24/7 rapid response for bursts, flooding, severe sewer backups, and urgent plumbing crises.',
    fullDescription: 'Plumbing emergencies don\'t wait for business hours, and neither do we. Our certified technicians are on standby 24/7/365 to handle severe leaks, burst pipes, overflowing toilets, and main line stoppages. We arrive with fully stocked trucks, prepared to diagnose and fix the problem on the first visit to protect your home from devastating water damage.',
    iconName: 'ShieldAlert',
    startingPrice: '$149 (Emergency Dispatch)',
    benefits: ['Guaranteed Response Within 45 Mins', 'Live Operator Available 24/7', 'Surgical Leak Containment', 'Upfront Transparent Pricing'],
    emergencyAvailable: true
  },
  {
    id: 's2',
    name: 'Drain Cleaning',
    category: 'Maintenance',
    slug: 'drain-cleaning',
    shortDescription: 'Surgical drain clearing and high-pressure hydro-jetting to eliminate grease, roots, and blockages.',
    fullDescription: 'Clogged drains can slow down your entire household or business. We utilize professional-grade drain snakes, micro-cameras, and advanced hydro-jetting technology to scour the inner walls of your pipes. From kitchen sinks to main house sewer lines, we don\'t just punch a hole in the clog—we restore your drains to brand-new flowing capacity.',
    iconName: 'Wrench',
    startingPrice: '$99',
    benefits: ['No-Clog Guarantee for 12 Months', 'Camera Inspections Included', 'Safe for All Pipe Varieties', 'Eco-Friendly, Chemical-Free Clearing'],
    emergencyAvailable: true
  },
  {
    id: 's3',
    name: 'Leak Detection',
    category: 'Diagnostics',
    slug: 'leak-detection',
    shortDescription: 'Non-invasive acoustic, thermal, and electronic detection to pinpoint hidden underground or in-wall leaks.',
    fullDescription: 'A hidden water leak can drive up your utility bills and silently rot your home\'s foundation. Our state-of-the-art leak detection system uses acoustic sonar sensors, thermal imaging cameras, and tracer gas to locate hidden leaks behind drywall, under concrete slabs, or deep in your front yard. We find the leak without tearing down your walls first.',
    iconName: 'Search',
    startingPrice: '$129',
    benefits: ['Non-Invasive Diagnostic Tools', 'Accurate Within Centimeters', 'Protects Foundations & Flooring', 'Detailed Action Plan & Fixed-Quote Repairs'],
    emergencyAvailable: true
  },
  {
    id: 's4',
    name: 'Water Heater Repair & Installation',
    category: 'Installation',
    slug: 'water-heater-services',
    shortDescription: 'Full-service water heater repairs, tank flushing, and high-efficiency tankless system installations.',
    fullDescription: 'Whether you\'re running out of hot water in minutes or need to replace a rusting 10-year-old tank, our technicians can help. We repair all major brands of gas and electric water heaters. We also specialize in the sizing and installation of modern, eco-friendly tankless water heaters, providing your home with endless hot water and up to 40% energy savings.',
    iconName: 'Flame',
    startingPrice: '$89 (Diagnostics)',
    benefits: ['Sameday Replacement Available', 'Tankless Efficiency Specialists', 'All Major Brands Serviced', 'Energy Star Certified Solutions'],
    emergencyAvailable: true
  },
  {
    id: 's5',
    name: 'Pipe Repair & Replacement',
    category: 'Repairs',
    slug: 'pipe-repairs',
    shortDescription: 'From localized repairs of copper lines to complete, mess-free whole-house repiping with premium PEX.',
    fullDescription: 'Corroded, leaking, or noisy pipes can disrupt your water pressure and compromise your water quality. We offer targeted leak repairs, modern copper line welding, and complete whole-home repiping. Our team uses flexible, premium PEX piping which expands during freezes, resists scale buildup, and is installed with minimal drywall disruption.',
    iconName: 'RotateCcw',
    startingPrice: '$175',
    benefits: ['Lifetime Repiping Warranties', 'Flexible, Freeze-Resistant PEX', 'Minimal Wall Cutouts', 'Water Pressure Restoration'],
    emergencyAvailable: true
  },
  {
    id: 's6',
    name: 'Sewer Line Services',
    category: 'Repairs',
    slug: 'sewer-services',
    shortDescription: 'Camera inspections, root removal, trenchless pipe lining, and full sewer line replacements.',
    fullDescription: 'Main sewer line issues are among the most serious problems a property owner can face. We offer modern trenchless sewer repair and pipe lining (CIPP), allowing us to restore your broken under-lawn sewer pipe without digging a massive trench. We clean out root intrusions and seal cracks permanently, giving you a brand new sewer line in a fraction of the time.',
    iconName: 'Activity',
    startingPrice: '$250 (Camera & Hydro-Snake)',
    benefits: ['Trenchless (No-Dig) Technologies', 'HD Sewer Camera Recording Included', 'Root Intrusion Eradication', 'Long-Term Structural Piping'],
    emergencyAvailable: true
  },
  {
    id: 's7',
    name: 'Commercial Plumbing',
    category: 'Commercial',
    slug: 'commercial-plumbing',
    shortDescription: 'High-volume grease trap clearing, code compliancy, commercial backflow testing, and heavy-duty repairs.',
    fullDescription: 'A plumbing outage at a restaurant, retail space, or office building directly impacts your bottom line. Our commercial team is fully licensed for heavy commercial tasks, including commercial-grade water heater replacement, grease trap servicing, hydro-jetting, restroom maintenance, and backflow preventer testing and certification.',
    iconName: 'Building',
    startingPrice: '$150 (Commercial Dispatch)',
    benefits: ['Minimized Business Downtime', 'Fully Code-Compliant Repairs', 'Annual Testing & Certifications', 'Flexible Off-Hour Maintenance Scheduling'],
    emergencyAvailable: true
  },
  {
    id: 's8',
    name: 'Residential Plumbing',
    category: 'Residential',
    slug: 'residential-plumbing',
    shortDescription: 'General home maintenance: pressure regulators, hose bibbs, ice maker lines, and comprehensive system tune-ups.',
    fullDescription: 'Keep your home\'s plumbing running perfectly with our residential maintenance and repair services. We fix running toilets, dripping faucets, faulty outdoor hose bibbs, high water pressure issues (by installing heavy-duty pressure reducing valves), and perform safety checks that catch small drips before they turn into major water damage disasters.',
    iconName: 'Home',
    startingPrice: '$79 (Service Call)',
    benefits: ['Friendly, Clean-Boot Technicians', 'Same-Day Flexible Booking', 'Comprehensive Plumbing Safety Inspections', 'A-Rating Customer Service Guarantee'],
    emergencyAvailable: false
  },
  {
    id: 's9',
    name: 'Bathroom Plumbing',
    category: 'Residential',
    slug: 'bathroom-plumbing',
    shortDescription: 'Shower valve installations, running toilet rebuilds, faucet upgrades, and custom vanity plumbing.',
    fullDescription: 'Your bathroom is a high-traffic zone that relies on perfectly balanced plumbing. We install elegant new high-efficiency toilets, replace leaky shower valves (to eliminate hot/cold temperature spikes), clear bathtub hair clogs, and install luxury custom faucets and vanity sinks. We handle the entire hookup with flawless, water-tight precision.',
    iconName: 'ShowerHead',
    startingPrice: '$95',
    benefits: ['Eco-Friendly Low-Flush Options', 'Water-Hammer Noise Prevention', 'Water-Tight Seal Warranties', 'Premium Brand Hardware Hookups'],
    emergencyAvailable: false
  },
  {
    id: 's10',
    name: 'Kitchen Plumbing',
    category: 'Residential',
    slug: 'kitchen-plumbing',
    shortDescription: 'Garbage disposal replacements, dishwasher hookups, smart faucet installations, and water filtration setups.',
    fullDescription: 'From heavy-duty multi-stage garbage disposals to point-of-use reverse osmosis water filtration, we keep your culinary space clean and efficient. We hook up water lines to refrigerators, replace faulty under-sink angle stop valves, configure high-arched pull-down faucets, and ensure your dishwasher drains flawlessly with no backup risks.',
    iconName: 'Droplet',
    startingPrice: '$89',
    benefits: ['Whisper-Quiet Garbage Disposals', 'Pure Filtration Water Setups', 'Flawless Dishwasher Air-Gap Hooks', 'Heavy-Duty Under-Sink Stop Valve Upgrades'],
    emergencyAvailable: false
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 't1',
    author: 'Sarah Jenkins',
    location: 'Northwood Heights',
    rating: 5,
    date: '2026-06-18',
    text: 'A pipe burst in our basement at 2:00 AM on a Tuesday. I called expecting an answering machine, but a real human answered and sent Mark. He was at my house in 35 minutes and had the main line shut off and repaired before my carpets got ruined. Truly a lifesaver!',
    serviceTag: 'Emergency Plumbing'
  },
  {
    id: 't2',
    author: 'James R. Carter',
    location: 'Oakridge',
    rating: 5,
    date: '2026-06-10',
    text: 'We had an old slow drain in our main sewer line that another plumber failed to clear twice. Apex came out with their hydro-jetting and did a camera inspection. They showed me the root intrusion, blasted it away in 20 minutes, and guaranteed it won\'t back up for a year. Dynamic work!',
    serviceTag: 'Drain Cleaning',
    beforePhoto: 'https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&q=80&w=400', // plumbing pipe
    afterPhoto: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400' // clean plumbing sink
  },
  {
    id: 't3',
    author: 'Elena Rostova',
    location: 'Westside Heights',
    rating: 5,
    date: '2026-06-02',
    text: 'Installed a new Rinnai tankless water heater with Apex. The pricing was incredibly transparent, the technician took the time to explain the tax credits, and the endless hot water has transformed our mornings. Highly recommend their upgrade services!',
    serviceTag: 'Water Heater Repair & Installation'
  },
  {
    id: 't4',
    author: 'David Vance',
    location: 'Shady Pines Commercial Complex',
    rating: 5,
    date: '2026-05-24',
    text: 'We manage a 4-building commercial plaza and Apex Plumbing handles all our backflow testing and kitchen grease traps. Their compliance reporting is automatic and fast, which keeps our inspections clean and hassle-free.',
    serviceTag: 'Commercial Plumbing'
  }
];

export const initialTeamMembers: TeamMember[] = [
  {
    id: 'm1',
    name: 'Robert \"Bob\" Myers',
    role: 'Founder & Master Plumber',
    experience: '28 Years',
    bio: 'Bob started Apex Plumbing in 1998 with one truck and a belief in fair, honest, and high-quality services. Today, he oversees operations, ensures compliance, and personally mentors our apprentice technicians.',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300',
    certifications: ['Master Plumber License #8821A', 'OSHA 30 safety certified', 'Backflow Prevention Specialist']
  },
  {
    id: 'm2',
    name: 'Marcus Chen',
    role: 'Lead Diagnostics & Water Heater Specialist',
    experience: '12 Years',
    bio: 'Marcus is our resident guru for advanced thermal diagnostics and high-efficiency water heater systems. He holds specific factory training credentials with Rinnai, Rheem, and Navien tankless lines.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    certifications: ['Licensed Journeyman Plumber', 'Rinnai Certified Installer', 'Advanced Acoustic Sound Localization']
  },
  {
    id: 'm3',
    name: 'Tyler Vance',
    role: 'Senior Excavation & Sewer Line Tech',
    experience: '9 Years',
    bio: 'Tyler specializes in heavy-duty main line rehabilitation and trenchless pipe lining. He operates our hydro-jetters and robotic camera systems, giving clients visual confirmation of a perfect sewer restore.',
    photo: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=300',
    certifications: ['Licensed Plumber', 'CIPP Trenchless Lining Certified', 'Heavy Machinery Operator']
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: '5 Warning Signs Your Water Heater is About to Fail (And How to Avoid Flooding)',
    excerpt: 'Don\'t wait for cold showers or water in your hallway. Learn how to spot warning signs like rust, popping noises, and leaky relief valves before disaster strikes.',
    content: `Water heaters operate silently under high pressure and temperature in closets, basements, or garages. Because they are tucked away, we tend to ignore them until we find ourselves shivering in a cold morning shower. However, water heaters usually give clear warning signs before they fail. Identifying these early can save you thousands of dollars in emergency restoration fees.

Here are the 5 major indicators that your water heater needs urgent professional attention:

### 1. The Water Heater is Popping or Rumbling
As a water heater ages, hard water minerals precipitate and settle at the bottom of the tank. This sediment hardens over time into a thick scale layer. When the gas burner or electric element heats up, water bubbles get trapped underneath this scale, bursting loudly. This popping sound indicates that sediment is overheating the tank bottom, leading to metal fatigue and eventual cracking.

### 2. Rusty or Discolored Hot Water
If rusty water only comes out when you turn on the *hot* water tap, your heater\'s internal sacrificial anode rod has likely deteriorated. The anode rod exists to attract corrosive minerals and protect the steel tank liner. Once it degrades completely, your steel tank begins rusting directly, which will lead to a catastrophic pinhole rupture.

### 3. Chronic Hot Water Shortages
If your hot showers are lasting half as long as they used to, your heater\'s lower heating element (on electric models) or the burner assembly (on gas models) is likely failing. Additionally, it could mean that the internal plastic dip tube (which routes cold incoming water straight to the bottom to be heated) has broken off, causing cold water to mix directly with hot water at the top of the tank.

### 4. Dripping Water Around the Tank Base
Moisture, damp drywall, or small pools of water around the tank are red alerts. This often leaks from the Temperature and Pressure (T&P) Relief Valve, indicating dangerous over-pressurization or thermostat failure. If the leak is dripping directly from the tank shell, the steel has cracked due to expansion and contraction. There is no repair for a cracked tank shell; it must be replaced immediately.

### 5. Age Over 10 Years
Most traditional tank-style water heaters have an average lifespan of 8 to 12 years. If your unit is older than a decade, its internal components are near the end of their operational life. Upgrading proactively to a modern tankless system can lower your utility bills by up to 40% and protect you from unexpected flooding.`,
    category: 'Homeowner Guide',
    date: '2026-06-20',
    readTime: '5 Min Read',
    author: 'Marcus Chen',
    slug: 'water-heater-failure-signs'
  },
  {
    id: 'b2',
    title: 'Why Chemical Drain Openers Do More Damage to Your Pipes Than the Actual Clog',
    excerpt: 'It\'s tempting to grab a bottle of chemical drain opener for a slow sink. Learn why these harsh acids actually melt pipes, dissolve solder, and damage the environment.',
    content: `When a bathroom basin or kitchen sink slows down, many homeowners reflexively run to the supermarket and purchase a bottle of liquid drain cleaner. It seems like a cheap, easy fix. However, ask any professional plumber, and they will tell you that these store-bought chemical cleaners are among the worst things you can pour down your drains.

Here is what actually happens inside your pipes when you use chemical drain openers, and why they do far more damage than the clog itself:

### 1. Extreme Chemical Heat Melts Your Pipes
Most commercial liquid drain cleaners rely on high concentrations of sodium hydroxide (lye) or sulfuric acid. These chemicals work by generating an intense chemical reaction to burn through grease, hair, and soap. This reaction produces extreme temperatures inside your pipes. If you have plastic PVC piping, this intense heat can warp or melt the pipe joints, causing silent, hidden leaks behind your drywall.

### 2. They Eat Away at Older Metal Pipes
If your home has older plumbing—such as cast iron, copper, or galvanized steel—chemical cleaners are highly corrosive to them. The chemicals sit in the standing water, eating into the metal wall of the pipe and dissolving the protective solder lining. Over multiple uses, this thins the pipe wall, resulting in pinhole leaks and pipe collapses underneath concrete slab foundations.

### 3. They Don\'t Address the Root Cause
A chemical pour is a temporary band-aid. It might eat a tiny hole in a massive hair and grease obstruction, allowing some water to trickle through. However, the rest of the sludge remains. Within weeks, the blockage returns. Professional tools, like hydro-jetting or mechanical snake coils, physically extract and clean the pipe walls completely, ensuring a long-term fix.

### 4. Safety Risks to Your Family and Plumbers
Chemical drain cleaners are extremely toxic and caustic. If the chemical fails to clear the obstruction, you are left with a sink bowl filled with highly acidic standing water. If a plumber has to come out to clear it, they risk severe chemical skin burns and eye damage when they open the line. Furthermore, splashing chemical residue can ruin expensive bathroom fixtures and vanities.

### What to Do Instead:
* **The Baking Soda & Vinegar Flush:** An eco-friendly, non-corrosive foaming flush that helps loosen organic grease.
* **The Mesh Hair Catcher:** A $3 screen guard placed over your drains is the single best preventative measure.
* **Mechanical Plungers & Zip Sticks:** A small plastic zip stick can physically pull out hair clogs in minutes with zero chemicals.
* **Professional Hydro-Jetting:** For major blockages, high-pressure water is the safest and most thorough pipe cleaning method available.`,
    category: 'Maintenance Tips',
    date: '2026-06-15',
    readTime: '4 Min Read',
    author: 'Robert Myers',
    slug: 'chemical-drain-cleaner-danger'
  }
];

export const initialCompanyInfo: CompanyInfo = {
  name: 'Apex Plumbing & Drain Services',
  phone: '+1 849-453-0811',
  emergencyPhone: '+1 849-453-0811',
  email: 'rosariojorge0607@gmail.com',
  address: '1420 Hydrant Lane, Suite A, Metro City, MC 90210',
  licenseNumber: 'LIC #PL-98274A',
  hours: {
    weekdays: '7:00 AM - 7:00 PM (Emergency 24/7)',
    saturday: '8:00 AM - 5:00 PM (Emergency 24/7)',
    sunday: '9:00 AM - 3:00 PM (Emergency 24/7)'
  },
  serviceAreas: [
    { city: 'Metro City', zipCode: '90210', responseTime: '30-45 Mins' },
    { city: 'Northwood Heights', zipCode: '90212', responseTime: '35-50 Mins' },
    { city: 'Oakridge', zipCode: '90215', responseTime: '40-55 Mins' },
    { city: 'Westside', zipCode: '90218', responseTime: '30-45 Mins' },
    { city: 'Riverdale', zipCode: '90220', responseTime: '45-60 Mins' },
    { city: 'Maple Glen', zipCode: '90225', responseTime: '40-50 Mins' }
  ]
};

export const initialSEOSettings: SEOSettings = {
  metaTitle: 'Apex Plumbing Services | Top-Rated Plumber & 24/7 Emergency Repairs',
  metaDescription: 'Need a reliable plumber? Apex Plumbing Services offers 24/7 emergency pipe repair, water heater replacement, drain clearing, and leak detection with upfront pricing and lifetime guarantees.',
  keywords: 'plumber near me, emergency plumber, water heater repair, drain cleaning, commercial plumbing, slab leak detection, pipe repair, local plumbing company',
  robotsTxt: 'User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: https://apexplumbinglocal.com/sitemap.xml',
  sitemapXml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>https://apexplumbinglocal.com/</loc>\n    <priority>1.0</priority>\n  </url>\n  <url>\n    <loc>https://apexplumbinglocal.com/about</loc>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://apexplumbinglocal.com/services</loc>\n    <priority>0.9</priority>\n  </url>\n  <url>\n    <loc>https://apexplumbinglocal.com/testimonials</loc>\n    <priority>0.8</priority>\n  </url>\n  <url>\n    <loc>https://apexplumbinglocal.com/contact</loc>\n    <priority>0.8</priority>\n  </url>\n</urlset>`,
  canonicalUrl: 'https://apexplumbinglocal.com/',
  ogTitle: 'Apex Plumbing Services | Top-Rated Plumber & 24/7 Emergency Repairs',
  ogDescription: 'Fast, professional plumbing for homes and businesses. Upfront pricing, lifetime guarantees, 45-min emergency response.',
  ogImageUrl: 'https://apexplumbinglocal.com/og-image.jpg',
  siteUrl: 'https://apexplumbinglocal.com',
};

export const initialPageContent: PageContent = {
  heroHeadline: 'Reliable Plumbing',
  heroHeadlineAccent: 'Services You Can Trust.',
  heroSubtitle: 'Fast, professional plumbing solutions for homes and businesses. Available when you need us most with upfront pricing and guaranteed satisfaction.',
  heroBadgeRating: '4.9/5',
  heroBadgeReviewCount: '340+',
  heroGuarantee1: 'Licensed & Insured',
  heroGuarantee2: 'Fast Response Times',
  heroGuarantee3: 'Upfront Pricing',
  heroGuarantee4: 'Experienced Team',
};

export const initialLeads: Lead[] = [
  {
    id: 'l1',
    type: 'quote',
    name: 'Rebecca Donaldson',
    phone: '(555) 781-9921',
    email: 'r.donaldson@gmail.com',
    serviceNeeded: 'Water Heater Repair & Installation',
    propertyType: 'Residential',
    description: 'Our water heater keeps making loud popping sounds and we get lukewarm water within 5 minutes of starting a shower. Looking to replace with a premium energy-efficient tankless system if possible.',
    preferredContact: 'Phone',
    preferredDate: '2026-06-25',
    status: 'new',
    dateSubmitted: '2026-06-23T18:42:00Z',
    notes: 'Initial automated entry. Needs callback to confirm Rinnai Tankless size.'
  },
  {
    id: 'l2',
    type: 'contact',
    name: 'Michael Peterson',
    phone: '(555) 129-4822',
    email: 'mpeterson@petersonbuilds.com',
    description: 'Requesting a commercial bid for grease trap maintenance and backflow certification for our three restaurants in Metro City. Need annual service contracts.',
    status: 'contacted',
    dateSubmitted: '2026-06-22T10:15:00Z',
    notes: 'Called and emailed on 6/23. Sent preliminary grease-trap pricing sheet. Customer is reviewing.'
  },
  {
    id: 'l3',
    type: 'quote',
    name: 'Gary Henderson',
    phone: '(555) 309-8812',
    email: 'garyh@riverdalerealty.com',
    serviceNeeded: 'Drain Cleaning',
    propertyType: 'Residential',
    description: 'Kitchen drain is backing up into the double sink, smells heavily of grease. Tried plunging but didn\'t work.',
    preferredContact: 'Email',
    preferredDate: '2026-06-24',
    status: 'scheduled',
    dateSubmitted: '2026-06-24T06:30:00Z',
    notes: 'Scheduled for 2:00 PM today with Tyler Vance. Hydro-snake and visual review on site.'
  },
  {
    id: 'l4',
    type: 'quote',
    name: 'Linda Martinez',
    phone: '(555) 455-2287',
    email: 'lindam@hotmail.com',
    serviceNeeded: 'Leak Detection',
    propertyType: 'Residential',
    description: 'We have a water spot expanding in our guest bathroom ceiling, directly below the upstairs shower. Need diagnostics ASAP to find the source.',
    preferredContact: 'Phone',
    preferredDate: '2026-06-21',
    status: 'completed',
    dateSubmitted: '2026-06-20T14:10:00Z',
    notes: 'Diagnosed by Marcus on 6/21. Found split shower valve gasket. Replaced gasket and tested pressure. Wall dried out.'
  }
];
