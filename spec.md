# Best Online Assessment Platform

## Current State
The project has a standard Caffeine scaffold with a React + Tailwind CSS frontend and a Motoko backend. No `App.tsx` or landing page content exists yet. The UI component library (shadcn/ui) is fully set up.

## Requested Changes (Diff)

### Add
- `App.tsx` — full single-page landing page with the following sections:
  - **Sticky Navbar** — brand name "Best Online Assessment Platform" with smooth-scroll nav links (About, Features, Use Cases, Benefits, Company)
  - **Hero Section** — headline, subheadline, description, "Get Started" and "Learn More" CTA buttons
  - **About/Overview Section** — "Why Online Assessment Platforms Matter" with two content paragraphs
  - **Features Section** — "Key Features" grid of 6 cards with icons: Accuracy & Fairness, AI-Powered Proctoring, Customizable Tests, Detailed Analytics, HR System Integration, Multi-Device Accessibility
  - **Use Cases Section** — "Perfect For Every Hiring Need" highlighting Campus Hiring, Lateral Recruitment, Bulk Hiring Drives
  - **Benefits Section** — "Build Stronger Teams" with descriptive content
  - **Powered By Section** — MYAnatomy branding, description, and link to https://myanatomy.ai/
  - **Footer** — MYAnatomy link, copyright "© 2026 MYAnatomy. All rights reserved."

### Modify
- `index.css` — ensure smooth scroll behavior is applied globally

### Remove
- Nothing

## Implementation Plan
1. Create `src/frontend/src/App.tsx` with all landing page sections
2. Add Lucide React icons for feature cards
3. Apply smooth scroll on `<html>` via index.css
4. Use Tailwind blue/indigo color tokens throughout
5. Implement sticky navbar with scroll-aware background transition
6. Add hover effects and subtle entrance animations on feature cards and use case cards
7. Ensure full responsiveness across mobile, tablet, and desktop breakpoints
8. Add deterministic `data-ocid` markers to all interactive CTAs, nav links, and buttons
