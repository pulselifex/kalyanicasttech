export interface PageAssetConfig {
  src: string;
  alt: string;
  caption: string;
  aspect?: string;
  tag?: string;
}

export interface PageDocumentConfig {
  title: string;
  filename: string;
  url: string;
  fileSize: string;
  type: string;
  scope: string;
}

/**
 * Chapter 1 — Scale & Engineering Identity
 */
export const HERO_ASSETS = {
  rewariFabricationShed: {
    src: "/assets/manufacturing/Container Welding Process after Boxing.jpg",
    alt: "Wide-angle container assembly and welding inside the Rewari fabrication shed",
    caption: "Rewari Works — Container fabrication shed with certified MIG seam welding lines.",
    aspect: "21/9",
  },
  dwarfDoubleStackTrial: {
    src: "/assets/company/2016-Indian-Railways-Plan-to-Introduce-Dwarf-ContainersDesigned-and-Developed-by-Shri-Naresh-Kumar-Director-Kalyani-Cast-Tech.jpg",
    alt: "2016 Indian Railways initiative on dwarf containers designed by Shri Naresh Kumar",
    caption: "Double-Stack Dwarf Container train running beneath 25kV electrified overhead wires.",
    aspect: "16/9",
  },
};

/**
 * Chapter 2 — Chronological 6-Stage Manufacturing Story Arc
 */
export const PROCESS_STAGES_ASSETS = [
  {
    num: 1,
    id: "stage1Cad",
    title: "CAD & Drawing Review",
    tag: "Design & FEA",
    caption:
      "3D structural modeling in AutoCAD & SolidWorks against cargo weight, load distribution, and rail clearances.",
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
    aspect: "16/10",
  },
  {
    num: 2,
    id: "stage2Foundry",
    title: "Foundry & Corner Castings",
    tag: "IS 12117 Class A",
    caption:
      "Induction melting at 2,000 kg and 1,000 kg, 10 TPH no-bake sand moulding, and Lloyd's Register approved corner castings.",
    src: "/assets/castings/corner-castings-for-containers.png",
    aspect: "16/10",
  },
  {
    num: 3,
    id: "stage3Jigs",
    title: "Sub-Assembly Jigs",
    tag: "Precision Fit-Up",
    caption:
      "Dedicated alignment fixtures for base underframes, corrugated side walls, end frames, and door assemblies.",
    src: "/assets/manufacturing/Container Boxing Process.jpg",
    aspect: "16/10",
  },
  {
    num: 4,
    id: "stage4Welding",
    title: "Automated & MIG Welding",
    tag: "Certified MIG",
    caption:
      "Automatic panel seam welding and certified MIG welding across structural corten steel container shells.",
    src: "/assets/manufacturing/Container Welding Process after Boxing.jpg",
    aspect: "16/10",
  },
  {
    num: 5,
    id: "stage5PaintBooth",
    title: "Shot Blasting & Painting",
    tag: "Surface Protection",
    caption:
      "1,000 kg blasting facility and covered paint booth for high-build marine epoxy coatings and oven curing.",
    src: "/assets/manufacturing/Contrs Coming Out from Paint Booth.jpg",
    aspect: "16/10",
  },
  {
    num: 6,
    id: "stage6TestingRig",
    title: "Load, Floor & Water Testing",
    tag: "ISO 1496 Series-1",
    caption:
      "Physical testing on our ISO 1496 Series-1 test rig: corner-post stacking load, 7,260 kg floor wheel load, and weather-tightness.",
    src: "/assets/manufacturing/Container Final After Logo Designing.jpg",
    aspect: "16/10",
  },
];

/**
 * Chapter 3 — 16-Model Technical Container Catalogue Image Bindings
 */
