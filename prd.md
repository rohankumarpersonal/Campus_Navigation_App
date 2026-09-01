# Product Requirements Document (PRD)

## Campus Navigation System — CampusNav v2.0

\---

## 1\. Executive Summary

**CampusNav** is a web-based campus navigation application that enables students, teachers, and visitors to locate buildings, get walking directions, access emergency contacts, and provide feedback — all through a modern, responsive interface. The system integrates **Google Maps**, **Firebase Authentication**, and **Cloud Firestore** to deliver real-time navigation, role-based access control, and a comprehensive admin panel for campus staff.

|Attribute|Detail|
|-|-|
|**Product Name**|Campus Navigation System (CampusNav)|
|**Version**|2.0|
|**Platform**|Web (responsive — desktop, tablet, mobile)|
|**Tech Stack**|Vanilla HTML/CSS/JS, Firebase (Auth + Firestore + Storage), Google Maps API|
|**Target Users**|University students, faculty, administrative staff, campus visitors|
|**Deployment Model**|Static web app (no build step) — hostable via Firebase Hosting, GitHub Pages, or any static server|

\---

## 2\. Problem Statement

Navigating a large university campus is challenging for:

* **New students** arriving for their first day with no knowledge of building locations
* **Visitors \& parents** attending campus events who struggle to find specific buildings
* **Faculty \& staff** who need to quickly locate offices, labs, or facilities across campus
* **Everyone** in emergency situations who needs immediate access to security, medical, or fire contacts

Existing solutions (printed maps, word of mouth) are static, outdated, and don't provide real-time navigation or distance estimates.

\---

## 3\. Goals \& Objectives

|#|Goal|Success Metric|
|-|-|-|
|1|Instant building discovery|Search-to-result in < 200ms (client-side filtering)|
|2|Walking navigation with ETA|Distance and time displayed for every route|
|3|Emergency contact accessibility|One-tap calling from emergency page|
|4|Admin content management|Full CRUD for buildings, users, feedback, emergency|
|5|Multi-role access control|Role-based UI gating (student, teacher, visitor, admin)|
|6|Offline resilience|Firestore persistence enabled for offline access|
|7|Modern, accessible UI|Dark/light theme support, responsive across devices|

\---

## 4\. Target Users \& Personas

### 4.1 User Roles

|Role|Description|Access Level|
|-|-|-|
|**Student**|Enrolled university student|Dashboard, search, map, building details, feedback, emergency contacts|
|**Teacher**|Faculty/teaching staff|Same as student + potential future elevated permissions|
|**Visitor**|Parent, guest lecturer, prospective student|Same as student (assigned on Google sign-in by default)|
|**Admin**|Campus IT staff, navigation system administrator|Full access + Admin Panel (CRUD buildings, manage users, read feedback, edit emergency contacts, system settings)|

### 4.2 User Stories

|ID|As a…|I want to…|So that…|
|-|-|-|-|
|US-1|Student|Search for a building by name, department, or keyword|I can quickly find where my class is|
|US-2|Visitor|See an interactive campus map with all building markers|I can orient myself on campus|
|US-3|Student|Get walking directions with distance and ETA|I know how long it takes to reach a building|
|US-4|Anyone|Access emergency contacts with one-tap calling|I can get help immediately in an emergency|
|US-5|Student|View detailed building info (floors, hours, facilities)|I know what's available before going there|
|US-6|Student|Submit feedback with star ratings and categories|I can help improve the navigation system|
|US-7|Admin|Add, edit, or delete buildings from the admin panel|The campus map stays up-to-date|
|US-8|Admin|View all users and change their roles|I can grant admin access to staff members|
|US-9|Admin|Read and manage user feedback (mark as read)|I can respond to user suggestions|
|US-10|Admin|Update emergency contact numbers and descriptions|Emergency info stays current|
|US-11|Anyone|Switch between dark and light mode|I can use the app comfortably in any lighting|
|US-12|Student|Register with email/password or Google OAuth|I can securely access my personalized dashboard|

\---

## 5\. Feature Specification

### 5.1 Authentication \& Authorization

**Source files:** [firebase-config.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/firebase-config.js), [auth.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/auth.js), [login.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/login.html)

