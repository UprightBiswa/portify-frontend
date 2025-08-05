import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Sun, Moon, Palette, RefreshCw, Eye } from 'lucide-react';
import { useTheme } from './ThemeContext';

export default function ThemeSettingsPage() {
  const { theme, setTheme, toggleTheme } = useTheme();
  const [debugInfo, setDebugInfo] = useState<any>({});

  // Update debug info when theme changes
  useEffect(() => {
    const updateDebugInfo = () => {
      const root = document.documentElement;
      const computedStyle = getComputedStyle(root);
      
      setDebugInfo({
        htmlClasses: root.classList.toString(),
        dataTheme: root.getAttribute('data-theme'),
        currentTheme: theme,
        timestamp: new Date().toLocaleTimeString(),
        rootBackground: computedStyle.backgroundColor,
        rootColor: computedStyle.color,
      });
    };

    updateDebugInfo();
    const interval = setInterval(updateDebugInfo, 1000);
    return () => clearInterval(interval);
  }, [theme]);

  const forceThemeRefresh = () => {
    // Force re-apply theme
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    
    setTimeout(() => {
      root.classList.add(theme);
      root.setAttribute('data-theme', theme);
      console.log('Theme force refreshed:', theme);
    }, 100);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1>Theme Settings</h1>
        <p className="text-muted-foreground">
          Customize the appearance and test the theme system
        </p>
      </div>

      {/* Quick Theme Toggle */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {theme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            Theme Mode
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Switch Toggle */}
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label>Dark Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Toggle between light and dark theme
                </p>
              </div>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={toggleTheme}
                aria-label="Toggle dark mode"
              />
            </div>
            
            {/* Button Controls */}
            <div className="flex gap-2">
              <Button
                variant={theme === 'light' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('light')}
                className="flex items-center gap-2"
              >
                <Sun className="h-4 w-4" />
                Light
              </Button>
              <Button
                variant={theme === 'dark' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setTheme('dark')}
                className="flex items-center gap-2"
              >
                <Moon className="h-4 w-4" />
                Dark
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={forceThemeRefresh}
                className="flex items-center gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Live Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-card">
              <h4 className="font-medium mb-3">Current Theme: {theme}</h4>
              <div className="space-y-3">
                <div className="h-10 bg-background border rounded flex items-center px-4">
                  <div className="h-3 w-3 rounded-full bg-primary mr-3"></div>
                  <span className="text-foreground">Background with primary indicator</span>
                </div>
                
                <div className="h-8 bg-secondary rounded flex items-center px-4">
                  <span className="text-secondary-foreground text-sm">Secondary background</span>
                </div>
                
                <div className="h-8 bg-muted rounded flex items-center px-4">
                  <span className="text-muted-foreground text-sm">Muted background</span>
                </div>
                
                <div className="h-8 bg-accent rounded flex items-center px-4">
                  <span className="text-accent-foreground text-sm">Accent background</span>
                </div>
                
                <div className="flex gap-2">
                  <div className="h-8 w-8 bg-primary rounded" title="Primary"></div>
                  <div className="h-8 w-8 bg-secondary rounded" title="Secondary"></div>
                  <div className="h-8 w-8 bg-accent rounded" title="Accent"></div>
                  <div className="h-8 w-8 bg-muted rounded" title="Muted"></div>
                  <div className="h-8 w-8 bg-destructive rounded" title="Destructive"></div>
                  <div className="h-8 w-8 border-2 border-border rounded" title="Border"></div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Color Palette */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Color Palette
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              { name: 'Background', class: 'bg-background text-foreground border' },
              { name: 'Foreground', class: 'bg-foreground text-background' },
              { name: 'Primary', class: 'bg-primary text-primary-foreground' },
              { name: 'Secondary', class: 'bg-secondary text-secondary-foreground' },
              { name: 'Accent', class: 'bg-accent text-accent-foreground' },
              { name: 'Muted', class: 'bg-muted text-muted-foreground' },
              { name: 'Card', class: 'bg-card text-card-foreground border' },
              { name: 'Destructive', class: 'bg-destructive text-destructive-foreground' },
            ].map((color) => (
              <div key={color.name} className="space-y-2">
                <div className={`h-16 rounded-lg flex items-center justify-center text-sm font-medium ${color.class}`}>
                  {color.name}
                </div>
                <p className="text-xs text-center text-muted-foreground">{color.name}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Debug Information */}
      <Card>
        <CardHeader>
          <CardTitle>Debug Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm font-mono">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <strong>Theme State:</strong>
                <div className="mt-1 bg-muted p-3 rounded">
                  Current: {debugInfo.currentTheme}<br/>
                  Time: {debugInfo.timestamp}<br/>
                  Data Attr: {debugInfo.dataTheme}
                </div>
              </div>
              <div>
                <strong>HTML Classes:</strong>
                <div className="mt-1 bg-muted p-3 rounded text-xs">
                  {debugInfo.htmlClasses || 'None'}
                </div>
              </div>
            </div>
            
            <div>
              <strong>Computed Styles:</strong>
              <div className="mt-1 bg-muted p-3 rounded text-xs space-y-1">
                <div>Background: {debugInfo.rootBackground}</div>
                <div>Color: {debugInfo.rootColor}</div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={forceThemeRefresh}>
                <RefreshCw className="h-4 w-4 mr-1" />
                Force Refresh
              </Button>
              <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
                Reload Page
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Status */}
      <Card>
        <CardHeader>
          <CardTitle>Theme Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span>Active Theme:</span>
              <Badge variant={theme === 'dark' ? 'default' : 'secondary'}>
                {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>System Preference:</span>
              <Badge variant="outline">
                {window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'Dark' : 'Light'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Stored Theme:</span>
              <Badge variant="outline">
                {localStorage.getItem('theme') || 'None'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}