export const CONTAINER_MODEL_ASSETS: Record<number, PageAssetConfig> = {
  1: {
    src: "/assets/containers/container-1.jpg",
    alt: "20 Feet GP Standard ISO Container",
    caption: "20ft General Purpose Dry Freight Container (30.5T Gross)",
    aspect: "16/10",
  },
  2: {
    src: "/assets/containers/DSC_1608.JPG.jpeg",
    alt: "20 Feet HC End Open Container",
    caption: "20ft High Cube Container · IRS Certificate Report No. DLH21X014 (36.5T Gross)",
    aspect: "16/10",
  },
  3: {
    src: "/assets/containers/container-2.jpg",
    alt: "20 Feet HC Side Access Container",
    caption: "20ft High Cube with 1,510 mm Longitudinal Side Access Doors",
    aspect: "16/10",
  },
  4: {
    src: "/assets/containers/Spl 40'HC Cont for Cotton bale with 84Cu.m capacity.jpeg",
    alt: "40 Feet High Cube Cotton Bale Container (84 Cu.m)",
    caption: "40ft High Cube Container engineered for cotton bales (84 m³ / 84 Cu.m capacity)",
    aspect: "16/10",
  },
  5: {
    src: "/assets/containers/SS Dwarf Container.jpeg",
    alt: "40 Feet Side Access Dwarf Container",
    caption: "40' × 8.5' × 6.3' Stainless Steel & FRP Composite Dwarf Container",
    aspect: "16/10",
  },
  6: {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "40 Feet Open Top Coiltainer",
    caption: "40ft Heavy Coiltainer (75T Payload, 88,888 kg Stacking Load per post)",
    aspect: "16/10",
  },
  7: {
    src: "/assets/containers/40_spl_steel_drawing_cross_section.png",
    alt: "40 Feet HC Open Top Coiltainer",
    caption: "40ft High Cube Open Top Coiltainer Engineering Cross-Section",
    aspect: "16/10",
  },
  8: {
    src: "/assets/containers/Domestic Salt Containers.jpeg",
    alt: "40 Feet High Side Open Top Coiltainer",
    caption: "40ft High Side Open Top Container with Steel Coil Cradle & Bulk Salt Lining",
    aspect: "16/10",
  },
  9: {
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
    alt: "40 Feet Universal Openable Top Container",
    caption: "40ft Universal Openable Top Container with Removable Roof Bows",
    aspect: "16/10",
  },
  10: {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "40 Feet Multi-Commodity Open Top Container",
    caption: "40ft Multi-Commodity Heavy Industrial Open Top Container",
    aspect: "16/10",
  },
  11: {
    src: "/assets/containers/Yellow Timber Logistics Yard Montage.png",
    alt: "42 Feet Dwarf Open Top Container",
    caption: "42ft Low-Height Dwarf Open Top for Heavy Timber & Coil Logistics",
    aspect: "16/10",
  },
  12: {
    src: "/assets/containers/CJ DARCL42 feet contr.png",
    alt: "42 Feet HC Multi-Door Open Top Container",
    caption: "42ft High Cube Multi-Door Open Top with 1,510 mm Longitudinal Side Access",
    aspect: "16/10",
  },
  13: {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "42 Feet HC for Coil and TMT Bars",
    caption: "42ft HC Heavy Coiltainer (71 MT Chassis Handling Rating, 91,440 kg Stacking)",
    aspect: "16/10",
  },
  14: {
    src: "/assets/containers/container-4.jpg",
    alt: "20 Feet Tank Container",
    caption: "20ft ISO Cylindrical Tank Container (31.00 m³ liquid cargo vessel)",
    aspect: "16/10",
  },
  15: {
    src: "/assets/containers/container-3.jpg",
    alt: "20 Feet Hopper Container",
    caption: "20ft Bulk Hopper Container with Bottom Discharge Chutes (37.00 m³)",
    aspect: "16/10",
  },
  16: {
    src: "/assets/containers/Three-Tier Motorcycle Transport Container.png",
    alt: "CUBOID Parcel Container",
    caption: "CUBOID 12.5 m³ Modular Parcel Box for BLC Rail Wagons (5 MT Forklift Pockets)",
    aspect: "16/10",
  },
};

/**
 * Chapter 4 — Leadership & Governance
 */