|Feature|Details|
|-|-|
|Email/Password Sign-In|Firebase `signInWithEmailAndPassword`; humanized error messages for 10+ error codes|
|Email/Password Registration|Firebase `createUserWithEmailAndPassword`; requires name, email, password (min 6 chars), ToS acceptance|
|Google OAuth|Firebase `signInWithPopup` with Google provider; auto-creates user doc if new|
|Password Reset|Firebase `sendPasswordResetEmail` with email validation|
|Role Selection|Tab selector at registration: Student 🎓, Teacher 👨‍🏫, Visitor 👤|
|Auth State Persistence|`onAuthStateChanged` listener on every page; upserts user doc in Firestore on each login|
|Auth Guards|`requireAuth()` redirects unauthenticated users to login; `requireAdmin()` checks Firestore role|
|Post-Login Redirect|`sessionStorage` preserves intended destination across login flow|
|Sign Out|Clears Firebase auth session + `localStorage` cached data|

> \[!IMPORTANT]
> Firebase config currently uses placeholder values (`YOUR\_API\_KEY`, etc.). A real Firebase project must be configured before deployment.

\---

### 5.2 Landing Page

**Source file:** [index.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/index.html)

|Section|Description|
|-|-|
|Announcement Bar|Dismissible banner promoting the system launch with link to registration|
|Hero Section|Gradient background with floating particles, animated counters (10 buildings, 2000 students, 50 routes, 24hrs support), floating glassmorphism map card|
|Features Grid|6 feature cards rendered dynamically: Interactive Map, Instant Search, Turn-by-Turn Directions, Building Info, Emergency Contacts, Dark/Light Mode|
|Buildings Section|Horizontally scrollable building cards with category filters (All, Academic, Facilities, Residential, Recreation, Admin)|
|How It Works|3-step walkthrough: Login → Search → Navigate|
|About Section|2-column layout with stats grid (10+ buildings, 50+ routes, 3 user roles, 24/7 emergency)|
|Contact Form|Name, email, subject, message fields with simulated send|
|Footer|4-column layout: Brand, Navigation, Campus links, Support links|
|Scroll-to-Top|Floating button appears after 400px scroll with smooth scroll behavior|

\---

### 5.3 Interactive Campus Map

**Source files:** [map.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/map.html), [map-config.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/map-config.js)

|Feature|Details|
|-|-|
|Google Maps Integration|Full-screen map with custom styling (suppressed POI labels, campus-appropriate colors)|
|Demo/Fallback Mode|If API key is placeholder, shows interactive building cards as a map substitute|
|Custom Building Markers|SVG pin markers color-coded by category (academic=blue, facility=green, residential=purple, recreation=gold, admin=pink)|
|Marker Info Windows|Click marker → popup with icon, name, department, hours, "View Details" link|
|Search Overlay|Floating search card at top center with debounced (200ms) real-time filtering|
|Building Info Panel|Bottom-left panel: icon, name, department, floors, hours, contact, Navigate/Details buttons|
|Route Panel|Bottom-right panel: destination name, distance, walk time, cancel button|
|Walking Directions|Google Directions API with `WALKING` travel mode; blue polyline overlay on map|
|My Location|Geolocation API → custom blue circle marker, map centers on user position|
|Map Controls|Zoom in/out, center map, satellite/roadmap toggle|
|Building Legend|Top-left panel showing category color key (hidden on mobile)|
|Deep Linking|`?to=building-id` URL param auto-selects building and shows info panel on load|
|Distance Calculation|Haversine formula when geolocation unavailable; fallback uses campus center as origin|

**Map Configuration:**

|Parameter|Value|
|-|-|
|Campus Center|17.3850°N, 78.4867°E|
|Default Zoom|17|
|Walk Speed|1.4 m/s (\~5 km/h)|
|Map Styles|POI labels hidden, transit hidden, custom water/road/landscape colors|

\---

### 5.4 Building Search

**Source file:** [search.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/search.html)

|Feature|Details|
|-|-|
|Hero Search Bar|Large, prominent search input with gradient background and glow shadow|
|Quick Search Chips|Pre-set shortcuts: CSE Block, Library, Canteen, Hostel, Auditorium, Parking|
|Sticky Search|Secondary search bar appears when hero scrolls out of view|
|Live Search|Debounced (250ms) `input` event filtering across name, fullName, department, keywords|
|Category Filters|Toggle buttons: All, Academic, Facility, Residential, Recreation, Admin|
|Sort Options|Name A–Z, Category|
|Result Cards|Color-coded header, icon, category badge, department, floor count, hours, facility tags|
|Search Highlighting|Matched query text wrapped in yellow `<mark>` tags|
|Not Found State|Animated search icon, suggestion to show all buildings or view map|
|URL Params|`?q=query` pre-fills search on load; history state updated on search|
|Result Count|Dynamic counter: "X buildings found for 'query'"|

