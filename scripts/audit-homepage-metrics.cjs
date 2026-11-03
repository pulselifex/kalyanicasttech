const fs = require('fs');

function countWords(str) {
  if (!str) return 0;
  return str.trim().replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
}

// Section 1: Hero
const s1_text = `
Built for what India moves.
Engineering India's Industrial Freight: From Foundry Heritage to Integrated Multimodal Logistics
Kalyani Cast Tech Limited designs and manufactures specialised freight containers and railway castings at Rewari Works (Haryana), expanding into rail-linked multimodal terminal infrastructure at the Integrated Shivlakha Project (Kachchh, Gujarat).
Explore Manufacturing
Discover Shivlakha
`;
const s1_carousel_slide_sample = `
20' High Cube Dry Cargo Container
High Cube · ISO Series-1
Heavy-density freight container engineered for multimodal rail transit.
View Specifications
`;
const s1_words = countWords(s1_text) + countWords(s1_carousel_slide_sample);

// Section 2: Corporate Transformation
const s2_text = `
Strategic Evolution
Corporate Transformation: From Foundry Heritage to Integrated Logistics
Kalyani Cast Tech Limited has methodically expanded from specialized ferrous casting craftsmanship to high-capacity freight container engineering, advancing strategically into integrated rail-linked multimodal terminal infrastructure.
Stage 01 · Foundry & Metallurgical Engineering
Heavy Casting Craftsmanship
Established IS 12117:1996 Class A ferrous foundry at Rewari Works (Haryana). Specialised in Lloyd's Register approved ISO 1161 container corner castings and heavy rolling-stock castings from 20 kg to 2,000 kg.
IS 12117 Class A · ISO 1161 Castings · 2,000 kg Pour
Stage 02 · Freight Container Manufacturing
Specialised Container Fabrication
Expanded into comprehensive freight container manufacturing with 16 specialised container designs. In-house 3D CAD modeling, automated GMAW/FCAW welding, and full-scale ISO 1496 Series-1 load testing rig.
16 Container Types · ISO 1496 Series-1 Rig · 80T Proof Load
Stage 03 · Multimodal Rail Logistics Platform
Integrated Shivlakha Infrastructure
Strategic expansion into rail-linked terminal infrastructure at the 150-acre Integrated Shivlakha Project in Kachchh, Gujarat. Connecting Western Dedicated Freight Corridor (DFC) rail lines and Kandla/Mundra ports.
150-Acre Platform · Gati Shakti Terminal · Rail Siding
`;
const s2_words = countWords(s2_text);

// Section 3: About Kalyani Cast Tech Limited
const s3_text = `
Corporate Profile · BSE SME: 544023
About Kalyani Cast Tech Limited
Kalyani Cast Tech Limited is a publicly listed Indian engineering enterprise dedicated to manufacturing specialized freight containers, producing high-integrity railway castings, and developing rail-linked terminal infrastructure.
Operating with metallurgical discipline, calibrated physical testing, and statutory transparency, the company serves Indian Railways, container train operators (CTOs), and national industrial logistics supply chains.
Read Corporate Profile
Board & Leadership
16+ Container Models ISO standard, dwarf, coiltainer, and bespoke industrial designs.
Class A Ferrous Foundry IS 12117:1996 accredited heavy casting facility at Rewari Works.
80T Rig Physical Testing Full-scale ISO 1496 Series-1 structural load and stacking test rig.
150 Acres Shivlakha Hub Rail-linked multimodal platform in Kachchh, Gujarat.
`;
const s3_words = countWords(s3_text);

// Section 4: Manufacturing Capabilities
const s4_text = `
Manufacturing Capabilities
Integrated Facilities & Production Infrastructure
Operating heavy engineering works in Rewari (Haryana) and Shivlakha (Gujarat), supported by in-house casting, automated fabrication, structural testing, and custom design engineering.
Explore All Manufacturing
Manufacturing Facilities Two operating plants. One engineering standard. Rewari Works (Haryana) for foundry and container fabrication; Shivlakha Platform (Gujarat) for high-capacity manufacturing and rail logistics. View Operating Facilities
Capabilities & Products The cargo picks the container. We engineer it. Standard ISO containers, high-cube units, double-stack dwarf boxes, heavy open-top coiltainers, and ISO 1161 corner castings. View Products Catalogue
Engineering Innovation Hardware engineered for physical freight challenges. Commercial double-stack dwarf containers for electrified OHE rail routes, 304-grade stainless steel salt boxes, and CUBOID parcel boxes. Explore Innovations
Engineering & Quality From design to physical testing under one roof. In-house 3D CAD modeling, calibrated metallurgical spectroscopy, NDT flaw detection, and full-scale ISO 1496 Series-1 load testing rig. Review Quality Rig & Testing
`;
const s4_words = countWords(s4_text);

// Section 5: Integrated Shivlakha Project
const s5_text = `
Kachchh Multimodal Infrastructure · Gujarat
The Integrated Shivlakha Project
Located at Village Shivlakha, Taluka Bhachau, District Kachchh, Gujarat (Khasra No. 438), the 150-acre platform is strategically situated near National Highway 41, connecting directly to Kandla and Mundra ports and the Western Dedicated Freight Corridor (DFC).
Explore Shivlakha Platform
Discuss Rail Movement
Master Plan Layout: 150 Acres across 12 infrastructure zones. Explore
Authorised 150-Acre Platform Allocation & Operational Status
Platform Component Allocation Operational Status Statutory Notes & Infrastructure Context
Gati Shakti Terminal 30 Acres Rail Infrastructure Ready Inaugurated 15 September 2026. Broad-gauge siding connecting to Western Railway network. Commercial freight movement subject to railway operating arrangements and scheduling.
Inland Container Terminal 30 Acres Under Construction CBIC approval received 10 September 2026. Dedicated container handling yard and administrative facility under planning and construction.
Container and wagon manufacturing shed 5 Acres Manufacturing Infrastructure Fabrication and assembly shed infrastructure co-located with the rail siding. Commissioning and operational status to be verified prior to commercial production.
Future expansion 85 Acres Available for Expansion Allocated land bank for future expansion.
Total Master Plan Allocation 150 Acres Master Site Comprehensive multimodal logistics and container manufacturing platform.
`;
const s5_words = countWords(s5_text);