export const LEADERSHIP_ASSETS = {
  nareshKumar: {
    src: "/images/leadership/Naresh-Kumar.jpg",
    alt: "Mr. Naresh Kumar, Chairman & Managing Director",
    caption:
      "Mr. Naresh Kumar, B.E. Mech, M.Tech (IIT Madras) — Pioneer of Double-Stack Dwarf Containers.",
    aspect: "4/5",
  },
  nareshKumarMinister: {
    src: "/assets/leadership/naresh-kumar-railway-minister.jpg",
    alt: "Mr. Naresh Kumar with Hon. Minister for Railways",
    caption: "National double-stack dwarf container launch with Ministry of Railways.",
    aspect: "16/10",
  },
  devenderKumar: {
    src: "/images/leadership/Devender-Kumar.jpg",
    alt: "Mr. Devender Kumar Yadav, Director & Legal Advisor",
    caption: "Mr. Devender Kumar Yadav, Non-Executive Director & Legal Advisor.",
    aspect: "4/5",
  },
  javedAslam: {
    src: "/images/leadership/Javed-Aslam.jpg",
    alt: "Mr. Javed Aslam, Promoter & Advisor",
    caption: "Mr. Javed Aslam, Promoter & Infrastructure Advisory.",
    aspect: "4/5",
  },
  nathmalBangani: {
    src: "/images/leadership/Nathmal-Bangani.jpg",
    alt: "Mr. Nathmal Bangani, Director",
    caption: "Mr. Nathmal Bangani, Director.",
    aspect: "4/5",
  },
  team: {
    src: "/assets/company/Kalyani Team.JPG",
    alt: "Kalyani Cast Tech Engineering and Manufacturing Workforce",
    caption: "Kalyani Cast Tech manufacturing engineering, fabrication and operations workforce.",
    aspect: "16/9",
  },
};

/**
 * Chapter 5 — Facilities & Footprint
 */
export const FACILITY_ASSETS = {
  rewariWorks: {
    src: "/assets/manufacturing/Rewari Factory.jpg",
    alt: "Rewari Manufacturing Plant, Haryana",
    caption: "Rewari Works: 5 acres, >6,000 sq.m across 4 sheds, 6,000 containers/year.",
    aspect: "16/10",
  },
  shivlakhaGct: {
    src: "/assets/shivlakha/Ktech Rail Siding Siding n Plant access via rail.jpg",
    alt: "Shivlakha Rail Siding and Terminal, Kachchh",
    caption: "Shivlakha Platform: Operational Gati Shakti Cargo Terminal (GCT) rail siding.",
    aspect: "16/10",
  },
  shivlakhaMasterplan: {
    src: "/assets/shivlakha/Detailed Diagram of KTech Shivlakha Project.jpeg",
    alt: "Detailed Layout Diagram of KTech Shivlakha Project",
    caption: "Detailed architectural master plan of Shivlakha logistics and manufacturing complex.",
    aspect: "16/10",
  },
};

/**
 * Page-Level Canonical Route Bindings
 */