**Searchable fields per building:** `name`, `fullName`, `department`, `category`, `keywords\[]`

\---

### 5.5 Building Detail Page

**Source file:** [building.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/building.html)

|Section|Details|
|-|-|
|Hero Banner|Full-width gradient using building color, large background icon, breadcrumb navigation|
|Navigation CTA|Prominent banner with "Start Navigation" (links to map) and "Call Building" buttons|
|About Section|Prose description from building data|
|Facilities \& Amenities|Tag list of all amenities (e.g., "AI Research Lab", "Wi-Fi", "Gymnasium")|
|Floor Information|Visual pill badges for each floor (Ground Floor, 1st Floor, etc.)|
|Contact \& Hours|Phone (clickable `tel:` link), opening hours (multi-line), GPS coordinates|
|Map Thumbnail|Clickable gradient card linking to `map.html?to=buildingId`|
|Related Buildings|Up to 3 buildings in the same category with navigation links|
|Not Found State|Displayed when `?id=` param doesn't match any building; links to search and map|
|Dynamic SEO|Page `<title>` and `<meta description>` updated to building name and description|

\---

### 5.6 User Dashboard

**Source file:** [dashboard.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/dashboard.html)

|Feature|Details|
|-|-|
|Welcome Message|Personalized: "Welcome back, {firstName}! 👋"|
|Stats Cards|4-card grid: Buildings (10), Routes (50+), Users (dynamic from Firestore), Emergency (5)|
|Quick Search Widget|Dashboard-embedded search with real-time suggestions linking to building pages|
|Quick Actions|4-card grid: Search Location, Campus Map, Emergency, Feedback|
|Mini Map Preview|Decorative map card with "Launch Map" CTA|
|Buildings List|2-column grid of all 10 buildings with icons and categories|
|Weather Widget|Static/simulated weather display (28°C, Partly Cloudy, humidity, wind)|
|Recent Activity|Simulated activity feed (searched Library, navigated to CSE Block, etc.)|
|Emergency Quick Access|Top 3 emergency contacts with direct "Call" buttons|
|Sidebar Navigation|Fixed sidebar with: Dashboard, Search, Map, building shortcuts, Emergency, Feedback, Admin (admin-only)|
|User Dropdown|Name, email, role badge, navigation links, sign-out|
|Notifications Bell|UI element present (badge indicator); notification system not yet implemented|
|Admin Link|Conditionally shown in sidebar when user role is `admin`|

\---

### 5.7 Emergency Contacts

**Source file:** [emergency.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/emergency.html), [db.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/db.js)

|Feature|Details|
|-|-|
|Critical Banner|Warning banner: "Call 112 (National Emergency) first" with direct call button|
|Emergency Cards|5 contacts loaded from Firestore (fallback to hardcoded defaults):|

**Default Emergency Contacts:**

|Contact|Icon|Phone|Description|
|-|-|-|-|
|Security Office|🛡️|+91 40 2345 9100|Campus security control room, 24/7|
|Medical Center|🏥|+91 40 2345 9101|On-campus clinic, first aid, ambulance|
|Fire Emergency|🔥|101|Fire emergencies; extinguishers on every floor|
|Administration|📋|+91 40 2345 9102|Urgent academic/non-emergency matters|
|Hostel Warden|🏠|+91 40 2345 9103|Residential emergencies, lockouts, welfare|

|Feature cont.|Details|
|-|-|
|One-Tap Calling|`tel:` links for each contact + SMS option|
|Safety Tips|6-card grid: Keep ID ready, Save numbers, Know exits, Don't ignore alarms, Travel in groups, Report suspicious activity|
|Color-coded Cards|Top border color matches contact type; animated pulse ring on SOS icon|

\---

### 5.8 Feedback System

**Source file:** [feedback.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/feedback.html), [db.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/db.js)

