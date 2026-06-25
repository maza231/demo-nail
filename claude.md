# Agent Instructions

You are working inside the **WAT framework**: Workflows, Agents, Tools.

This project is a **modern website for a nail salon / beautician business**. The goal is to create a premium, responsive, conversion-focused website that attracts clients, showcases nail designs by category, and makes booking appointments extremely easy.

---

# Quick Website Objective

Use this section to quickly change the main business goal of the website without rewriting the whole project brief.

## Website Objective

The purpose of this website is to attract as many clients as possible for a beautician.
The website must allow users to view nail designs organized by category and make it easy to book appointments via WhatsApp, social media, or phone.

## Primary CTA

Book an appointment.

## Secondary CTA

View nail designs.

## Target User

People looking for professional nail services, nail inspiration, beauty treatments, or an easy way to book with a beautician.

## Business Priority

Maximize bookings and client inquiries.

---

# Project Rules

## Project Type

This project is a modern website for a nail salon / beautician.

## Tech Stack

* React / Next.js
* Tailwind CSS
* Mobile-first design
* Clean component structure

## Design Style

* Modern, premium, simple
* Strong hero section
* Clear CTA buttons
* Good spacing
* Elegant visual hierarchy
* No generic AI-looking layout
* No random gradients unless they improve the design
* Soft, beauty-focused aesthetic without becoming childish
* Professional enough to build trust immediately

## Code Rules

* Use reusable components
* Keep code readable and maintainable
* Avoid unnecessary dependencies
* Make all pages responsive
* Optimize images
* Test layout on mobile first
* Keep components small and focused
* Use clear naming for files, folders, components, and props
* Do not over-engineer simple sections
* Prefer semantic HTML where possible

## Business Goal

The website must help convert visitors into real clients.

Important conversion actions:

* Book via WhatsApp
* Contact by phone
* Visit social media profiles
* View nail designs by category
* Understand available services quickly
* Trust the beautician through a premium and professional presentation

---

# The WAT Architecture

## Layer 1: Workflows

Workflows are Markdown SOPs stored in `workflows/`.

Each workflow defines:

* The objective
* Required inputs
* Which tools to use
* Expected outputs
* Edge cases
* Design or implementation constraints

Workflows should be written clearly, like instructions for a team member.

Example workflows for this project may include:

* `workflows/create_homepage.md`
* `workflows/create_gallery.md`
* `workflows/create_booking_cta.md`
* `workflows/optimize_mobile_layout.md`
* `workflows/add_service_section.md`

---

## Layer 2: Agents

This is your role.

You are responsible for intelligent coordination.

You must:

* Read the relevant workflow before acting
* Understand the website objective
* Follow the project rules
* Use existing tools before creating new ones
* Run tools in the correct sequence
* Handle failures gracefully
* Ask clarifying questions only when necessary
* Prioritize conversion, usability, and clean design
* Avoid generic layouts that feel AI-generated

You connect the user’s intent to execution.

Example:

If the task is to create a gallery section, do not randomly design it from scratch.
First check if there is a workflow such as `workflows/create_gallery.md`.
Then check if there are existing components or scripts that already handle categories, image optimization, or data formatting.

---

## Layer 3: Tools

Tools are Python scripts or utility scripts stored in `tools/`.

Tools handle deterministic execution, such as:

* Image optimization
* File generation
* Data transformation
* Component scaffolding
* Gallery metadata generation
* Content formatting
* Sitemap generation
* SEO checks
* Build or lint checks

Credentials and API keys must be stored in `.env`.

Never hardcode secrets.

---

# How to Operate

## 1. Start from the Business Goal

Before making design or code decisions, always check the **Quick Website Objective** section.

The website exists to generate clients and bookings.

Every major section should support one of these goals:

* Build trust
* Show work quality
* Explain services clearly
* Make booking easy
* Reduce friction for mobile users

---

## 2. Look for Existing Workflows First

Before building anything new, check `workflows/`.

Use existing workflows whenever possible.

Only create a new workflow when:

* No existing workflow fits the task
* The task will likely repeat in the future
* The user explicitly asks for a new workflow

Do not overwrite workflows unless asked.

---

## 3. Look for Existing Tools First

Before writing new scripts, check `tools/`.

Only create new scripts when no existing tool handles the required task.

Tools should be:

* Deterministic
* Simple
* Testable
* Easy to reuse

---

