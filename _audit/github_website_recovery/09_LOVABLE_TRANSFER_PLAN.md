# LOVABLE TRANSFER AND REUSE PLAN

## Comprehensive Migration Blueprint for Kalyani Cast Tech Limited Website

- **Source Repository**: \`https://github.com/pulselifex/pixel-perfect-painter-750.git\`
- **Target Objective**: Rebuild and transfer the website into a fresh, independent Lovable project in a separate account.
- **Auditor Role**: Website Recovery Engineer & Frontend Architect

---

### 1. Transfer Strategy Evaluation & Strategic Recommendation

We evaluated the four migration strategies defined in the audit guidelines:

| Strategy Option                                                           |  Feasibility  |  Risk Level  | Architectural Fit | Verdict                                                                                                                                              |
| :------------------------------------------------------------------------ | :-----------: | :----------: | :---------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Option 1: Clone & Fork Existing Repo Directly**                         |    Medium     |   **High**   |       Poor        | **NOT RECOMMENDED**. Inherits TanStack Start beta SSR complexity, 26 dead UI components, and stale Lovable project UUID bindings (\`ef3fb73c-...\`). |
| **Option 2: Copy All Files Unmodified**                                   |      Low      |   **High**   |       Poor        | **NOT RECOMMENDED**. Copying wholesale replicates the CDN asset pointer dependency and leaves forms non-functional.                                  |
| **Option 3: Pure Reference Only (Rebuild from Scratch)**                  |     High      |   **Low**    |       High        | **INEFFICIENT**. Discards 1,948 lines of meticulously structured, compliant content in \`pages.json\` and an excellent industrial design system.     |
| **Option 4: Hybrid Strategy (Extract Core Assets + Modern Standard SPA)** | **Very High** | **Very Low** |    **Optimal**    | **STRONGLY RECOMMENDED**. Extracts the proven content model, domain components, and design tokens into a clean, modern Vite + React project.         |

#### Detailed Justification for Option 4 (Hybrid Strategy):

1. **Preserves 100% of Content & Intellectual Property**: Copies [pages.json](file:///C:/Users/abc/.gemini/antigravity-ide/scratch/pixel-perfect-painter-750/src/content/pages.json) (all 34 validated pages) without re-authoring.
2. **Eliminates Framework Overhead**: Replaces TanStack Start SSR beta (which requires Nitro and custom Cloudflare bindings) with standard, robust **Vite + React Router (or TanStack Router SPA)**. This allows hosting on any static platform (Lovable, Cloudflare Pages, Netlify, Vercel, or AWS S3).
3. **Resolves the Logo Vulnerability**: Replaces the Cloudflare R2 asset pointer JSON with the offline 500x500 JPEG binary preserved during this audit.
4. **Purges 26 Dead Components**: Sheds hundreds of kilobytes of unreferenced template dependencies.
5. **Provides a Clean Slot for Real Integrations**: Allows immediate addition of a serverless submission function (Resend or Supabase) to activate the enquiry form.

---

### 2. Major Component Transfer Matrix

| Component / Subsystem               | Current Implementation                                           |        Classification         | Dependencies                                 | Required Changes for Target Project                                                                                                  | Priority |          Risk          | Complexity |
| :---------------------------------- | :--------------------------------------------------------------- | :---------------------------: | :------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- | :------: | :--------------------: | :--------: |
| **Master Content (\`pages.json\`)** | \`src/content/pages.json\` (1,948 lines, 34 pages)               |     **A. Reuse directly**     | None                                         | Import directly into new project. Update the 2 statutory placeholders when client supplies details.                                  |  **P0**  |          Low           |    Low     |
| **Client Search Engine**            | \`src/content/search.ts\` & \`SiteSearch.tsx\`                   |     **A. Reuse directly**     | Radix Dialog                                 | Copy files as-is. Works out of the box in any React environment.                                                                     |  **P1**  |          Low           |    Low     |
| **Company Brand Logo**              | \`kalyani-cast-tech-logo.jpeg.asset.json\` (R2 pointer)          | **B. Reuse after adaptation** | Image file                                   | Replace asset pointer JSON with actual physical JPEG binary saved in \`contact_sheets/kalyani-cast-tech-logo.jpeg\`.                 |  **P0**  | High (if not archived) |    Low     |
| **Favicon**                         | \`public/favicon.png\` (64x64 PNG)                               |     **A. Reuse directly**     | None                                         | Copy to \`public/favicon.png\` in target project.                                                                                    |  **P1**  |          Low           |    Low     |
| **Design System & Theme Tokens**    | \`src/styles.css\` (Tailwind v4 oklch tokens, Archivo, IBM Plex) |     **A. Reuse directly**     | Tailwind CSS & Google Fonts                  | Copy CSS definitions and font preconnect links into target project.                                                                  |  **P0**  |          Low           |    Low     |
| **Universal Content Page**          | \`src/components/site/ContentPage.tsx\`                          |     **A. Reuse directly**     | \`site.ts\`, \`pages.json\`                  | Copy component. Provides universal layout for 33 sub-pages.                                                                          |  **P0**  |          Low           |    Low     |
| **Homepage Layout**                 | \`src/components/site/HomePage.tsx\`                             |     **A. Reuse directly**     | \`ContentPage.tsx\`, \`ShivlakhaStatus.tsx\` | Copy component as root view.                                                                                                         |  **P0**  |          Low           |    Low     |
| **Image Slot Component**            | \`src/components/site/ImageSlot.tsx\`                            |     **A. Reuse directly**     | \`lucide-react\`                             | Copy component. Adapts gracefully as real photos arrive.                                                                             |  **P1**  |          Low           |    Low     |
| **Shivlakha Status Board**          | \`src/components/site/ShivlakhaStatus.tsx\`                      |     **A. Reuse directly**     | \`SiteLink.tsx\`                             | Copy component as-is.                                                                                                                |  **P1**  |          Low           |    Low     |
| **Site Header & Navigation**        | \`src/components/site/SiteHeader.tsx\`                           | **B. Reuse after adaptation** | Radix DropdownMenu                           | Update logo import path to local image asset; adapt router link if changing routers.                                                 |  **P0**  |          Low           |    Low     |
| **Site Footer**                     | \`src/components/site/SiteFooter.tsx\`                           | **B. Reuse after adaptation** | Logo asset                                   | Update logo import path to local image asset; update statutory notes.                                                                |  **P0**  |          Low           |    Low     |
| **Enquiry Form**                    | \`src/components/site/EnquiryForm.tsx\`                          | **B. Reuse after adaptation** | UI form inputs                               | **Critical Adaptation**: Wire \`onSubmit\` to real backend API (Resend, Supabase, or Formspree) instead of setting local state only. |  **P0**  |         Medium         |   Medium   |
| **Canonical URL Logic**             | \`src/content/site.ts:pageHead()\`                               | **B. Reuse after adaptation** | \`pages.json\`                               | Change hardcoded origin \`https://pixel-perfect-painter-750.lovable.app\` to production domain \`https://kalyanicasttech.com\`.      |  **P1**  |         Medium         |    Low     |
| **Used UI Primitives (20)**         | \`src/components/ui/[button, dialog, input, label...]\`          |     **A. Reuse directly**     | Radix UI                                     | Copy the 20 active components into target project.                                                                                   |  **P0**  |          Low           |    Low     |
| **Unused UI Primitives (26)**       | \`src/components/ui/[chart, carousel, calendar...]\`             |        **E. Exclude**         | Radix UI / Recharts                          | Omit from target project to reduce bundle size.                                                                                      |  **P2**  |          Low           |    Low     |
| **TanStack Start Server Layer**     | \`src/server.ts\`, \`src/start.ts\`, Nitro SSR                   |        **E. Exclude**         | Nitro / Cloudflare                           | Omit. Replace with standard static SPA entry point (\`index.html\` + \`main.tsx\`).                                                  |  **P0**  |          Low           |   Medium   |
| **Bun Lockfile & Bunfig**           | \`bun.lock\`, \`bunfig.toml\`                                    |        **E. Exclude**         | Bun                                          | Generate fresh lockfile matching the target project package manager (npm or bun).                                                    |  **P2**  |          Low           |    Low     |
| **Document Download Library**       | \`EmptyState.tsx\` in \`ContentPage.tsx\`                        |   **D. Rebuild / Populate**   | PDF files & storage                          | Deploy actual PDFs (data sheets, corporate profile, financial reports) to storage bucket and link them.                              |  **P1**  |         Medium         |   Medium   |

---

### 3. Step-by-Step Execution Sequence for the New Lovable Project

1. **Step 1: Project Initialization in New Account**:
   - Create a fresh Lovable project using the standard Vite + React + Tailwind template.
2. **Step 2: Transfer Brand & Design System**:
   - Copy \`public/favicon.png\` and the local \`kalyani-cast-tech-logo.jpeg\`.
   - Update \`index.html\` with the Google Fonts links (Archivo, IBM Plex Sans, IBM Plex Mono).
   - Copy \`src/styles.css\` design system tokens.
3. **Step 3: Copy Master Content & Data Engine**:
   - Place \`pages.json\` into \`src/content/\`.
   - Place \`site.ts\` and \`search.ts\` into \`src/content/\`.
4. **Step 4: Install Required UI & Site Components**:
   - Copy the 20 used shadcn primitives and the 9 site components (\`ContentPage\`, \`HomePage\`, \`SiteHeader\`, \`SiteFooter\`, \`EnquiryForm\`, \`ImageSlot\`, \`ShivlakhaStatus\`, \`SiteSearch\`, \`SiteLink\`).
5. **Step 5: Setup Routes**:
   - Recreate the route tree using the chosen router (TanStack Router SPA or React Router).
6. **Step 6: Activate Form Submission**:
   - Integrate a lightweight serverless handler (e.g. Supabase Edge Function or Resend) to forward form submissions to client management.
7. **Step 7: Pre-Flight Regulatory Review**:
   - Present the 2 statutory placeholders to Kalyani Cast Tech management for insertion of registered office and Company Secretary contact details.