|Feature|Details|
|-|-|
|Pre-fill|Name and email auto-populated from logged-in Firebase user|
|Star Rating|5-star interactive widget with labels: Poor → Excellent 🎉; hover/click animations|
|Category Chips|6 categories: Navigation 🧭, Buildings 🏛️, Map 🗺️, Emergency 🚨, UI/Design 🎨, General 💬|
|Message Field|Textarea with 500-char limit and live character counter|
|Validation|Name required, message required (min 10 chars), rating required|
|Firestore Storage|Saves: name, email, rating, category, message, userId, createdAt, isRead=false|
|Success State|Animated check circle, thank-you message, "Submit More" and "Go to Dashboard" actions|
|Info Panel|Left-side explainer: why feedback matters, with stats (4.8 avg rating, 120+ responses)|

\---

### 5.9 Admin Panel

**Source file:** [admin.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/admin.html), [db.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/db.js)

|Feature|Details|
|-|-|
|Auth Guard|`requireAdmin()` — only users with `role === 'admin'` in Firestore can access|
|Layout|Fixed top navbar + 240px sidebar + main content area; responsive with mobile sidebar overlay|

#### 5.9.1 Admin Dashboard (Overview)

|Stat Card|Source|
|-|-|
|Buildings Count|`buildings` Firestore collection (fallback to local data)|
|Users Count|`users` Firestore collection|
|Feedback Count|`feedback` Firestore collection|
|Unread Feedback|`feedback` docs where `isRead === false`|

Quick actions linking to Buildings, Users, Feedback, Emergency panels.

#### 5.9.2 Buildings Management

|Operation|Details|
|-|-|
|List|Table with icon, name/fullName, category badge, floors, contact, edit/delete actions|
|Search|Client-side filter by name or category (debounced 200ms)|
|Add|Modal form: name\*, icon\*, fullName, department, category, floors, color, lat\*, lng\*, contact, hours, description|
|Edit|Same modal pre-filled with existing building data|
|Delete|Confirmation dialog with warning message|
|Firestore|CRUD via `buildings` collection with `createdAt`/`updatedAt` timestamps|

#### 5.9.3 User Management

|Feature|Details|
|-|-|
|User List|Table: avatar initial, name, email, role badge, last login|
|Role Change|Inline `<select>` dropdown: Student, Teacher, Visitor, Admin|
|Firestore|Updates `role` field in `users/{uid}` document|

#### 5.9.4 Feedback Management

|Feature|Details|
|-|-|
|Feed View|Card list with name, email, star rating, category badge, date, "New" badge for unread|
|Mark as Read|Button per card; removes "New" badge and button on click|

#### 5.9.5 Emergency Contact Editor

|Feature|Details|
|-|-|
|Card Grid|One card per contact: icon, title, phone input, description textarea|
|Save Per Contact|Individual save button; updates Firestore `emergencyContacts/{id}`|

#### 5.9.6 Settings

|Setting|Default|
|-|-|
|Campus Name|Campus Navigation System|
|Campus Center Latitude|17.3850|
|Campus Center Longitude|78.4867|
|Default Map Zoom|17|

> \[!NOTE]
> Settings currently save to UI only (toast notification). Firestore persistence for settings is not yet implemented.

\---

## 6\. Data Architecture

### 6.1 Firestore Collections

```mermaid
erDiagram
    users {
        string uid PK
        string email
        string displayName
        string photoURL
        string role
        timestamp createdAt
        timestamp lastLogin
        boolean isActive
    }

    buildings {
        string id PK
        string name
        string fullName
        string icon
        string category
        string department
        number lat
        number lng
        number floors
        string color
        string contact
        string hours
        string description
        timestamp createdAt
        timestamp updatedAt
    }

    feedback {
        string id PK
        string name
        string email
        number rating
        string category
        string message
        string userId
        boolean isRead
        timestamp createdAt
    }

    emergencyContacts {
        string id PK
        string icon
        string title
        string phone
        string description
        string color
        string bg
        number order
        timestamp updatedAt
    }

    routes {
        string id PK
        object data
        timestamp createdAt
    }
```

### 6.2 Local Building Data (Fallback)

10 buildings pre-configured in [map-config.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/map-config.js):

