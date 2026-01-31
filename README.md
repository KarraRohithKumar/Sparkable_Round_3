# SolidRoad Starter Kit

A modern, production-ready React starter kit built with **Vite**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui** components. This project showcases a beautiful landing page with customer experience (CX) agent training and optimization platform features.

## 🚀 Features

### Landing Page Components
- **Hero Section** - Animated hero with SVG mountain/forest illustration, email capture form, and trusted companies showcase
- **Features Section** - Highlighting key platform capabilities
- **Statistics Section** - Displaying important metrics and achievements
- **Call-to-Action (CTA)** - Converting visitors into users
- **Navigation** - Responsive navbar with smooth scrolling
- **Footer** - Complete with links and information

### Design & UI
- ✨ **49 shadcn/ui components** fully integrated
- 🎨 **Custom color system** with forest and gold themes
- 🌗 **Dark mode support** via `next-themes`
- 📱 **Fully responsive** design
- 🎭 **Framer Motion** animations throughout
- 🎯 **Custom animations**: float, shimmer, glow effects
- 🔤 **Custom fonts**: DM Sans and Inter

### Developer Experience
- ⚡ **Vite** for lightning-fast builds and HMR
- 📘 **TypeScript** for type safety
- 🧪 **Vitest** for unit testing
- 🎨 **Tailwind CSS** with custom configuration
- 📦 **Path aliases** configured (`@/`)
- 🔍 **ESLint** for code quality
- 🛠️ **SWC** for faster React compilation

## 📋 Tech Stack

### Core
- **React** 18.3.1
- **TypeScript** 5.8.3
- **Vite** 5.4.19

### UI & Styling
- **Tailwind CSS** 3.4.17
- **shadcn/ui** components
- **Radix UI** primitives
- **Framer Motion** 12.29.2
- **Lucide React** icons
- **next-themes** for theme management

### Forms & Validation
- **React Hook Form** 7.61.1
- **Zod** 3.25.76
- **@hookform/resolvers** 3.10.0

### Data Fetching
- **TanStack React Query** 5.83.0

### Routing
- **React Router DOM** 6.30.1

### Additional Libraries
- **date-fns** - Date utilities
- **recharts** - Chart components
- **sonner** - Toast notifications
- **embla-carousel-react** - Carousel component
- **vaul** - Drawer component

## 🛠️ Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn or pnpm

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd solidroad-starter-kit-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   The application will be available at `http://localhost:8080`

## 📜 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build for development (with source maps)
npm run build:dev

# Preview production build
npm run preview

# Run ESLint
npm run lint

# Run tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## 📁 Project Structure

```
solidroad-starter-kit-main/
├── public/                    # Static assets
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── components/           # React components
│   │   ├── ui/              # shadcn/ui components (49 components)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (45+ more)
│   │   ├── CTA.tsx          # Call-to-action section
│   │   ├── Features.tsx     # Features showcase
│   │   ├── Footer.tsx       # Page footer
│   │   ├── Hero.tsx         # Hero section with animations
│   │   ├── Navbar.tsx       # Navigation bar
│   │   ├── NavLink.tsx      # Navigation link component
│   │   └── Stats.tsx        # Statistics section
│   ├── hooks/               # Custom React hooks
│   │   └── use-toast.ts
│   ├── lib/                 # Utility libraries
│   │   └── utils.ts
│   ├── pages/               # Page components
│   │   ├── Index.tsx        # Landing page
│   │   └── NotFound.tsx     # 404 page
│   ├── test/                # Test files
│   ├── App.tsx              # Main app component
│   ├── App.css              # App-specific styles
│   ├── index.css            # Global styles & Tailwind imports
│   ├── main.tsx             # Application entry point
│   └── vite-env.d.ts        # Vite type definitions
├── .gitignore
├── components.json          # shadcn/ui configuration
├── eslint.config.js         # ESLint configuration
├── index.html               # HTML entry point
├── package.json             # Dependencies and scripts
├── postcss.config.js        # PostCSS configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript base configuration
├── tsconfig.app.json        # TypeScript app configuration
├── tsconfig.node.json       # TypeScript node configuration
├── vite.config.ts           # Vite configuration
├── vitest.config.ts         # Vitest configuration
└── README.md                # This file
```

## 🎨 Customization

### Colors
The project uses a custom color system defined in `tailwind.config.ts`:
- **Forest theme**: Custom green palette (50-950)
- **Gold accents**: For highlighting important elements
- **shadcn/ui color variables**: Fully customizable via CSS variables

### Fonts
- **Primary**: DM Sans
- **Fallback**: Inter, system-ui

Configure in `tailwind.config.ts` under `theme.extend.fontFamily`

### Components
All UI components are in `src/components/ui/` and can be customized. They use:
- **class-variance-authority** for variant management
- **tailwind-merge** for className conflicts
- **Radix UI** for accessibility

## 🧪 Testing

The project uses **Vitest** for testing with:
- `@testing-library/react` for component testing
- `@testing-library/jest-dom` for DOM matchers
- `jsdom` for DOM simulation

Test files are located in `src/test/`

## 📦 Building for Production

```bash
# Standard production build
npm run build

# Output will be in the `dist/` directory
```

The build is optimized with:
- Tree-shaking
- Code splitting
- Minification
- Asset optimization

## 🚢 Deployment

The project can be deployed to any static hosting service:
- **Vercel** (recommended)
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**
- **Any CDN/static host**

Simply run `npm run build` and deploy the `dist/` folder.

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite bundler configuration |
| `tailwind.config.ts` | Tailwind CSS theming and plugins |
| `components.json` | shadcn/ui CLI configuration |
| `tsconfig.json` | TypeScript project references |
| `tsconfig.app.json` | App TypeScript compiler options |
| `tsconfig.node.json` | Node/build TypeScript options |
| `eslint.config.js` | ESLint linting rules |
| `vitest.config.ts` | Vitest testing configuration |

## 🎯 Environment Variables

The project uses Vite's environment variable system. Create a `.env` file:

```env
# Example environment variables
VITE_API_URL=https://api.example.com
VITE_APP_NAME=My App
```

Access in code via `import.meta.env.VITE_*`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

- **shadcn/ui** - For the beautiful component system
- **Radix UI** - For accessible component primitives
- **Tailwind CSS** - For the utility-first CSS framework
- **Vite** - For the blazing-fast build tool