// Section 6: Innovation & Specialized Concepts
const s6_text = `
Research & Specialized Solutions
Engineered for Physical Freight Challenges
Specialized container architectures and rail logistics concepts designed for concentrated payloads, electrified rail routes, and severe corrosion environments.
Explore Innovations
Double-Stack Dwarf Containers Electrified Rail Corridors 1,930 mm Height · 2,600 mm Width Engineered to run double-stacked beneath 25 kV AC overhead electric equipment (OHE) on Indian Railways broad-gauge routes, maximizing train volume without civil route modifications. View Specifications
304-Grade Stainless Steel Salt Containers Corrosion Protection AISI 304 Stainless Steel Body Designed specifically for harsh marine salt pan environments in Kachchh, eliminating rust contamination in edible/industrial salt transit and extending asset service life. View Specifications
Heavy Open-Top Coiltainers 36 MT Lift · 71 MT Chassis Integral Cradle Well Design Engineered with reinforced internal saddles to transport hot-rolled steel coils and heavy steel billets, preventing shifting and distributing concentrated point loads across rail wagons. View Specifications
CUBOID Parcel & Automotive Boxes Express Freight Logistics 12.5 m³ Modular Unit Capacity Modular freight containers optimized for express parcel logistics, e-commerce networks, and multi-tier two-wheeler distribution with rapid mechanical loading. View Specifications
* Note: Certain specialized container designs and rail wagon concepts represent custom engineering solutions and work-in-progress platforms developed to client operational specifications.
`;
const s6_words = countWords(s6_text);

// Section 7: Corporate Trust, Quality & Governance
const s7_text = `
Industrial Discipline & Compliance
Engineering Discipline, Certifications & Corporate Governance
Every container, casting, and terminal operation adheres to rigorous quality control frameworks, documented testing regimes, and the governance expectations of a publicly listed enterprise.
Triple ISO Management Accreditations Certified to ISO 9001:2015 (Quality), ISO 14001:2015 (Environment), and ISO 45001:2018 (Occupational Health & Safety) across operating works.
In-House Metallurgical & NDT Labs Equipped with 40-Tonne UTM tensile test, -45°C sub-zero Charpy impact testing, spectrometer chemical analysis, USFD, MPI, and dye penetrant inspection.
Full-Scale ISO 1496 Series-1 Load Rig Rigorous physical proof testing: 86,400 kg per corner post 9-high stacking load, transversal racking, floor proof load, and weatherproof water spray testing.
Listed Corporate Governance & Transparency Publicly listed on BSE SME (Scrip: 544023, CIN: L26990DL2012PLC242760), complying with SEBI (LODR) Regulation 46 disclosures and audited statutory filings.
Statutory Investor Disclosures & Quality Rig Details
Review SEBI LODR Regulation 46 disclosures, board governance, and ISO 1496 load rig specifications.
Review Quality Rig
Investor Portal
`;
const s7_words = countWords(s7_text);

// Section 8: Contact & Commercial Business Enquiry
const s8_text = `
Commercial & Technical Consultation
Discuss Your Cargo Movement & Container Requirements
Submit technical container specifications, evaluate rail freight siding access at the Shivlakha terminal, or connect directly with our corporate team.
Commercial Enquiry Form
Corporate Directory & Offices
`;
const s8_words = countWords(s8_text);

const totals = [
  { section: 'Section 1 (Hero)', words: s1_words, cards: 1, ctas: 2, imgs: 22 },
  { section: 'Section 2 (Transformation)', words: s2_words, cards: 3, ctas: 0, imgs: 0 },
  { section: 'Section 3 (About)', words: s3_words, cards: 4, ctas: 2, imgs: 0 },
  { section: 'Section 4 (Manufacturing)', words: s4_words, cards: 4, ctas: 5, imgs: 4 },
  { section: 'Section 5 (Shivlakha)', words: s5_words, cards: 1, ctas: 3, imgs: 1, table: '1 (5 rows)' },
  { section: 'Section 6 (Innovation)', words: s6_words, cards: 4, ctas: 5, imgs: 4 },
  { section: 'Section 7 (Trust)', words: s7_words, cards: 5, ctas: 2, imgs: 0 },
  { section: 'Section 8 (Contact)', words: s8_words, cards: 0, ctas: 2, imgs: 0 }
];

console.log('=== KALYANI HOMEPAGE SECTION-BY-SECTION AUDIT METRICS ===');
let totalWords = 0;
let totalCards = 0;
let totalCtas = 0;

totals.forEach(t => {
  totalWords += t.words;
  totalCards += t.cards;
  totalCtas += t.ctas;
  console.log(`${t.section}: ${t.words} words, ${t.cards} cards, ${t.ctas} CTAs`);
});

console.log('----------------------------------------------------');
console.log(`TOTAL HOMEPAGE WORD COUNT: ${totalWords} words`);
console.log(`TOTAL HOMEPAGE CARDS: ${totalCards} cards`);
console.log(`TOTAL HOMEPAGE CTAs: ${totalCtas} CTAs`);