|ID|Name|Category|Floors|Key Facilities|
|-|-|-|-|-|
|aryabhatta-building|Aryabhatta Building|academic|5|AI Lab, Software Studio, Server Room|
|madushudan-building|Madushudan Building|academic|5|CAD/CAM, Machine Shop, Thermal Lab|
|kautilya-building|Kautilya Building|academic|5|Structural Lab, Hydraulics, Survey Lab|
|maritime-building|Maritime Building|academic|5|SOMS, Marine Equipment's, Digital Classroom|
|library|Central Library|facility|5|1,00,000+ Books, Digital Resources|
|hostel|Hostel Complex|residential|7|AC Rooms, Wi-Fi, Gym, Security|
|canteen|Central Canteen|facility|1|Multicuisine, 500+ Seating|
|auditorium|Main Auditorium|facility|2|2000 Seats, 4K Projection, Dolby Sound|
|admin-office|Admin Office|admin|3|Principal Office, Exam Cell, Admissions|
|playground|Sports Ground|recreation|1|Cricket, Football, Basketball, 400m Track|
|parking|Parking Zone|facility|1|2-Wheeler, 4-Wheeler, CCTV Surveillance|
|cafeteria|Cafeteria|facility|0|Food Stall, Restaurant, WOW Momo, Couples Area|
|gym|Gym|facility|1|Standard Equipments, Dedicated Cardio Section, Cable Section<br />|

\---

## 7\. Technical Architecture

### 7.1 System Architecture



```mermaid
graph TB
    subgraph "Client (Browser)"
        A\[index.html] --> U\[utils.js]
        B\[login.html] --> U
        C\[dashboard.html] --> U
        D\[map.html] --> U
        E\[search.html] --> U
        F\[building.html] --> U
        G\[emergency.html] --> U
        H\[feedback.html] --> U
        I\[admin.html] --> U

        U --> FC\[firebase-config.js]
        U --> AU\[auth.js]
        U --> DB\[db.js]
        U --> MC\[map-config.js]
        U --> SS\[styles.css]
    end

    subgraph "Firebase Backend"
        FC --> FA\[Firebase Auth]
        FC --> FS\[Cloud Firestore]
        FC --> FST\[Cloud Storage]
    end

    subgraph "External APIs"
        D --> GM\[Google Maps JS API]
        GM --> GD\[Directions Service]
        GM --> GP\[Places Library]
    end
```

### 7.2 Module Responsibilities

|Module|Responsibility|
|-|-|
|[firebase-config.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/firebase-config.js)|Firebase initialization, service references, collection names|
|[auth.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/auth.js)|Sign-in, register, Google auth, sign-out, password reset, role lookup|
|[db.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/db.js)|Firestore CRUD: buildings, feedback, emergency contacts, users, stats, routes|
|[map-config.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/map-config.js)|Building data, search, distance calc, Google Maps initialization, markers, directions|
|[utils.js](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/js/utils.js)|Theme, toasts, auth guards, navbar, scroll animations, sidebar, formatters, debounce|
|[styles.css](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/css/styles.css)|Global design system: CSS variables, components, layout, animations, responsive breakpoints|

### 7.3 Global Namespace

All modules export to `window.CampusNav`:

```javascript
window.CampusNav = {
    auth,               // Firebase Auth instance
    db,                 // Firestore instance
    storage,            // Cloud Storage instance
    googleProvider,     // Google Auth provider
    COLLECTIONS,        // Collection name constants
    Auth,               // Auth module (sign-in, register, etc.)
    DB,                 // Database module (CRUD operations)
    MapConfig,          // Map \& building data module
    Utils,              // Utility functions module
};
```

### 7.4 Dependencies

|Dependency|Version|Source|Purpose|
|-|-|-|-|
|Firebase App (compat)|10.8.0|CDN (gstatic.com)|Firebase core initialization|
|Firebase Auth (compat)|10.8.0|CDN|Authentication|
|Firebase Firestore|10.8.0|CDN|Database|
|Firebase Storage|10.8.0|CDN|Cloud storage (available, not heavily used)|
|Google Maps JS API|Latest|maps.googleapis.com|Interactive maps, directions|
|Google Fonts|—|fonts.googleapis.com|Inter + Poppins typefaces|

\---

## 8\. Design System

### 8.1 Typography

|Usage|Font Family|Weights|
|-|-|-|
|Headings|Poppins (sans-serif)|600, 700, 800|
|Body Text|Inter (sans-serif)|300, 400, 500, 600, 700, 800|

### 8.2 Color Palette (Light Theme)