export const ROUTE_ASSETS: Record<string, PageAssetConfig> = {
  "/company": {
    src: "/assets/company/Kalyani Team.JPG",
    alt: "Kalyani Cast Tech manufacturing engineering and operations workforce",
    caption: "Kalyani Cast Tech engineering, fabrication and operations team.",
    aspect: "16/9",
  },
  "/company/our-journey": {
    src: "/assets/company/2016-Indian-Railways-Plan-to-Introduce-Dwarf-ContainersDesigned-and-Developed-by-Shri-Naresh-Kumar-Director-Kalyani-Cast-Tech.jpg",
    alt: "2016 Indian Railways initiative on dwarf containers designed by Shri Naresh Kumar",
    caption:
      "2016 national media record of dwarf containers developed for Indian Railways by Shri Naresh Kumar, Director.",
    aspect: "16/9",
  },
  "/containers-solutions": {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "Specialised Container engineered for bulk salt and steel cargo",
    caption: "Specialised container design engineered for bulk salt and steel transportation.",
    aspect: "16/10",
  },
  "/containers-solutions/standard-containers": {
    src: "/assets/containers/DSC_1608.JPG.jpeg",
    alt: "Standard ISO freight container production stack at Rewari Works",
    caption: "Standard ISO freight container fabrication and yard staging.",
    aspect: "16/10",
  },
  "/containers-solutions/specialised-containers": {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "Specialised Freight Container engineered for heavy industrial cargo",
    caption:
      "Specialised freight container design engineered for bulk mineral, salt and steel cargo movement.",
    aspect: "16/10",
  },
  "/containers-solutions/rail-parcel-vehicle-cargo": {
    src: "/assets/containers/40HC Bike Carrying Container.jpeg",
    alt: "40ft High Cube Two-Wheeler Carrying Container",
    caption:
      "40ft High Cube container configured with internal racking for motorcycle and two-wheeler movement.",
    aspect: "16/10",
  },
  "/containers-solutions/application-specific-designs": {
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
    alt: "Structural CAD elevation drawing for specialised 40ft steel freight container",
    caption: "Structural engineering CAD elevation drawing for bespoke cargo configurations.",
    aspect: "16/10",
  },
  "/manufacturing": {
    src: "/assets/manufacturing/Rewari Factory.jpg",
    alt: "Kalyani Cast Tech Container Manufacturing Plant at Rewari, Haryana",
    caption:
      "Rewari manufacturing facility: container shell fabrication, structural welding, painting and assembly.",
    aspect: "16/10",
  },
  "/manufacturing/container-manufacturing": {
    src: "/assets/manufacturing/Container Boxing Process.jpg",
    alt: "Shopfloor container panel boxing and structural fit-up process",
    caption: "Stage 3: Container boxing and precision fit-up at Rewari works.",
    aspect: "16/10",
  },
  "/manufacturing/design-engineering": {
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
    alt: "Structural CAD elevation drawing and FEA model",
    caption: "Finite Element Analysis (FEA) and 3D CAD modeling for cargo load distribution.",
    aspect: "16/10",
  },
  "/manufacturing/testing-quality": {
    src: "/assets/manufacturing/Container Welding Process after Boxing.jpg",
    alt: "Container structural welding inspection and quality assurance",
    caption: "Precision welding and structural integrity testing prior to surface treatment.",
    aspect: "16/10",
  },
  "/manufacturing/facilities-locations": {
    src: "/assets/manufacturing/Rewari Factory.jpg",
    alt: "Rewari manufacturing plant overview",
    caption:
      "Rewari Works (5 acres, 6,000 containers/year) & Shivlakha Platform (GCT Rail Terminal).",
    aspect: "16/10",
  },
  "/shivlakha-rail-logistics": {
    src: "/assets/shivlakha/Ktech Rail Siding Siding n Plant access via rail.jpg",
    alt: "Private rail siding track connecting to Indian Railways broad-gauge network at Shivlakha",
    caption:
      "Shivlakha private rail siding track connecting directly to the broad-gauge rail corridor in Kachchh, Gujarat.",
    aspect: "16/10",
  },
  "/shivlakha-rail-logistics/gati-shakti-cargo-terminal": {
    src: "/assets/shivlakha/Ktech Rail Siding2.jpg",
    alt: "Gati Shakti Cargo Terminal siding and rail track layout",
    caption: "Private railway track layout supporting broad-gauge rake movement at Shivlakha GCT.",
    aspect: "16/10",
  },
  "/shivlakha-rail-logistics/inland-container-depot": {
    src: "/assets/shivlakha/Detailed Diagram of KTech Shivlakha Project.jpeg",
    alt: "Shivlakha ICD multimodal layout diagram",
    caption:
      "Multimodal container staging and inland depot handling infrastructure under development at Shivlakha.",
    aspect: "16/10",
  },
  "/company/leadership": {
    src: "/assets/company/Kalyani Team.JPG",
    alt: "Kalyani Cast Tech executive leadership and engineering workforce",
    caption: "Executive directors and engineering leadership at Kalyani Cast Tech Limited.",
    aspect: "16/9",
  },
  "/resources/news-media": {
    src: "/images/media/2nd-March-2017-First-Trial-Run-for-Double-Stack-Dwarf-Container-Trains-Inaugurated-by-Hon-MR-Through-Video-Link.jpg",
    alt: "Double Stack Dwarf Container train inaugural trial run",
    caption:
      "2017 inaugural trial run for Double Stack Dwarf Container trains inaugurated by Hon. Minister for Railways.",
    aspect: "16/10",
  },
  "/resources/quality-certifications": {
    src: "/documents/approvals/LR-Foundry-Approval-2024-Page-1.png",
    alt: "Lloyd's Register Approved Manufacturer of Steel Castings Certificate",
    caption:
      "Lloyd's Register EMEA Approval LR2489004WA (Valid 2024-2027) for container corner castings.",
    aspect: "16/10",
  },
};

