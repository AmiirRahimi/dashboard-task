# Dashboard Task

## How to Run

```bash
npm install
npm run dev
```

The project will run on `http://localhost:5173`.

Test accounts:
- Admin: `admin` / `admin123`
- Owner: `owner` / `owner123`

## Design Link

UI design inspired by:
https://dribbble.com/shots/26150398-Finance-Dashboard-design

## Technical Decisions

**Libraries:**
- React + TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- React Router (routing)

**State Management:**
- Context API for authentication management
- useState for local component state

**Mock API:**
- Created a mockApi.ts file that simulates API calls and covers all loading/success/error/empty states
- Data is loaded from a mockData.ts array

**Why these choices:**
- Context API is simple and sufficient for this project, no need for Redux
- TypeScript for type safety and preventing bugs
- TailwindCSS for fast styling without writing separate CSS files

