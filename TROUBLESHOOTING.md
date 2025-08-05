# Troubleshooting Guide

This guide helps you resolve common issues when setting up and running the Portfolio Admin Dashboard.

## 🚨 Common Setup Issues

### 1. Module Resolution Errors

**Error Examples:**
```
Cannot find module '@radix-ui/react-alert-dialog' or its corresponding type declarations
Cannot find module 'class-variance-authority' or its corresponding type declarations
```

**Solutions:**

1. **Clear and reinstall dependencies:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. **Check Node.js version:**
   ```bash
   node -v  # Should be 18.0.0 or higher
   npm -v   # Should be 8.0.0 or higher
   ```

3. **Update npm to latest:**
   ```bash
   npm install -g npm@latest
   ```

4. **Force clean npm cache:**
   ```bash
   npm cache clean --force
   ```

### 2. TypeScript Errors

**Error Examples:**
```
Module '"@radix-ui/react-*"' has no exported member 'ComponentName'
Type errors in UI components
```

**Solutions:**

1. **Restart TypeScript server:**
   - In VS Code: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

2. **Check TypeScript version:**
   ```bash
   npx tsc --version  # Should be 5.0.0 or higher
   ```

3. **Regenerate type declarations:**
   ```bash
   rm -rf node_modules/@types
   npm install
   ```

### 3. Vite/Build Issues

**Error Examples:**
```
Failed to resolve import
Build failed with errors
```

**Solutions:**

1. **Clear Vite cache:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

2. **Check Vite config:**
   - Ensure `vite.config.ts` uses `@vitejs/plugin-react-swc`
   - Verify Tailwind CSS plugin is correctly configured

3. **Update dependencies:**
   ```bash
   npm update
   ```

## 🎨 Theme System Issues

### Theme Not Switching

**Symptoms:**
- Dark/light toggle doesn't work
- Colors don't change
- Theme persists incorrectly

**Solutions:**

1. **Check browser console:**
   - Open Developer Tools (F12)
   - Look for JavaScript errors
   - Check if theme classes are being applied

2. **Clear browser storage:**
   ```javascript
   // In browser console:
   localStorage.clear()
   sessionStorage.clear()
   location.reload()
   ```

3. **Force theme refresh:**
   - Go to Theme Settings page
   - Use the "Force Refresh" button
   - Check debug information panel

4. **Verify CSS variables:**
   - Open Developer Tools
   - Check if CSS custom properties are defined
   - Verify `:root` and `.dark` selectors

### CSS Not Loading

**Symptoms:**
- No styling applied
- Components look unstyled
- Tailwind classes not working

**Solutions:**

1. **Check globals.css import:**
   - Verify `styles/globals.css` is imported in `main.tsx`
   - Check for syntax errors in CSS file

2. **Restart development server:**
   ```bash
   npm run dev
   ```

3. **Clear browser cache:**
   - Hard refresh: `Ctrl+F5` (Windows/Linux) or `Cmd+Shift+R` (Mac)

## 🔧 Development Issues

### Hot Reload Not Working

**Solutions:**

1. **Restart development server:**
   ```bash
   # Stop server (Ctrl+C) then restart
   npm run dev
   ```

2. **Check file watch limits (Linux):**
   ```bash
   echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf
   sudo sysctl -p
   ```

3. **Disable browser cache:**
   - Open Developer Tools
   - Go to Network tab
   - Check "Disable cache"

### Port Already in Use

**Error:**
```
Port 3000 is already in use
```

**Solutions:**

1. **Kill process using port 3000:**
   ```bash
   # Find process ID
   lsof -ti:3000
   
   # Kill process
   kill -9 $(lsof -ti:3000)
   ```

2. **Use different port:**
   ```bash
   npm run dev -- --port 3001
   ```

## 📱 Browser Compatibility

### Theme Issues in Safari

**Solutions:**
- Clear Safari cache
- Disable Safari extensions
- Check for CSS custom property support

### Performance Issues

**Solutions:**
1. **Disable React DevTools in production**
2. **Use production build for testing:**
   ```bash
   npm run build
   npm run preview
   ```

## 🆘 Getting Additional Help

### 1. Check Browser Console
Always check the browser console (F12) for detailed error messages.

### 2. Verify Environment
```bash
# Check versions
node -v
npm -v
npx tsc --version

# Check installed packages
npm list
```

### 3. Clean Installation
If all else fails, try a completely clean installation:

```bash
# Remove everything
rm -rf node_modules
rm -f package-lock.json
rm -rf .vite
rm -rf dist

# Fresh install
npm install
npm run dev
```

### 4. System Requirements

**Minimum Requirements:**
- Node.js 18.0.0+
- npm 8.0.0+
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+)

**Recommended:**
- Node.js 20.0.0+
- npm 10.0.0+
- 8GB+ RAM for development
- SSD storage for better performance

### 5. Common File Issues

**Missing Files:**
If any UI component files are missing, ensure all files in `/components/ui/` directory exist.

**Permission Issues (Linux/Mac):**
```bash
sudo chown -R $USER:$USER .
chmod -R 755 .
```

---

## 📞 Still Need Help?

If you're still experiencing issues:

1. **Document the exact error message**
2. **Note your operating system and versions**
3. **List the steps that led to the error**
4. **Check if the issue occurs in a fresh browser session**
5. **Try the steps in different browsers**

**System Information to Include:**
- Operating System
- Node.js version (`node -v`)
- npm version (`npm -v`)
- Browser and version
- Exact error message
- Steps to reproduce

This information will help diagnose and resolve issues more quickly.