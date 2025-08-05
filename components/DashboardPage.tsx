import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { FolderOpen, Star, GraduationCap, MessageSquare, Eye, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { label: 'Total Projects', value: '12', icon: FolderOpen, color: 'bg-blue-500' },
    { label: 'Skills Listed', value: '18', icon: Star, color: 'bg-green-500' },
    { label: 'Education Records', value: '5', icon: GraduationCap, color: 'bg-indigo-500' },
    { label: 'Testimonials', value: '8', icon: MessageSquare, color: 'bg-purple-500' },
  ];

  const recentProjects = [
    { name: 'E-commerce Platform', status: 'Published', tech: ['React', 'Node.js', 'MongoDB'] },
    { name: 'Mobile Banking App', status: 'Draft', tech: ['React Native', 'Firebase'] },
    { name: 'Portfolio Website', status: 'Published', tech: ['Next.js', 'Tailwind'] },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1>Dashboard</h1>
        <p className="text-muted-foreground">Overview of your portfolio performance and data</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-semibold">{stat.value}</p>
                  </div>
                  <div className={`p-2 rounded-lg ${stat.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Projects</CardTitle>
            <CardDescription>Your latest portfolio projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentProjects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-accent rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">{project.name}</p>
                  <div className="flex gap-1">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Badge variant={project.status === 'Published' ? 'default' : 'outline'}>
                  {project.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-accent rounded-lg text-center cursor-pointer hover:bg-accent/80 transition-colors">
                <FolderOpen className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Add Project</p>
              </div>
              <div className="p-4 bg-accent rounded-lg text-center cursor-pointer hover:bg-accent/80 transition-colors">
                <Star className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Add Skill</p>
              </div>
              <div className="p-4 bg-accent rounded-lg text-center cursor-pointer hover:bg-accent/80 transition-colors">
                <GraduationCap className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Add Education</p>
              </div>
              <div className="p-4 bg-accent rounded-lg text-center cursor-pointer hover:bg-accent/80 transition-colors">
                <MessageSquare className="h-6 w-6 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Add Testimonial</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}