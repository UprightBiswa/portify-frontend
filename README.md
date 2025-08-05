# Portfolio Admin Dashboard

A modern, responsive admin dashboard for managing portfolio content with a clean interface and dark/light theme support.

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Setup Instructions

1. **Quick Setup (Recommended):**
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

2. **Manual Setup:**
   ```bash
   # Install dependencies
   npm install
   
   # Start development server
   npm run dev
   ```

3. **Open your browser** to `http://localhost:3000`

## 🔧 Available Scripts

```bash
npm run dev      # Start development server (port 3000)
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite with SWC (ultra-fast compilation)
- **Styling**: Tailwind CSS v4
- **Components**: Radix UI + shadcn/ui
- **Icons**: Lucide React
- **Theme**: Custom dark/light mode system

## 📁 Project Structure

```
├── components/
│   ├── ui/                 # Reusable UI components (shadcn/ui)
│   ├── AdminLayout.tsx     # Main admin layout
│   ├── DashboardPage.tsx   # Dashboard overview
│   ├── ProjectsPage.tsx    # Projects management
│   ├── ThemeContext.tsx    # Theme provider
│   └── ...
├── styles/
│   └── globals.css         # Global styles & theme variables
├── App.tsx                 # Main app component
├── main.tsx               # App entry point
├── setup.sh               # Quick setup script
└── TROUBLESHOOTING.md     # Common issues & solutions
```

## 🎨 Theme System

### Features
- **Auto-Detection**: Respects system preference
- **Manual Toggle**: Switch themes with buttons/toggle
- **Persistent**: Saves preference in localStorage
- **Smooth Transitions**: Animated theme changes

### Usage in Components
```tsx
import { useTheme } from './components/ThemeContext';

function MyComponent() {
  const { theme, setTheme, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  );
}
```

## 🧩 Available Components

### UI Components (shadcn/ui)
- Button, Card, Input, Label
- Dialog, Dropdown, Popover
- Accordion, Tabs, Switch
- Table, Badge, Avatar
- And many more...

### Admin Pages
- **Dashboard**: Overview with stats and quick actions
- **Projects**: Full CRUD for portfolio projects
- **Skills**: Manage technical skills and categories
- **Education**: Education history management
- **Testimonials**: Client testimonials
- **Theme Settings**: Customize appearance
- **API Access**: Manage API keys

## 📱 Responsive Design

Fully responsive and optimized for:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1440px+)

## 🔧 Development

### Hot Reload
Changes are automatically reflected in the browser during development.

### TypeScript
Full TypeScript support with strict type checking.

### ESLint
Code quality and consistency enforcement.

### Theme Development
Use the Theme Settings page to test theme changes in real-time.

## 🎯 Features

### ✅ Implemented
- User authentication (mock)
- Complete admin layout with sidebar
- Dashboard with overview stats
- Projects CRUD management
- Skills management with categories
- Education timeline
- Testimonials management
- Theme settings with live preview
- API key management
- Portfolio preview
- Responsive design
- Dark/light theme system
- TypeScript throughout

### 🚧 Future Enhancements
- Real backend integration
- File upload for images
- Advanced theme customization
- Export/import functionality
- Analytics dashboard
- Role-based permissions

## 🔗 Backend Integration

The dashboard is designed to work with any REST API:

- **Supabase** (recommended)
- **Firebase**
- **Custom Node.js/Express API**
- **Headless CMS** (Strapi, Contentful)

Mock data is used for development.

## 🆘 Troubleshooting

### Quick Fixes

1. **Module errors**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Theme not changing**:
   - Check browser console for errors
   - Clear localStorage: `localStorage.clear()`
   - Hard refresh: `Ctrl+F5`

3. **Build errors**:
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

4. **Port in use**:
   ```bash
   npm run dev -- --port 3001
   ```

### Detailed Help
See `TROUBLESHOOTING.md` for comprehensive solutions to common issues.

## 📋 System Requirements

**Minimum:**
- Node.js 18.0.0+
- npm 8.0.0+
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+)

**Recommended:**
- Node.js 20.0.0+
- npm 10.0.0+
- 8GB+ RAM for development

## 🔐 Security Notes

- Mock authentication for development only
- No sensitive data stored in localStorage
- HTTPS recommended for production
- API keys should be environment variables

## 📄 License

This project is for educational/demo purposes. Feel free to use it as a starting point for your own portfolio admin dashboard.

---

## 🎉 Getting Started

1. **Run the setup script:**
   ```bash
   ./setup.sh
   ```

2. **Start developing:**
   ```bash
   npm run dev
   ```

3. **Access the dashboard:**
   Open `http://localhost:3000` in your browser

4. **Login with any credentials** (mock authentication)

5. **Start building your portfolio!** 🚀

---

**Happy coding! 🎨**