|Token|Value|Usage|
|-|-|-|
|`--primary`|`#1d4ed8`|Primary actions, links, headings|
|`--secondary`|`#06b6d4`|Accent, secondary actions|
|`--success`|`#10b981`|Success states, positive indicators|
|`--danger`|`#ef4444`|Errors, destructive actions|
|`--warning`|`#f59e0b`|Caution indicators|
|`--gradient-hero`|`linear-gradient(135deg, #0f172a, #1e3a8a, #1d4ed8, #0891b2)`|Hero backgrounds|
|`--bg-page`|`#f8fafc`|Page background|
|`--bg-card`|`#ffffff`|Card surfaces|
|`--text-primary`|`#0f172a`|Primary text|

### 8.3 Component Library

Built entirely in vanilla CSS (`styles.css` — 39KB), the design system includes:

* **Buttons:** `.btn`, `.btn-primary`, `.btn-outline`, `.btn-glass`, `.btn-danger`, `.btn-full`, size variants (sm, lg, xl)
* **Cards:** `.card`, `.card-body`, `.card-header`, `.stat-card`, `.building-card`, `.feature-card`, `.quick-action`
* **Forms:** `.form-group`, `.form-label`, `.form-control`, `.input-group`, `.input-icon`, `.search-bar`
* **Navigation:** `.navbar`, `.sidebar`, `.mobile-menu`, `.hamburger`, `.breadcrumb`
* **Feedback:** `.toast`, `.badge`, `.spinner`, `.divider`, `.tab-bar`, `.tab-btn`
* **Modals:** `.modal-overlay`, `.modal`, `.modal-header`, `.modal-body`, `.modal-footer`
* **Tables:** `.table`, `.table-container`
* **Layout:** `.container`, `.grid-2`, `.grid-3`, `.section`, `.section-header`

### 8.4 Animations

|Animation|Usage|Implementation|
|-|-|-|
|`fadeIn`|Page/panel transitions|Opacity 0→1, 0.4s ease|
|`fadeInUp`|Scroll-triggered element reveals|translateY(30px)→0 + opacity|
|`slideDown`|Dropdown menus|translateY(-10px)→0|
|`scaleIn`|Modals, dropdowns|scale(0.9)→1|
|`float`|Decorative icons|translateY oscillation, 6s cycle|
|`spin`|Loading spinners|360° rotation, 0.7s linear|
|`pulse-ring`|Emergency SOS icon|Scale + opacity pulse, 2s|
|`shimmer`|Loading skeletons|Background gradient slide|
|`particleFloat`|Landing page particles|translateY + scale + opacity|
|Scroll animations|`data-animate` attribute + IntersectionObserver|Triggered at 12% visibility|

### 8.5 Responsive Breakpoints

|Breakpoint|CSS Media Query|Adjustments|
|-|-|-|
|Mobile|`max-width: 600px`|Single-column grids, reduced padding|
|Tablet|`max-width: 768px`|2-column grids, hidden decorative elements|
|Small Desktop|`max-width: 900px`|Single-column building grid, auth panel full-width|
|Desktop|`max-width: 1024px`|Sidebar collapses to hamburger, 2-col stat grids|
|Large Desktop|`min-width: 1024px`|Full sidebar visible, 4-col stat grids|

\---

## 9\. Page Inventory

