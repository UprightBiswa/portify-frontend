import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Copy, RefreshCw, Trash2, Eye, EyeOff, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

export default function APIKeyManagement() {
  const [apiKey] = useState('pk_live_51234567890abcdef1234567890abcdef');
  const [showKey, setShowKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const maskedKey = `pk_live_${'•'.repeat(32)}${apiKey.slice(-4)}`;

  return (
    <div className="space-y-6">
      <div>
        <h1>API Access</h1>
        <p className="text-muted-foreground">Manage your API key for public portfolio integration</p>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Keep your API key secure. Never expose it in client-side code or public repositories.
        </AlertDescription>
      </Alert>

      {/* API Key Display */}
      <Card>
        <CardHeader>
          <CardTitle>Your API Key</CardTitle>
          <CardDescription>
            Use this key to fetch your portfolio data from external websites
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <Input
                value={showKey ? apiKey : maskedKey}
                readOnly
                className="font-mono"
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowKey(!showKey)}
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
            >
              <Copy className="h-4 w-4" />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Regenerate Key
            </Button>
            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Revoke Key
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Usage Examples */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Examples</CardTitle>
          <CardDescription>
            How to use your API key in different environments
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-medium mb-2">JavaScript/React</h4>
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`// Fetch portfolio data
const response = await fetch('https://api.portfolio-service.com/v1/portfolio', {
  headers: {
    'Authorization': 'Bearer ${apiKey}',
    'Content-Type': 'application/json'
  }
});

const data = await response.json();`}
            </pre>
          </div>

          <div>
            <h4 className="font-medium mb-2">Next.js API Route</h4>
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`// pages/api/portfolio.js
export default async function handler(req, res) {
  const response = await fetch('https://api.portfolio-service.com/v1/portfolio', {
    headers: {
      'Authorization': 'Bearer ' + process.env.PORTFOLIO_API_KEY,
    }
  });
  
  const data = await response.json();
  res.json(data);
}`}
            </pre>
          </div>

          <div>
            <h4 className="font-medium mb-2">cURL</h4>
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
{`curl -H "Authorization: Bearer ${apiKey}" \\
     -H "Content-Type: application/json" \\
     https://api.portfolio-service.com/v1/portfolio`}
            </pre>
          </div>
        </CardContent>
      </Card>

      {/* API Documentation */}
      <Card>
        <CardHeader>
          <CardTitle>Available Endpoints</CardTitle>
          <CardDescription>
            API endpoints you can use with your key
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">GET</Badge>
                <code className="text-sm">/v1/portfolio</code>
              </div>
              <p className="text-sm text-muted-foreground">
                Fetch complete portfolio data including projects, skills, and testimonials
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">GET</Badge>
                <code className="text-sm">/v1/projects</code>
              </div>
              <p className="text-sm text-muted-foreground">
                Fetch only published projects
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">GET</Badge>
                <code className="text-sm">/v1/skills</code>
              </div>
              <p className="text-sm text-muted-foreground">
                Fetch skills organized by category
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">GET</Badge>
                <code className="text-sm">/v1/testimonials</code>
              </div>
              <p className="text-sm text-muted-foreground">
                Fetch client testimonials and reviews
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}