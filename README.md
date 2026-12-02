# Sketchify

**A personalized e-commerce platform for stationery and art supplies.**

![Status](https://img.shields.io/badge/status-proposal-68465F?style=flat-square)
![Java](https://img.shields.io/badge/Java-Servlets%20%26%20JSP-C77D83?style=flat-square&logo=openjdk&logoColor=white)
![Oracle](https://img.shields.io/badge/Database-Oracle-F5E3E0?style=flat-square&logo=oracle&logoColor=68465F)
![Architecture](https://img.shields.io/badge/architecture-3--tier%20MVC-C77D83?style=flat-square)
![Course](https://img.shields.io/badge/CSE%204123-Software%20Engineering%20Lab-F5E3E0?style=flat-square&labelColor=68465F)

Sketchify is a web application for students, artists, hobbyists, professionals, and stationery enthusiasts who struggle to find the right art supplies. Instead of a bare product name, image, and price, it pairs shopping with practical guidance: usage guides, customer reviews, Q&As, starter kits, and recommendations shaped by each user's interests, skill level, and budget.

> **Project stage:** this repository currently contains the project proposal. The application is being built in iterative increments, starting with accounts and the product catalog.

---

## The problem

Most stationery and art-supply stores stop at a short product description. Customers have to jump across multiple sites to learn how a product is used, what materials it needs, or whether it suits their experience level and budget. Reviews, order updates, and structured guidance are often missing, so purchase decisions are made with less confidence. Store admins, meanwhile, juggle products, orders, and customer questions across separate tools or manual records.

Sketchify addresses this with one organized platform that combines shopping, product education, personalization, and store administration.

## What the platform does

### Customer-facing

- **Accounts and profiles** — registration, login, session management, password change and forgot-password recovery with an email-based backup code, profile editing, account deletion requests, optional delivery address, and a creative profile capturing interests (sketching, watercolor, journaling), skill level, and budget range.
- **Product discovery** — homepage with featured products and categories, keyword search (with optional voice input), filters for category, price, availability and attributes, sorting by price, relevance, rating or recency, pagination, recently viewed products, and product comparison for 2–3 items.
- **Product details and guidance** — image galleries, availability and stock status, "How to Use" instructions, creative activity guides, ratings, written reviews, and helpful votes.
- **Personalization** — recommendations from the creative profile, curated lists by activity or skill level, starter kits, bundles, and complementary products.
- **Wishlist and cart** — asynchronous add-to-cart, item selection and bulk removal, live discount, delivery and subtotal recalculation, and guest carts that merge on login.
- **Checkout and orders** — saved or new delivery addresses, order summary and history, printable invoices, optional email notifications, coupons, card and mobile financial service payments, a Processing → On the way → Delivered timeline, and cancellation while processing.
- **Journal and feedback** — an editorial space for art ideas, DIYs and product-use articles, plus a feedback and suggestion form.

### Staff and administration

Role-based access separates **Staff / Moderators** (reviewing customer feedback, moderating reviews and Q&As, and maintaining product usage guides and journal content) from **Store Administrators** (full store, order, promotion, and reporting control):

- **Dashboard** — counts for users, products, orders and staff, recent orders, low-stock alerts, sales summaries by date and category, best sellers and payment-method breakdown.
- **Catalog and inventory** — product and category CRUD, image and detail management, stock quantity and availability, bundle and starter-kit management.
- **Orders and customers** — searchable, sortable, paginated orders, invoices, status updates, customer lookup, and CSV exports.
- **Community and content** — review moderation, Q&A and usage-guide management, journal articles, and a feedback inbox.
- **Promotions and accountability** — coupons, an activity log of administrative changes, and sales and inventory reports.

### Explicitly out of scope for now

Production payment-gateway deployment with live merchant credentials, ML/AI recommendation models, courier and live GPS integration, native mobile apps, multi-vendor marketplace support, and advanced fraud detection or large-scale load balancing.

## Tech stack

| Layer             | Technology                                                                           |
| ----------------- | ------------------------------------------------------------------------------------ |
| Presentation      | HTML5, CSS3, JavaScript, JSP                                                         |
| Application       | Java Servlets and service classes (validation, cart, orders, auth, recommendations)  |
| Data              | Oracle Database via JDBC and a data-access layer                                     |
| Security          | BCrypt password hashing, server-side validation, role checks, secure sessions        |
| Version control   | Git and GitHub                                                                       |
| Modeling          | ERD and UML tooling                                                                  |
| Testing           | Manual test cases                                                                    |
| Deployment        | Local environment                                                                    |

## Architecture

The system follows a 3-tier client–server architecture with MVC-style separation, so presentation, business logic, and data access stay independent and the application can grow without redesign.

```mermaid
flowchart LR
    B["Customer / Admin browser"] -->|HTTP / HTTPS| P["Presentation tier<br/>HTML · CSS · JavaScript · JSP"]
    P --> A["Application tier<br/>Servlets · Services<br/>Auth · Catalog · Cart · Orders · Recommendations"]
    A -->|JDBC| D[("Data tier<br/>Oracle Database")]
```

### Planned repository layout

```text
Sketchify-Extended/
├── docs/                  # Proposal, use cases, DFDs, ERD, wireframes
├── src/main/java/         # Servlets, services, and DAO classes
├── src/main/webapp/       # JSP views, CSS, JavaScript, assets
├── database/              # Oracle DDL and seed scripts
└── README.md
```

## Design system

### Color palette

The interface uses a warm, editorial five-color palette: cream surfaces, blush cards, rosewood accents, plum for headings and dark sections, and warm charcoal for body text.

| Swatch                                                                    | Hex       | Role                            |
| ------------------------------------------------------------------------- | --------- | ------------------------------- |
| ![#FFF9F4](https://img.shields.io/badge/-FFF9F4-fff9f4?style=flat-square) | `#FFF9F4` | Page background                 |
| ![#F5E3E0](https://img.shields.io/badge/-F5E3E0-f5e3e0?style=flat-square) | `#F5E3E0` | Cards, surfaces, hover states   |
| ![#C77D83](https://img.shields.io/badge/-C77D83-c77d83?style=flat-square) | `#C77D83` | Primary accent, calls to action |
| ![#68465F](https://img.shields.io/badge/-68465F-68465f?style=flat-square) | `#68465F` | Headings, navigation, footers   |
| ![#2E222B](https://img.shields.io/badge/-2E222B-2e222b?style=flat-square) | `#2E222B` | Body text, forms, tables        |

### Typography

- **Display & editorial serif:** **Crimson Text** (Regular, Italic, SemiBold, Bold) — brand wordmark, hero taglines, section headings, journal articles, and usage-guide titles.
- **UI & body sans-serif:** **Guyot Sans** (Light, Regular, Italic, SemiBold) — navigation, product descriptions, buttons, forms, reviews, and general UI text.
- **Numerals & data sans-serif:** **Karol Sans** (Regular, Book, SemiBold) — prices, stock counts, cart totals, order IDs, invoices, and admin dashboard metrics.

## Non-functional targets

- **Performance:** catalog, search, and product pages under 3–4 seconds; filtering without a full page reload.
- **Usability and accessibility:** clear labels, readable contrast, labeled forms, and a consistent shopping flow.
- **Security and privacy:** BCrypt-hashed passwords, validated input, protected sessions, server-side role checks, and no storage of card numbers or CVC values.
- **Reliability:** consistent checkout and order updates backed by ACID transactions.
- **Maintainability and scalability:** layered separation, documented modules and schema, and a data model that accepts new products, categories, orders, and accounts without redesign.

## Roadmap

Development follows an iterative and incremental process:

- [x] Proposal — purpose, problem statement, objectives, scope, feasibility, and plan
- [ ] Requirements and analysis — functional and non-functional requirements, use cases, DFDs
- [ ] System design — architecture, ERD, database schema, wireframes, security pattern
- [ ] Core development — accounts, catalog, product details, cart, checkout, orders, admin panel
- [ ] Additional features — reviews, Q&A, usage guides, wishlist, personalization
- [ ] Testing and launch — test cases, setup documentation, user guide, final presentation

## Getting started

The working prototype targets the following stack:

- **JDK:** Java 27 (`JDK 27`)
- **Servlet container:** Apache Tomcat 10.1 (`jakarta.servlet.*` API)
- **Database:** Oracle Database (e.g., Oracle XE / 21c) with the Oracle JDBC (`ojdbc`) driver on the classpath

Build tooling, schema scripts, and step-by-step local run instructions will be added alongside the first development increment.