export const ROUTE_DOCUMENTS: Record<string, PageDocumentConfig[]> = {
  "/resources/corporate-profile-brochures": [
    {
      title: "Kalyani Cast Tech Corporate Brochure (Volume 1)",
      filename: "Kalyani cast Brochure1.pdf",
      url: "/documents/corporate/Kalyani cast Brochure1.pdf",
      fileSize: "1.43 MB",
      type: "PDF Document",
      scope: "Company capabilities, engineering background, and container manufacturing scope.",
    },
    {
      title: "Kalyani Cast Tech Corporate & Product Brochure (Volume 2)",
      filename: "Kalyani cast Brochure2.pdf",
      url: "/documents/corporate/Kalyani cast Brochure2.pdf",
      fileSize: "3.23 MB",
      type: "PDF Document",
      scope:
        "Specialised container designs, volumetric specifications, and multimodal cargo applications.",
    },
    {
      title: "Master Content Document & Company Profile (Edition V1.0)",
      filename:
        "Kalyani Cast Tech Limited — Master Content Document _ Website & Brochure Edition V1.0.pdf",
      url: "/documents/corporate/Kalyani Cast Tech Limited — Master Content Document _ Website & Brochure Edition V1.0.pdf",
      fileSize: "820 KB",
      type: "PDF Document",
      scope: "Authoritative corporate profile and verified technical data record.",
    },
  ],
  "/resources/quality-certifications": [
    {
      title: "Lloyd's Register EMEA — Foundry Approval (LR2489004WA)",
      filename: "LR-Foundry-Approval-2024-Page-1.png",
      url: "/documents/approvals/LR-Foundry-Approval-2024-Page-1.png",
      fileSize: "176 KB",
      type: "Approval Certificate (Page 1)",
      scope:
        "Manufacture of container corner castings in accordance with LR Rules for Materials (Valid 2024-2027).",
    },
    {
      title: "Lloyd's Register EMEA — Foundry Approval Scope (Page 2)",
      filename: "LR-Foundry-Approval-2024-Page-2.png",
      url: "/documents/approvals/LR-Foundry-Approval-2024-Page-2.png",
      fileSize: "143 KB",
      type: "Approval Certificate (Page 2)",
      scope: "Sand casting of annealed killed carbon-manganese steel up to 18.00 kg.",
    },
    {
      title: "Indian Register of Shipping — Certificate of Capacity",
      filename: "Certificate-of-Capacity.pdf",
      url: "/documents/approvals/Certificate-of-Capacity.pdf",
      fileSize: "277 KB",
      type: "Capacity Certificate",
      scope:
        "Capacity to manufacture at least 1,000 containers annually (20ft ISO Containers 34T as per ISO 1496:2013 and CSC 1972).",
    },
    {
      title: "Indian Register of Shipping — Competent Manufacturer Certificate",
      filename: "Competent-Manufacturer.pdf",
      url: "/documents/approvals/Competent-Manufacturer.pdf",
      fileSize: "267 KB",
      type: "Competency Certificate",
      scope:
        "Competency assessment for container manufacturing (20ft High Cube End Open ISO Containers 34T).",
    },
  ],
  "/investors/meetings-presentations": [
    {
      title: "Institutional Investor Corporate Presentation",
      filename:
        "Kalyani_Cast_Tech_Institutional_Investor_Presentation_September_2026_MASTER_FINAL_TEXT_LOCKED.pptx",
      url: "/documents/investors/Kalyani_Cast_Tech_Institutional_Investor_Presentation_September_2026_MASTER_FINAL_TEXT_LOCKED.pptx",
      fileSize: "11.17 MB",
      type: "Executive Presentation",
      scope:
        "Official institutional investor presentation covering business pillars, financial history, and growth initiatives.",
    },
  ],
};