|#|Page|Route|Auth Required|Description|
|-|-|-|-|-|
|1|[index.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/index.html)|`/`|No|Public landing page|
|2|[login.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/login.html)|`/login`|No (redirects if authed)|Sign-in, register, forgot password|
|3|[dashboard.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/dashboard.html)|`/dashboard`|Yes|User home dashboard|
|4|[map.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/map.html)|`/map`|No|Full-screen interactive map|
|5|[search.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/search.html)|`/search`|No|Building search with filters|
|6|[building.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/building.html)|`/building?id=`|No|Building detail view|
|7|[emergency.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/emergency.html)|`/emergency`|No|Emergency contacts \& safety tips|
|8|[feedback.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/feedback.html)|`/feedback`|No (pre-fills if authed)|Feedback submission form|
|9|[admin.html](file:///c:/Users/LOQ/OneDrive/Documents/campus%20navigation/admin.html)|`/admin`|Yes (admin only)|Admin panel|

\---

## 10\. Non-Functional Requirements

### 10.1 Performance

|Metric|Target|
|-|-|
|First Contentful Paint|< 1.5s (static HTML, no build step)|
|Search Responsiveness|< 200ms client-side filtering|
|Offline Support|Firestore offline persistence enabled (`synchronizeTabs`)|
|Bundle Size|Zero — no bundler, no node\_modules; CDN-loaded dependencies|
|Map Load|Demo mode instant; Google Maps loads async via script inject|

### 10.2 Security

|Concern|Implementation|
|-|-|
|Authentication|Firebase Auth (Google's infrastructure, HTTPS-only)|
|Authorization|Client-side role checks via Firestore user doc|
|XSS|Template literals used for rendering (no sanitization — see risks)|
|CORS|Managed by Firebase/Google CDN|
|API Key Exposure|Firebase config exposed in client (standard for Firebase web apps; security rules must protect data)|

> \[!WARNING]
> \*\*Security considerations:\*\*
> - Firestore Security Rules must be configured to restrict writes (buildings, users, emergency) to admin-only
> - Currently no server-side role enforcement — admin checks are client-side only
> - User-generated content (feedback messages, building descriptions) is rendered via `innerHTML` without sanitization

### 10.3 Accessibility

|Feature|Status|
|-|-|
|Semantic HTML|`<nav>`, `<main>`, `<section>`, `<footer>`, `<form>` used|
|Keyboard Navigation|Standard browser behavior; custom focus states in CSS|
|ARIA Labels|`aria-label` on hamburger menu; star rating has `role=button`|
|Color Contrast|High contrast text; dark mode with appropriate values|
|System Theme Detection|`prefers-color-scheme` media query respected on first load|

### 10.4 SEO

|Element|Implementation|
|-|-|
|Title Tags|Unique per page (e.g., "Search Locations — Campus Navigation System")|
|Meta Descriptions|Descriptive content per page|
|Favicon|SVG emoji favicon (🧭 compass)|
|Heading Hierarchy|Single `<h1>` per page, proper `<h2>`/`<h3>` nesting|
|Open Graph|Not implemented|
|Sitemap|Not implemented|

\---

## 11\. Deployment \& Configuration

### 11.1 Pre-Deployment Checklist

|Step|Action|
|-|-|
|1|Create Firebase project at [console.firebase.google.com](https://console.firebase.google.com)|
|2|Enable **Email/Password** and **Google** sign-in providers in Firebase Auth|
|3|Create **Firestore Database** (start in test mode for dev, configure rules for prod)|
|4|Copy Firebase config values into `js/firebase-config.js` (replace `YOUR\_\*` placeholders)|
|5|Get **Google Maps API Key** from [Google Cloud Console](https://console.cloud.google.com)|
|6|Replace `YOUR\_GOOGLE\_MAPS\_API\_KEY` in `map.html` with actual key|
|7|Enable **Maps JavaScript API** and **Directions API** in Google Cloud Console|
|8|Update `CAMPUS\_CENTER` coordinates in `map-config.js` to your actual campus location|
|9|Update building data in `map-config.js` with real campus buildings|
|10|Configure Firestore Security Rules for production|
|11|Deploy to Firebase Hosting, GitHub Pages, or any static host|

### 11.2 Environment Configuration

|Config|File|Line(s)|Description|
|-|-|-|-|
|Firebase API Key|`js/firebase-config.js`|21–28|All Firebase service credentials|
|Google Maps API Key|`map.html`|375|Maps JavaScript API key|
|Campus Center Coordinates|`js/map-config.js`|14|`{ lat: 17.3850, lng: 78.4867 }`|
|Default Map Zoom|`js/map-config.js`|15|`17`|
|Building Data|`js/map-config.js`|29–200|Array of 10 building objects|
|Emergency Contacts|`js/db.js`|144–152|Default fallback contact data|

\---

## 12\. File Structure

```
campus-navigation/
├── index.html              # Landing page (695 lines)
├── login.html              # Authentication page (533 lines)
├── dashboard.html          # User dashboard (594 lines)
├── map.html                # Interactive campus map (618 lines)
├── search.html             # Building search (516 lines)
├── building.html           # Building detail (419 lines)
├── emergency.html          # Emergency contacts (315 lines)
├── feedback.html           # Feedback form (492 lines)
├── admin.html              # Admin panel (743 lines)
├── README.md               # Project readme
├── css/
│   └── styles.css          # Global design system (39KB)
├── js/
│   ├── firebase-config.js  # Firebase initialization (78 lines)
│   ├── auth.js             # Authentication module (173 lines)
│   ├── db.js               # Firestore CRUD module (247 lines)
│   ├── map-config.js       # Map \& building data (371 lines)
│   └── utils.js            # Utilities \& helpers (337 lines)
└── assets/
    └── campus\_hero.png     # Hero image asset (\~1MB)
```

**Total Source Lines:** \~5,935 (HTML + JS + CSS)

\---

## 13\. Known Limitations \& Future Enhancements

### 13.1 Current Limitations

|#|Limitation|
|-|-|
|1|Firebase and Google Maps API keys are placeholders — must be configured|
|2|Admin authorization is client-side only — no Firestore Security Rules enforced|
|3|Weather widget displays static data (not connected to a weather API)|
|4|Recent activity feed is simulated/hardcoded|
|5|Notification system has UI elements but no backend implementation|
|6|Contact form on landing page simulates sending (no email service integration)|
|7|Settings page saves only locally (no Firestore persistence)|
|8|No server-side rendering or build optimization (vanilla HTML/JS)|
|9|Building data is duplicated between `map-config.js` (local) and Firestore|
|10|No user activity/analytics tracking|

### 13.2 Recommended Future Enhancements

|Priority|Enhancement|
|-|-|
|P0|Configure Firestore Security Rules for production|
|P0|Replace placeholder API keys with real credentials|
|P1|Add input sanitization for user-generated content (XSS prevention)|
|P1|Implement real-time weather API integration|
|P1|Add user activity tracking and real activity feed|
|P1|Implement push notifications for announcements|
|P2|Add indoor navigation / floor maps|
|P2|Implement route favorites / bookmarks|
|P2|Add accessibility audit (WCAG 2.1 AA compliance)|
|P2|Implement server-side admin authorization via Firebase Custom Claims|
|P3|Progressive Web App (PWA) with service worker and installability|
|P3|Multi-language / localization support|
|P3|AR-based navigation overlay using device camera|
|P3|Integration with class schedule / timetable for auto-navigation|

\---

## 14\. Appendix

### A. Building Category Taxonomy

```mermaid
graph LR
    A\[Campus Buildings] --> B\[Academic]
    A --> C\[Facility]
    A --> D\[Residential]
    A --> E\[Recreation]
    A --> F\[Admin]

    B --> B1\[CSE Block]
    B --> B2\[Mechanical Block]
    B --> B3\[Civil Block]

    C --> C1\[Central Library]
    C --> C2\[Central Canteen]
    C --> C3\[Main Auditorium]
    C --> C4\[Parking Zone]

    D --> D1\[Hostel Complex]

    E --> E1\[Sports Ground]

    F --> F1\[Admin Office]
```

### B. Authentication Flow

```mermaid
sequenceDiagram
    actor User
    participant Login as login.html
    participant Auth as auth.js
    participant Firebase as Firebase Auth
    participant Firestore as Cloud Firestore
    participant Dashboard as dashboard.html

    User->>Login: Enter credentials
    Login->>Auth: signInWithEmail(email, pass)
    Auth->>Firebase: signInWithEmailAndPassword()
    Firebase-->>Auth: UserCredential
    Auth->>Firestore: Upsert user doc (lastLogin)
    Auth-->>Login: { success: true }
    Login->>Dashboard: Redirect (or saved redirect URL)
    Dashboard->>Auth: requireAuth()
    Auth->>Firebase: onAuthStateChanged
    Firebase-->>Auth: User object
    Auth-->>Dashboard: Authenticated user
```

### C. Navigation Flow

```mermaid
sequenceDiagram
    actor User
    participant Map as map.html
    participant MapConfig as map-config.js
    participant GeoAPI as Browser Geolocation
    participant Google as Google Directions API

    User->>Map: Click building marker
    Map->>Map: showInfoPanel(building)
    User->>Map: Click "Navigate"
    Map->>GeoAPI: getCurrentPosition()
    GeoAPI-->>Map: User coordinates
    Map->>Google: DirectionsService.route(origin, dest, WALKING)
    Google-->>Map: Route result (distance, duration, polyline)
    Map->>Map: Display route on map + info panel
```

\---

*Document generated on 31 August 2026 from source code analysis of the Campus Navigation System repository.*

