export interface PageAssetConfig {
  src: string;
  alt: string;
  caption: string;
}

export interface PageDocumentConfig {
  title: string;
  filename: string;
  url: string;
  fileSize: string;
  type: string;
  scope: string;
}

export const ROUTE_ASSETS: Record<string, PageAssetConfig> = {
  "/company": {
    src: "/assets/company/Kalyani Team.JPG",
    alt: "Kalyani Cast Tech manufacturing engineering and operations workforce",
    caption: "Kalyani Cast Tech engineering, fabrication and operations team.",
  },
  "/company/our-journey": {
    src: "/assets/company/2016-Indian-Railways-Plan-to-Introduce-Dwarf-ContainersDesigned-and-Developed-by-Shri-Naresh-Kumar-Director-Kalyani-Cast-Tech.jpg",
    alt: "2016 Indian Railways initiative on dwarf containers designed by Shri Naresh Kumar",
    caption:
      "2016 national media record of dwarf containers developed for Indian Railways by Shri Naresh Kumar, Director.",
  },
  "/containers-solutions": {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "Specialised Container engineered for bulk salt and steel cargo",
    caption: "Specialised container design engineered for bulk salt and steel transportation.",
  },
  "/containers-solutions/standard-containers": {
    src: "/assets/containers/DSC_1608.JPG.jpeg",
    alt: "Standard ISO freight container production stack at Rewari Works",
    caption: "Standard ISO freight container fabrication and yard staging.",
  },
  "/containers-solutions/specialised-containers": {
    src: "/assets/containers/Spl Cont Salt n Steel cargoHD.jpeg",
    alt: "Specialised Freight Container engineered for heavy industrial cargo",
    caption:
      "Specialised freight container design engineered for bulk mineral, salt and steel cargo movement.",
  },
  "/containers-solutions/rail-parcel-vehicle-cargo": {
    src: "/assets/containers/40HC Bike Carrying Container.jpeg",
    alt: "40ft High Cube Two-Wheeler Carrying Container",
    caption:
      "40ft High Cube container configured with internal racking for motorcycle and two-wheeler movement.",
  },
  "/containers-solutions/application-specific-designs": {
    src: "/assets/containers/40_spl_steel_drawing_elevation.png",
    alt: "Structural CAD elevation drawing for specialised 40ft steel freight container",
    caption: "Structural engineering CAD elevation drawing for bespoke cargo configurations.",
  },
  "/manufacturing": {
    src: "/assets/manufacturing/Rewari Factory.jpg",
    alt: "Kalyani Cast Tech Container Manufacturing Plant at Rewari, Haryana",
    caption:
      "Rewari manufacturing facility: container shell fabrication, structural welding, painting and assembly.",
  },
  "/manufacturing/container-manufacturing": {
    src: "/assets/manufacturing/Container Boxing Process.jpg",
    alt: "Shopfloor container panel boxing and structural fit-up process",
    caption: "Stage 1: Container boxing and precision fit-up at Rewari works.",
  },
  "/manufacturing/design-engineering": {
    src: "/assets/containers/40 HC Spl Cotton Contr.png",
    alt: "FEA and 3D structural model of high-cube freight container",
    caption: "Finite Element Analysis (FEA) and 3D CAD modeling for cargo load distribution.",
  },
  "/manufacturing/testing-quality": {
    src: "/assets/manufacturing/Container Welding Process after Boxing.jpg",
    alt: "Container structural welding inspection and quality assurance",
    caption: "Precision welding and structural integrity testing prior to surface treatment.",
  },
  "/manufacturing/facilities-locations": {
    src: "/assets/manufacturing/Rewari Factory.jpg",
    alt: "Rewari manufacturing plant overview",
    caption:
      "Rewari Works (Container Manufacturing) & Shivlakha Hub (Multi-modal Terminal under development).",
  },
  "/shivlakha-rail-logistics": {
    src: "/assets/shivlakha/Ktech Rail Siding Siding n Plant access via rail.jpg",
    alt: "Private rail siding track connecting to Indian Railways broad-gauge network at Shivlakha",
    caption:
      "Shivlakha private rail siding track connecting directly to the broad-gauge rail corridor in Kachchh, Gujarat.",
  },
  "/shivlakha-rail-logistics/gati-shakti-cargo-terminal": {
    src: "/assets/shivlakha/Ktech Rail Siding2.jpg",
    alt: "Gati Shakti Cargo Terminal siding and rail track layout",
    caption: "Private railway track layout supporting broad-gauge rake movement at Shivlakha GCT.",
  },
  "/shivlakha-rail-logistics/inland-container-depot": {
    src: "/assets/shivlakha/DSC_1613.JPG.jpeg",
    alt: "Container yard staging and multimodal handling platform",
    caption:
      "Container staging area and terminal handling infrastructure under development at Shivlakha.",
  },
  "/company/leadership": {
    src: "/images/legacy-site/about-r.jpg",
    alt: "Kalyani Cast Tech executive leadership and engineering directors",
    caption: "Executive directors and engineering leadership at Kalyani Cast Tech Limited.",
  },
  "/resources/news-media": {
    src: "/images/media/2nd-March-2017-First-Trial-Run-for-Double-Stack-Dwarf-Container-Trains-Inaugurated-by-Hon-MR-Through-Video-Link.jpg",
    alt: "Double Stack Dwarf Container train inaugural trial run",
    caption:
      "2017 inaugural trial run for Double Stack Dwarf Container trains inaugurated by Hon. Minister for Railways.",
  },
  "/resources/quality-certifications": {
    src: "/documents/approvals/LR-Foundry-Approval-2024-Page-1.png",
    alt: "Lloyd's Register Approved Manufacturer of Steel Castings Certificate",
    caption:
      "Lloyd's Register EMEA Approval LR2489004WA (Valid 2024-2027) for container corner castings.",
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
