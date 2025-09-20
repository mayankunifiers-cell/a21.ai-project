# Sales Dashboard Stack

A full-stack project with a **React (Vite + TypeScript + Tailwind + shadcn/ui)** frontend and a **Node.js (Express)** backend.  
This repository is structured as a monorepo with both apps under one parent folder.

---

## 🚀 Setup Instructions

### 1. Clone Repository
```bash
git clone https://github.com/<your-username>/sales-dashboard-stack.git
cd sales-dashboard-stack
```

### 2. Install Dependencies
Install root tools (like `concurrently`), then frontend and backend packages.

```bash
# root (for concurrently)
npm install

# frontend
cd frontend
npm install
cd ..

# backend
cd backend
npm install
cd ..
```

### 3. Environment Variables
Create `.env` files for backend and frontend:

**backend/.env**
```env
PORT=5000
```

**frontend/.env.local**
```env
VITE_API_BASE=http://localhost:5000
```

### 4. Run in Development
From the project root:
```bash
npm run dev
```

This starts:
- Backend → [http://localhost:5000](http://localhost:5000)  
- Frontend → [http://localhost:8080](http://localhost:8080)

### 5. API Endpoints
The backend exposes REST endpoints under `/api`:

- `GET /api/health` → Health check  
- `GET /api/sales` → Raw sales data (with filters)  
- `GET /api/kpi` → KPI summary  
- `GET /api/sales/region` → Region-wise sales  
- `GET /api/sales/category` → Category-wise sales  
- `GET /api/sales/monthly` → Monthly sales trends  

### 6. Build for Production
```bash
# frontend
cd frontend
npm run build

# backend (if you add build scripts later)
cd backend
npm run start
```

---

## 🤖 How AI Tools Were Used During Development

This project was built efficiently with the help of AI tools:

1. **Lovable.ai**  
   - Used to scaffold the **frontend** with Vite, Tailwind CSS, and shadcn/ui.  
   - Generated reusable UI components, a clean folder structure, and a modern dashboard layout.  
   - Greatly accelerated the design system setup and reduced boilerplate work.

2. **ChatGPT (OpenAI)**  
   - Assisted in the **overall project setup**, including:  
     - Creating the monorepo with `frontend/` and `backend/`.  
     - Adding Express backend with sample data and REST APIs.  
     - Configuring Tailwind, PostCSS, and fixing Vite proxy/CORS issues.  
     - Debugging Node.js version errors, Tailwind/PostCSS mismatches, and npm installation problems.  
   - Helped write backend logic for KPIs, region/category sales, and monthly sales APIs.  
   - Provided **step-by-step Git setup instructions** and a structured `README.md`.  
   - Acted as a real-time assistant for architecture, refactoring, and debugging.

By combining **Lovable.ai** for rapid UI prototyping and **ChatGPT** for configuration, API design, and troubleshooting, the project was developed much faster and more smoothly than with manual setup alone.

---

## 📂 Project Structure

```
sales-dashboard-stack/
├── backend/       # Node.js + Express API
│   ├── src/
│   │   ├── data/       # Sample sales data
│   │   ├── routes/     # Express routes
│   │   └── utils/      # KPI & chart calculations
│   └── package.json
│
├── frontend/      # React + Vite + Tailwind + shadcn/ui
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── lib/        # API helpers
│   │   └── types/
│   └── package.json
│
├── package.json   # Root with concurrently to run both apps
├── .gitignore
└── README.md
```

---

## 📝 License

MIT License – feel free to use and adapt.
