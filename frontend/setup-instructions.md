# Sales Dashboard Setup Instructions

## 1. Create New React Project

```bash
npm create vite@latest sales-dashboard -- --template react-ts
cd sales-dashboard
```

## 2. Install Dependencies

```bash
# Core dependencies
npm install react react-dom react-router-dom

# UI Components (shadcn/ui dependencies)
npm install @radix-ui/react-slot @radix-ui/react-select @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-tooltip @radix-ui/react-separator @radix-ui/react-scroll-area @radix-ui/react-popover @radix-ui/react-label @radix-ui/react-checkbox @radix-ui/react-avatar @radix-ui/react-badge @radix-ui/react-button

# Styling
npm install tailwindcss @tailwindcss/typography autoprefixer postcss
npm install class-variance-authority clsx tailwind-merge tailwindcss-animate

# Charts and utilities
npm install recharts lucide-react date-fns

# Development dependencies
npm install -D @types/react @types/react-dom @vitejs/plugin-react typescript vite
```

## 3. Initialize Tailwind CSS

```bash
npx tailwindcss init -p
```

## 4. File Structure

Create the following folder structure:
```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   └── dashboard/       # Dashboard-specific components
├── data/               # Mock data and utilities
├── types/              # TypeScript type definitions
├── pages/              # Page components
├── hooks/              # Custom React hooks
└── lib/                # Utility functions
```

## 5. Copy Configuration Files

You'll need to copy these configuration files from the Lovable project:
- `tailwind.config.ts`
- `src/index.css`
- `vite.config.ts`
- `tsconfig.json`

## 6. Copy Components

Copy all the component files from the Lovable project:
- All files from `src/components/dashboard/`
- UI components from `src/components/ui/`
- Type definitions from `src/types/`
- Mock data from `src/data/`

## 7. Start Development Server

```bash
npm run dev
```

## 8. Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder, ready for deployment to any static hosting service.