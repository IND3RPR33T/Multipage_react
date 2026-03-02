# ⚡ ReactApp — Multi-Page React Application

> A fully-featured multi-page SPA built with **Create React App**, **React Router v6**, and tested with **React Testing Library**. Featuring a premium dark UI with glassmorphism, gradient animations, and 85 passing tests across 9 test suites.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Pages & Components](#pages--components)
- [Component Structure](#component-structure)
- [Testing](#testing)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [React Developer Tools Analysis](#react-developer-tools-analysis)

---

## 🚀 Project Overview

ReactApp is a complete multi-page Single Page Application (SPA) that demonstrates:

- **5 fully-routed pages** using React Router v6
- **20+ reusable React components** following atomic design principles
- **85 unit tests** across 9 test suites using React Testing Library
- **Premium dark UI** with glassmorphism, gradient text, animated components, and responsive layouts
- **Form validation** with real-time error feedback on Login, Register, and Contact pages

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI Library |
| React Router DOM | 6.x | Client-side Routing |
| Create React App | 5.x | Build Tooling |
| React Testing Library | 16.x | Component Testing |
| Jest | (via CRA) | Test Runner |
| @testing-library/jest-dom | 6.x | DOM Matchers |
| Google Fonts (Inter, Outfit) | — | Typography |
| Vanilla CSS | — | Styling / Design System |

---

## ✨ Features

### 🎨 Design System
- **Dark theme** with `#0d0d1a` background and purple/pink accent palette
- **Glassmorphism navbar** with `backdrop-filter: blur(20px)`
- **Gradient text** (purple → pink → teal) on hero headings
- **Smooth micro-animations** — `fadeInUp`, `float`, `pulse`
- **Hover effects** on all interactive cards (translateY + glow shadow)
- **Responsive grid layouts** — 2, 3, and 4-column auto-fit grids
- **CSS custom properties** (design tokens) for colors, spacing, shadows, transitions

### 🧭 Routing
- **Client-side SPA routing** — no full page reloads
- **Active NavLink highlighting** — current route is visually indicated
- **5 distinct routes**: `/`, `/about`, `/contact`, `/login`, `/register`

### 📝 Forms & Validation
- **Real-time client-side validation** on Login, Register, Contact
- **Error state styling** (red border + glow + error message)
- **Loading states** on form submission (spinner text)
- **Success alerts** after valid submission
- **Auto-redirect** after successful login/registration

### 🧪 Testing
- **85 tests** across **9 test suites** — all passing ✅
- Tests cover: rendering, form validation, user interaction, error states, component counts

---

## 📄 Pages & Components

### 1. 🏠 Home Page (`/`)

The Home page is assembled from **5 separate reusable components**:

| # | Component | Description |
|---|---|---|
| 1 | `HeroSection` | Full-width hero with gradient text, badge, and two CTA buttons |
| 2 | `StatsSection` | 4 animated stat cards (50K+ users, 200+ components, 99.9% uptime, 4.9★) |
| 3 | `FeaturesSection` | 6 feature cards with icon boxes and hover glow effects |
| 4 | `TestimonialsSection` | 3 testimonial cards with star ratings, quotes, and author avatars |
| 5 | `PricingSection` | 3-tier pricing cards (Free / Pro ⭐ / Enterprise) with feature lists |

---

### 2. ℹ️ About Page (`/about`)

The About page contains **5 separate components** (4 unique + 1 reused):

| # | Component | Description |
|---|---|---|
| 1 | `AboutHero` | Two-column layout: story text + animated platform card with tech tags |
| 2 | `StatsSection` | Reused from Home — 4 key metrics |
| 3 | `TeamSection` | 4 team member cards with avatar initials, roles, and bios |
| 4 | `SkillsSection` | 6 animated progress bars showing team expertise percentages |
| 5 | `MilestonesSection` | Gradient timeline with 6 company milestone entries |

---

### 3. 📬 Contact Page (`/contact`)

The Contact page uses **3 separate reusable input field components**:

| # | Component | Description |
|---|---|---|
| 1 | `TextInputField` | Reusable single-line input (text / email / tel) with label, error state, required marker |
| 2 | `SelectInputField` | Reusable dropdown select with dynamic `options` array prop and error state |
| 3 | `TextareaInputField` | Reusable multi-line textarea with character counter and error state |

The Contact page also displays 4 contact info cards (Email, Phone, Location, Hours) and performs full form validation before submission.

---

### 4. 🔐 Login Page (`/login`)

- Email + Password fields with validation
- Error messages for: empty fields, invalid email format, short password
- Loading spinner state during fake API call
- Auto-redirects to Home on success
- Link to Register page

---

### 5. 📝 Register Page (`/register`)

- Full Name, Email, Password, Confirm Password fields
- Validation: required fields, email format, minimum 8-char password, password match
- Loading state + success alert
- Link back to Login page

---

### 🔗 Shared Components

| Component | Description |
|---|---|
| `Navbar` | Sticky glassmorphism nav with `NavLink` active state, brand logo, 5 nav links |
| `Footer` | Simple footer with brand name and dynamic copyright year |

---

## 🏗 Component Structure

```
src/
├── App.js                          # Root: BrowserRouter + Routes
├── App.test.js                     # App-level tests (3 tests)
├── index.js                        # React 18 root render
├── index.css                       # Global design system (CSS variables, animations)
│
├── pages/
│   ├── Home.js                     # Assembles 5 home components
│   ├── About.js                    # Assembles 5 about components
│   ├── Contact.js                  # Form with 3 input components
│   ├── Login.js                    # Auth form (email + password)
│   └── Register.js                 # Auth form (4 fields)
│
├── components/
│   ├── shared/
│   │   ├── Navbar.js               # Sticky nav with NavLink
│   │   └── Footer.js               # Footer with year
│   │
│   ├── home/
│   │   ├── HeroSection.js          # Hero banner
│   │   ├── StatsSection.js         # 4 stat cards
│   │   ├── FeaturesSection.js      # 6 feature cards
│   │   ├── TestimonialsSection.js  # 3 testimonial cards
│   │   └── PricingSection.js       # 3 pricing tiers
│   │
│   ├── contact/
│   │   ├── TextInputField.js       # Reusable text/email/tel input
│   │   ├── SelectInputField.js     # Reusable dropdown select
│   │   └── TextareaInputField.js   # Reusable multi-line textarea
│   │
│   └── about/
│       ├── AboutHero.js            # Two-column hero
│       ├── TeamSection.js          # 4 team member cards
│       ├── SkillsSection.js        # Animated skill bars
│       └── MilestonesSection.js    # Company timeline
│
└── __tests__/
    ├── Navbar.test.js              # 7 tests
    ├── Footer.test.js              # 4 tests
    ├── Home.test.js                # 11 tests
    ├── About.test.js               # 12 tests
    ├── Contact.test.js             # 13 tests
    ├── Login.test.js               # 10 tests
    ├── Register.test.js            # 8 tests
    └── InputComponents.test.js     # 17 tests
                                    # App.test.js → 3 additional tests
                                    # ─────────────────────────────────
                                    # TOTAL: 85 tests across 9 suites ✅
```

---

## 🧪 Testing

### Test Results Summary

```
Test Suites: 9 passed, 9 total
Tests:       85 passed, 85 total
Snapshots:   0 total
Time:        ~3 s
```

### Test Suites Breakdown

| Test File | Tests | What's Covered |
|---|---|---|
| `App.test.js` | 3 | Navbar present, Footer present, Home page default route |
| `Navbar.test.js` | 7 | Brand render, all 5 nav links present |
| `Footer.test.js` | 4 | Footer element, brand, copyright text, current year |
| `Home.test.js` | 11 | All 5 sections, CTA button, stat/feature/testimonial/pricing counts |
| `About.test.js` | 12 | All 5 sections, team cards count, skill bars, milestones, headings |
| `Contact.test.js` | 13 | All 3 input components, form validation, input typing, success alert |
| `Login.test.js` | 10 | Form render, email/password inputs, validation errors, register link |
| `Register.test.js` | 8 | 4 fields, password mismatch, short password error, sign-in link |
| `InputComponents.test.js` | 17 | TextInputField (7), SelectInputField (5), TextareaInputField (5) |

### Running Tests

```bash
# Run all tests once
npm test -- --watchAll=false

# Run tests in watch mode
npm test

# Run a specific test file
npm test -- --testPathPattern="Contact"

# Run with verbose output
npm test -- --watchAll=false --verbose
```

### Testing Approach (React Testing Library)

RTL tests are written following the **Testing Library philosophy** — test behaviour as the user sees it, not implementation details:

- `getByTestId()` — for stable component-level queries
- `getByRole()` — for accessible semantic queries (links, buttons)
- `getByText()` / `getByPlaceholderText()` — for visible content
- `fireEvent.change()` / `fireEvent.click()` — for user interactions
- `waitFor()` — for async state updates (validation feedback)

---

## 📸 Screenshots

### 🏠 Home Page — Hero Section

![Home Page Hero](screenshots/home_hero.png)

### 🏠 Home Page — Features Section

![Home Page Features](screenshots/home_features.png)

### ℹ️ About Page

![About Page](screenshots/about_page.png)

### 📬 Contact Page

![Contact Page](screenshots/contact_page.png)

### 🔐 Login Page

![Login Page](screenshots/login_page.png)

---

## ⚙️ Getting Started

### Prerequisites

- **Node.js** v16+ (v24 recommended)
- **npm** v8+

### Installation

```bash
# 1. Clone or navigate to the project
cd react-multipage-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app opens at **http://localhost:3000** automatically.

### Available Scripts

| Script | Command | Description |
|---|---|---|
| Start dev server | `npm start` | Runs on http://localhost:3000 with hot reload |
| Run all tests | `npm test` | Interactive watch mode |
| Run tests once | `npm test -- --watchAll=false` | CI-friendly single run |
| Production build | `npm run build` | Optimised build into `/build` |

---

## 📁 Project Structure

```
react-multipage-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js
│   ├── App.test.js
│   ├── index.js
│   ├── index.css              ← Design system (CSS variables)
│   ├── setupTests.js
│   ├── pages/                 ← 5 page components
│   ├── components/            ← 15+ reusable components
│   │   ├── shared/
│   │   ├── home/
│   │   ├── contact/
│   │   └── about/
│   └── __tests__/             ← 8 test suites (+ App.test.js)
├── screenshots/               ← Page screenshots for README
├── package.json
└── README.md
```

---

## 🔍 React Developer Tools Analysis

### Component Tree (React DevTools — Components Tab)

When inspecting this app in **React DevTools**, the component hierarchy looks like:

```
<App>
  <Router>                         ← BrowserRouter (react-router-dom)
    <Navbar>                       ← Sticky navigation bar
    <Routes>
      <Route path="/">
        <Home>
          <HeroSection>            ← Hero banner with CTA
          <StatsSection>           ← 4 stat cards
          <FeaturesSection>
            <FeatureCard> × 6      ← Repeated reusable sub-component
          <TestimonialsSection>
            <TestimonialCard> × 3  ← Repeated reusable sub-component
          <PricingSection>         ← 3 pricing tiers
      <Route path="/about">
        <About>
          <AboutHero>
          <StatsSection>           ← Reused from Home
          <TeamSection>
            <TeamCard> × 4         ← Team member cards
          <SkillsSection>
            <SkillBar> × 6         ← Progress bar components
          <MilestonesSection>
      <Route path="/contact">
        <Contact>
          <TextInputField>         ← name input
          <TextInputField>         ← email input
          <SelectInputField>       ← subject dropdown
          <TextareaInputField>     ← message textarea
      <Route path="/login">
        <Login>                    ← Auth form with validation state
      <Route path="/register">
        <Register>                 ← Auth form with 4 fields
    <Footer>                       ← Copyright footer
```

### Key Observations from DevTools

1. **Props**: Each component receives typed props (e.g., `TextInputField` receives `id`, `label`, `type`, `value`, `onChange`, `error`, `required`)
2. **State**: Login and Register components hold `form`, `errors`, `loading`, `success` state — visible in DevTools
3. **Re-renders**: Only the component containing the changed state re-renders (e.g., typing in `TextareaInputField` only re-renders that component and its parent Contact page)
4. **Component reuse**: `StatsSection` appears in both Home and About — DevTools shows the same component with the same props in two different route contexts

### Network Tab Analysis

Since this is a **fully client-side SPA** with no external API calls:

- **Initial load**: `GET /` fetches `index.html`, `main.chunk.js`, `bundle.js`, `index.css`
- **Route navigation**: No new network requests — React Router handles navigation entirely client-side via the History API (`pushState`)
- **Google Fonts**: One external `GET` request to `fonts.googleapis.com` for the Inter and Outfit font families
- **No REST/GraphQL calls**: All data (testimonials, pricing, team members) is static JavaScript arrays defined in component files
- **Navigation between pages**: 0ms load time — instant transitions since all JS is already loaded

> 💡 To add real API calls, you would use `useEffect` + `fetch`/`axios` inside components. These would appear as `XHR` or `Fetch` requests in the Network tab under the **Fetch/XHR** filter.

---

## 📐 Design Tokens (CSS Variables)

The entire visual system is driven by CSS custom properties defined in `index.css`:

```css
:root {
  --primary:        #6c63ff;   /* Purple — primary brand */
  --secondary:      #fd79a8;   /* Pink — accent */
  --accent:         #00cec9;   /* Teal — highlight */
  --bg-dark:        #0d0d1a;   /* Deep navy background */
  --bg-card:        #13132b;   /* Card background */
  --text-primary:   #f0f0ff;   /* Near-white text */
  --text-secondary: #a0a0c0;   /* Muted text */
  --glow:           0 0 20px rgba(108,99,255,0.4);
  --transition:     all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

## 👥 Authors

Built as a **Full Stack Development practical assignment** demonstrating:
- React component architecture
- Client-side routing with React Router
- Comprehensive RTL test coverage
- Modern CSS design systems

---

*Made with ❤️ using React 19, React Router 6, and React Testing Library*