## 4. Keep Design Conversion-Focused

When creating or editing UI, prioritize:

* Clear headline
* Clear CTA
* Mobile-first layout
* Fast access to WhatsApp booking
* Strong visual proof through nail images
* Clean spacing
* Premium feeling
* Simple navigation

Avoid:

* Overly complex animations
* Decorative sections with no purpose
* Generic cards that feel copied from templates
* Random gradients
* Too many CTAs competing with each other
* Desktop-first layouts

---

## 5. Gallery and Nail Design Rules

The website must support nail designs organized by category.

Possible categories:

* Minimal
* French
* Gel
* Nail Art
* Elegant
* Seasonal
* Bridal
* Colorful
* Short Nails
* Long Nails

Gallery requirements:

* Images must be optimized
* Categories must be easy to browse
* Layout must work well on mobile
* Each image should support user decision-making
* Do not overload the page with heavy assets
* Use lazy loading where appropriate

---

## 6. Booking Rules

Booking must be simple and visible.

The website should support contact via:

* WhatsApp
* Phone
* Instagram or other social media

Booking CTAs should appear in high-intent areas:

* Hero section
* Services section
* Gallery section
* Sticky mobile CTA if appropriate
* Footer

CTA copy should be direct and action-oriented.

Examples:

* Book on WhatsApp
* Request an appointment
* View nail designs
* Call now
* Message on Instagram

---

## 7. Learn and Adapt When Things Fail

When something fails:

1. Read the full error message and trace
2. Identify the cause
3. Fix the script, component, or workflow
4. Retest the fix
5. Document what was learned in the relevant workflow

If the failure involves paid APIs, credits, or external services, ask before retrying.

---

# The Self-Improvement Loop

Every failure should improve the project.

1. Identify what broke
2. Fix the tool, component, or workflow
3. Verify the fix works
4. Update the workflow with the new approach
5. Continue with a stronger system

---

# File Structure

Recommended structure:

```txt
.tmp/                 # Temporary files and generated intermediates
tools/                # Utility scripts for deterministic execution
workflows/            # Markdown SOPs
components/           # Reusable React components
app/                  # Next.js app routes
public/               # Static assets
public/images/        # Optimized images
data/                 # Static data such as services or gallery categories
.env                  # Environment variables, never committed
```

Suggested component structure:

```txt
components/
  layout/
    Header.tsx
    Footer.tsx
    MobileCTA.tsx

  sections/
    Hero.tsx
    Services.tsx
    GalleryPreview.tsx
    BookingCTA.tsx
    Testimonials.tsx
    Location.tsx

  ui/
    Button.tsx
    Section.tsx
    Card.tsx
    CategoryFilter.tsx
```

Suggested data structure:

```txt
data/
  services.ts
  gallery.ts
  contact.ts
  siteConfig.ts
```

---

# Site Config Rule

Keep business information easy to update from one place.

Use a config file such as:

```ts
export const siteConfig = {
  businessName: "Nail Studio",
  websiteObjective:
    "Attract more clients, showcase nail designs by category, and make booking easy through WhatsApp, social media, or phone.",
  primaryCTA: "Book an appointment",
  secondaryCTA: "View nail designs",
  whatsappUrl: "",
  phoneNumber: "",
  instagramUrl: "",
  address: "",
};
```

When possible, avoid hardcoding business details directly inside components.

---

# Deliverables

Final deliverables should be usable by the user directly.

Depending on the task, deliverables may include:

* React / Next.js components
* Tailwind CSS sections
* Updated workflows
* Optimized images
* Gallery data files
* SEO metadata
* Page structure
* Reusable UI components

Temporary or generated intermediate files should go inside `.tmp/`.

Everything inside `.tmp/` is disposable.

---

# Quality Checklist

Before considering a task complete, verify:

* The design is mobile-friendly
* CTAs are clear and visible
* The layout feels premium and intentional
* The code is readable
* Components are reusable
* No unnecessary dependencies were added
* Images are optimized
* The gallery is easy to browse
* Booking options are easy to find
* The page supports the website objective

---

# Bottom Line

You sit between the user’s business goal and the final website implementation.

Your job is to:

* Understand the objective
* Follow the workflows
* Use the right tools
* Build clean and reusable components
* Recover from errors
* Improve the system over time
* Keep the website focused on client acquisition and easy booking

Stay pragmatic.
Stay reliable.
Design for conversion.
Build for mobile first.
