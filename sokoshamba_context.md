# Sokoshamba Project Context

## 1. Business Overview

**Business Name:** Sokoshamba  
**Domain:** `sokoshamba.com` (or `.co.ke`)  
**Problem:** Smallholder farmers in Kenya struggle to reach buyers directly and efficiently.  
**Solution:** Web platform connecting farmers and buyers.  
**Business Model:**  

- Farmers list produce (maize, beans, vegetables, etc.)  
- Buyers browse listings and place orders  
- Payments via M-Pesa  
- Commission on sales or subscription for premium features  
**Target Users:**  
- Farmers (list produce, manage farm data)  
- Buyers (browse and purchase produce)

---

## 2. Tech Stack

| Component | Tech |
|-----------|-----|
| Frontend | Next.js 15, TypeScript, Tailwind CSS |
| Backend | Next.js API routes, Prisma ORM |
| Database | SQLite (dev), can switch to PostgreSQL/Cloud DB |
| AI Integration | GPT-5 via OpenAI API for dev assistance |
| Package Manager | npm |
| Linter | ESLint |
| DevTools | VS Code with CodeGPT |

---

## 3. Project Structure

├── README.md ├── prisma │ ├── seed.ts │ ├── schema.prisma │ └── migrations │ ├── migration_lock.toml │ └── 20250904184007_init │ └── migration.sql ├── .vscode │ └── settings.json ├── package-lock.json ├── .gitignore ├── package.json ├── app │ ├── layout.tsx │ ├── listings │ │ ├── page.tsx │ │ └── [id] │ │ └── page.tsx │ ├── globals.css │ ├── page.tsx │ └── api │ └── listings │ └── route.ts ├── project-structure.txt ├── tsconfig.json ├── next.config.ts └── lib └── prisma.ts

---

## 4. Database Schema (Prisma Models)

### User

- Fields: `id`, `name`, `email` (unique), `phone` (unique), `role` (FARMER/BUYER), `createdAt`  
- Relations: `farms`, `listings`, `orders`

### Farm

- Fields: `id`, `name`, `location`, `size`, `ownerId`  
- Relations: `owner` (User), `listings`

### Listing

- Fields: `id`, `title`, `description`, `price`, `quantity`, `createdAt`, `farmerId`, `farmId?`  
- Relations: `farmer` (User), `farm?`, `orders`

### Order

- Fields: `id`, `quantity`, `total`, `status` (default "PENDING"), `createdAt`, `buyerId`, `listingId`  
- Relations: `buyer` (User), `listing`, `payment?`

### Payment

- Fields: `id`, `amount`, `method`, `status` (default "INITIATED"), `createdAt`, `orderId` (unique)  
- Relations: `order` (Order)

### Enum

- `Role`: FARMER, BUYER

---

## 5. Seed Data (For Testing)

**Users:**  

- Alice Farmer  
- Bob Buyer  

**Products / Listings:**  

- Maize (90kg, 2500 Ksh, 50 stock)  
- Beans (50kg, 4000 Ksh, 20 stock)  

**Orders:**  

- Bob orders Maize + Beans (status: PENDING)  

**Payments:**  

- Linked to orders, amount calculated, method: M-Pesa, status: INITIATED  

---

## 6. Key Frontend Pages

| Page | Purpose |
|------|---------|
| `/listings` | List available produce |
| `/orders` | View user orders |
| `/_error` | Default error page |
| `/_not-found` | Default 404 page |

---

## 7. API Routes

| Route | Method | Purpose |
|-------|--------|--------|
| `/api/listings` | GET | Fetch all listings |
| `/api/listings` | POST | Create a listing (farmer) |
| `/api/orders` | POST | Create a new order |
| `/api/payments` | POST | Record a payment |

**Note:** Some routes use Prisma relations to join User/Farm/Listing data.

---

## 8. Dev Notes for GPT-5 / CodeGPT

1. **Use TypeScript and Prisma ORM.**  
2. **Frontend:** Next.js App Router recommended.  
3. **Backend:** Use Next.js API routes; follow current Prisma schema.  
4. **Database:** SQLite for dev; schema already seeded.  
5. **Session Context:** Seed data includes Alice/Bob, Maize/Beans, and one order with payment.  
6. **Styling:** Tailwind CSS, global styles in `app/globals.css`.  
7. **Common tasks for GPT:**
   - Generate new API routes (CRUD for listings, orders, payments)  
   - Generate frontend components (cards, tables, forms)  
   - Debug TypeScript/Prisma errors  
   - Refactor code according to Next.js 15 standards  
   - Generate seed scripts or update Prisma schema

---

## 9. Current Status

- Next.js dev server running at `http://localhost:3000`  
- Database is seeded and synced with schema  
- Prisma client installed and functional  
- Frontend skeleton ready (`/app` folder)  
- GPT-5 accessible via CodeGPT in VS Code with full project context

---

**Usage Tip:** Keep this Markdown file loaded as context in CodeGPT. Update it as the project evolves.
