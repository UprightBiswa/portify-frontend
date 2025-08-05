#!/bin/bash

# Portfolio Admin Dashboard Setup Script
echo "🚀 Setting up Portfolio Admin Dashboard with latest dependencies..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. You have version $NODE_VERSION."
    echo "   Please update Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Clear any existing installations
echo "🧹 Cleaning up existing installations..."
rm -rf node_modules
rm -f package-lock.json
rm -rf .vite
rm -rf dist

# Clear npm cache
echo "🗑️ Clearing npm cache..."
npm cache clean --force

# Install dependencies
echo "📦 Installing latest dependencies..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies."
    echo ""
    echo "🔧 Troubleshooting steps:"
    echo "1. Clear npm cache: npm cache clean --force"
    echo "2. Delete node_modules: rm -rf node_modules"
    echo "3. Delete package-lock.json: rm -f package-lock.json"
    echo "4. Try again: npm install"
    echo "5. Check your internet connection"
    echo "6. Try using npm ci instead of npm install"
    exit 1
fi

echo ""
echo "🎉 Setup complete! Latest versions installed:"
echo ""
echo "📦 Key Dependencies:"
echo "   ✅ React 18.3.1"
echo "   ✅ TypeScript 5.6.3"
echo "   ✅ Vite 6.0.1 with SWC"
echo "   ✅ Tailwind CSS v4"
echo "   ✅ Latest Radix UI components"
echo "   ✅ Lucide React icons"
echo ""
echo "📋 Available commands:"
echo "   npm run dev     - Start development server (opens http://localhost:3000)"
echo "   npm run build   - Build for production"
echo "   npm run lint    - Run ESLint"
echo "   npm run preview - Preview production build"
echo ""
echo "🚀 To start developing:"
echo "   npm run dev"
echo ""
echo "🎨 Theme System Features:"
echo "   ✅ Working dark/light mode toggle"
echo "   ✅ System preference detection"
echo "   ✅ Persistent theme storage"
echo "   ✅ Smooth transitions"
echo "   ✅ Real-time debug information"
echo ""
echo "🔧 If you encounter theme issues:"
echo "   1. Go to Theme Settings page"
echo "   2. Use the debug panel to check theme state"
echo "   3. Try the 'Force Refresh' button"
echo "   4. Check browser console for errors"
echo ""
echo "🆘 Need help? Check TROUBLESHOOTING.md for detailed solutions."
echo ""