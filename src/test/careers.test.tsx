import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CareersPage } from "@/routes/careers";

/**
 * /careers page tests — renders the approved H1, the "no current openings /
 * join our talent pool" placeholder (no fabricated vacancies), the recruitment
 * desk contact, the 4-stage hiring process, and the approved engineering
 * culture proof points.
 */
describe("Careers page (/careers)", () => {
  it("renders the approved H1 and a careers landmark", () => {
    render(<CareersPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Build a career in freight engineering/i }),
    ).toBeInTheDocument();
  });

  it("shows the no-current-openings talent-pool placeholder (never fabricated vacancies)", () => {
    render(<CareersPage />);
    expect(
      screen.getByRole("heading", { name: /No current openings/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/join our talent pool/i)).toBeInTheDocument();
  });

  it("exposes the recruitment desk email and phone", () => {
    render(<CareersPage />);
    const mail = screen.getByRole("link", { name: /careers@kalyanicasttech\.com/i });
    expect(mail).toHaveAttribute("href", expect.stringContaining("mailto:careers@kalyanicasttech.com"));
    expect(
      screen.getByRole("link", { name: /\+91-9650891119/ }),
    ).toBeInTheDocument();
  });

  it("renders all 4 hiring-process stages", () => {
    render(<CareersPage />);
    for (const stage of [
      /Application review/i,
      /Technical & domain interview/i,
      /Plant \/ site assessment/i,
      /Offer & onboarding/i,
    ]) {
      expect(screen.getByText(stage)).toBeInTheDocument();
    }
  });

  it("renders the approved engineering culture proof points", () => {
    render(<CareersPage />);
    expect(screen.getByText(/ISO 1496 Series-1 containers/i)).toBeInTheDocument();
    expect(screen.getByText("40-tonne universal testing machine")).toBeInTheDocument();
    expect(screen.getByText(/Structural validation/i)).toBeInTheDocument();
    expect(screen.getByText(/impact testing/i)).toBeInTheDocument();
    expect(screen.getByText(/Lloyd's Register certified/i)).toBeInTheDocument();
  });

  it("links out to Manufacturing and Shivlakha", () => {
    render(<CareersPage />);
    expect(
      screen.getByRole("link", { name: /Explore Manufacturing/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Discover Shivlakha/i }),
    ).toBeInTheDocument();
  });
});
