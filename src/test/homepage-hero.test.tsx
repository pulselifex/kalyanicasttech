import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { HomePage } from "@/components/site/HomePage";
import { HomeIntegratedHero } from "@/components/site/HomeIntegratedHero";

describe("WP-5B.3 — Kalyani Corporate Homepage & Industrial Hero", () => {
  describe("Section 1: Industrial Hero (HomeIntegratedHero)", () => {
    it("renders the strategic transformation narrative in the primary H1", () => {
      render(<HomeIntegratedHero />);
      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading.textContent).toMatch(/Engineering India's Industrial Freight/i);
      expect(heading.textContent).toMatch(/From Foundry Heritage to Integrated Multimodal Logistics/i);
    });

    it("displays the approved supporting brand line", () => {
      render(<HomeIntegratedHero />);
      expect(screen.getByText(/Built for what India moves/i)).toBeInTheDocument();
    });

    it("presents Kalyani Cast Tech Limited as the sole corporate identity in the hero", () => {
      render(<HomeIntegratedHero />);
      expect(
        screen.getByText(/Kalyani Cast Tech Limited designs and manufactures specialised freight containers/i)
      ).toBeInTheDocument();
      // Ensure KMT is NOT mentioned in the hero section
      expect(screen.queryByText(/KMT Engineering/i)).not.toBeInTheDocument();
    });

    it("provides the two primary call-to-action buttons with correct destinations", () => {
      render(<HomeIntegratedHero />);
      const exploreMfg = screen.getByRole("link", { name: /Explore Manufacturing/i });
      expect(exploreMfg).toBeInTheDocument();
      expect(exploreMfg).toHaveAttribute("href", "/manufacturing");

      const discoverShivlakha = screen.getByRole("link", { name: /Discover Shivlakha/i });
      expect(discoverShivlakha).toBeInTheDocument();
      expect(discoverShivlakha).toHaveAttribute("href", "/shivlakha-rail-logistics");
    });

    it("renders dynamic container and wagon carousel with authentic slides and controls", () => {
      render(<HomeIntegratedHero />);
      const carousel = screen.getByRole("region", {
        name: /Kalyani Cast Tech Container and Wagon Product Showcase/i,
      });
      expect(carousel).toBeInTheDocument();

      // Verified first container slide
      const firstImage = screen.getByAltText(/20 Feet GP Standard ISO Container on Rail Rake/i);
      expect(firstImage).toBeInTheDocument();
      expect(firstImage).toHaveAttribute("src", "/assets/containers/20' ISO Container on rake.png");

      // Controls present
      expect(screen.getByRole("button", { name: /Previous product slide/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Next product slide/i })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /Pause automatic carousel rotation/i })).toBeInTheDocument();
    });
  });

  describe("Complete Homepage Section Architecture (8 Approved Sections)", () => {
    it("renders Section 2: Corporate Transformation with 3 chronological stages", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", {
          name: /Corporate Transformation: From Foundry Heritage to Integrated Logistics/i,
        })
      ).toBeInTheDocument();

      expect(screen.getByText(/Stage 01 · Foundry & Metallurgical Engineering/i)).toBeInTheDocument();
      expect(screen.getByText(/Stage 02 · Freight Container Manufacturing/i)).toBeInTheDocument();
      expect(screen.getByText(/Stage 03 · Multimodal Rail Logistics Platform/i)).toBeInTheDocument();

      expect(screen.getByText(/IS 12117:1996 Class A ferrous foundry at Rewari Works/i)).toBeInTheDocument();
      expect(screen.getByText(/16 specialised container designs/i)).toBeInTheDocument();
      expect(screen.getByText(/150-acre Integrated Shivlakha Project/i)).toBeInTheDocument();
    });

    it("renders Section 3: About Kalyani Cast Tech Limited corporate profile and metrics", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", { name: /^About Kalyani Cast Tech Limited$/i })
      ).toBeInTheDocument();
      expect(screen.getByText(/Corporate Profile · BSE SME: 544023/i)).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /Read Corporate Profile/i })).toHaveAttribute(
        "href",
        "/about-us"
      );

      // Key metrics
      expect(screen.getByText("16+")).toBeInTheDocument();
      expect(screen.getByText("Class A")).toBeInTheDocument();
      expect(screen.getByText("80T Rig")).toBeInTheDocument();
      expect(screen.getAllByText("150 Acres").length).toBeGreaterThanOrEqual(1);
    });

    it("renders Section 4: Manufacturing Capabilities with 4 destination cards", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", { name: /Integrated Facilities & Production Infrastructure/i })
      ).toBeInTheDocument();

      expect(screen.getByRole("link", { name: /View Operating Facilities/i })).toHaveAttribute(
        "href",
        "/facilities"
      );
      expect(screen.getByRole("link", { name: /View Products Catalogue/i })).toHaveAttribute(
        "href",
        "/products-applications"
      );
      const innovationLinks = screen.getAllByRole("link", { name: /Explore Innovations/i });
      expect(innovationLinks[0]).toHaveAttribute("href", "/innovation");
      expect(screen.getByRole("link", { name: /Review Quality Rig & Testing/i })).toHaveAttribute(
        "href",
        "/engineering-quality"
      );
    }, 15000);

    it("renders Section 5: Integrated Shivlakha Project with 150-acre table and strictly omits KMT wording per Management Clarification 1", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", { name: /The Integrated Shivlakha Project/i })
      ).toBeInTheDocument();

      // KMT omitted per Management Clarification 1 (reserved exclusively for Shivlakha page introduction)
      expect(screen.queryByText(/KMT Engineering/i)).not.toBeInTheDocument();

      // 150-Acre Land Allocation Table
      expect(
        screen.getByRole("heading", {
          name: /Authorised 150-Acre Platform Allocation & Operational Status/i,
        })
      ).toBeInTheDocument();

      const table = screen.getByRole("table");
      expect(table).toBeInTheDocument();

      // Row checks
      expect(within(table).getByText("Gati Shakti Terminal")).toBeInTheDocument();
      expect(within(table).getAllByText("30 Acres").length).toBe(2); // GCT and ICT both 30 Acres
      expect(within(table).getByText("Rail Infrastructure Ready")).toBeInTheDocument();

      expect(within(table).getByText("Inland Container Terminal")).toBeInTheDocument();
      expect(within(table).getByText("Under Construction")).toBeInTheDocument();

      expect(within(table).getByText("Container and wagon manufacturing shed")).toBeInTheDocument();
      expect(within(table).getByText("5 Acres")).toBeInTheDocument();
      expect(within(table).getByText("Manufacturing Infrastructure")).toBeInTheDocument();

      expect(within(table).getByText("Future expansion")).toBeInTheDocument();
      expect(within(table).getByText("85 Acres")).toBeInTheDocument();
      expect(within(table).getByText("Available for Expansion")).toBeInTheDocument();

      expect(within(table).getByText("Total Master Plan Allocation")).toBeInTheDocument();
      expect(within(table).getByText("150 Acres")).toBeInTheDocument();
    });

    it("renders Section 6: Innovation & Specialized Concepts with authentic imagery", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", { name: /Engineered for Physical Freight Challenges/i })
      ).toBeInTheDocument();

      expect(screen.getByText("Double-Stack Dwarf Containers")).toBeInTheDocument();
      expect(screen.getByText("304-Grade Stainless Steel Salt Containers")).toBeInTheDocument();
      expect(screen.getByText("Heavy Open-Top Coiltainers")).toBeInTheDocument();
      expect(screen.getByText("CUBOID Parcel & Automotive Boxes")).toBeInTheDocument();

      // Caveat note
      expect(
        screen.getByText(/Certain specialized container designs and rail wagon concepts represent custom engineering solutions/i)
      ).toBeInTheDocument();
    });

    it("renders Section 7: Corporate Trust, Quality Accreditations & Statutory Governance", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", {
          name: /Engineering Discipline, Certifications & Corporate Governance/i,
        })
      ).toBeInTheDocument();

      expect(screen.getByText("Triple ISO Management Accreditations")).toBeInTheDocument();
      expect(screen.getByText("In-House Metallurgical & NDT Labs")).toBeInTheDocument();
      expect(screen.getByText("Full-Scale ISO 1496 Series-1 Load Rig")).toBeInTheDocument();
      expect(screen.getByText("Listed Corporate Governance & Transparency")).toBeInTheDocument();
    });

    it("renders Section 8: Commercial Business Enquiry with direct enquiry and directory buttons", () => {
      render(<HomePage />);
      expect(
        screen.getByRole("heading", {
          name: /Discuss Your Cargo Movement & Container Requirements/i,
        })
      ).toBeInTheDocument();

      const enquiryLink = screen.getByRole("link", { name: /Commercial Enquiry Form/i });
      expect(enquiryLink).toBeInTheDocument();
      expect(enquiryLink).toHaveAttribute("href", "/contact#enquiry-form");

      const directoryLink = screen.getByRole("link", { name: /Corporate Directory & Offices/i });
      expect(directoryLink).toBeInTheDocument();
      expect(directoryLink).toHaveAttribute("href", "/contact");
    });
  });
});
