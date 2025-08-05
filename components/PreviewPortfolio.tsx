import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Monitor, Tablet, Smartphone, ExternalLink, Github, Star, Quote, GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function PreviewPortfolio() {
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const getPreviewWidth = () => {
    switch (viewMode) {
      case 'mobile': return 'max-w-sm';
      case 'tablet': return 'max-w-2xl';
      default: return 'max-w-6xl';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Portfolio Preview</h1>
          <p className="text-muted-foreground">Real-time preview of your public portfolio</p>
        </div>
        
        {/* View Mode Selector */}
        <div className="flex items-center gap-2 bg-muted p-1 rounded-lg">
          <Button
            variant={viewMode === 'desktop' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('desktop')}
          >
            <Monitor className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'tablet' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('tablet')}
          >
            <Tablet className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'mobile' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('mobile')}
          >
            <Smartphone className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Preview Container */}
      <div className="bg-muted p-4 rounded-lg flex justify-center">
        <div className={`w-full ${getPreviewWidth()} bg-background rounded-lg shadow-lg overflow-hidden`}>
          {/* Mock Portfolio Content */}
          <div className="space-y-8 p-6">
            {/* Header */}
            <header className="text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground mx-auto flex items-center justify-center text-2xl font-bold">
                JD
              </div>
              <div>
                <h1 className="text-3xl font-bold">John Doe</h1>
                <p className="text-lg text-muted-foreground">Full Stack Developer</p>
                <p className="max-w-2xl mx-auto text-sm">
                  Passionate about creating beautiful, functional web applications with modern technologies.
                </p>
              </div>
            </header>

            {/* Projects Section */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Featured Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <div className="aspect-video bg-gradient-to-br from-blue-500 to-purple-600 rounded-t-lg"></div>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-2">E-commerce Platform</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      Full-stack e-commerce solution with React and Node.js
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {['React', 'Node.js', 'MongoDB'].map(tech => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </Button>
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Live
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <div className="aspect-video bg-gradient-to-br from-green-500 to-teal-600 rounded-t-lg"></div>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-2">Mobile Banking App</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      React Native banking app with biometric authentication
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {['React Native', 'Firebase'].map(tech => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </Button>
                      <Button size="sm" variant="outline" disabled>
                        <ExternalLink className="h-3 w-3 mr-1" />
                        Private
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Skills Section */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-3">Frontend</h3>
                    <div className="space-y-2">
                      {[
                        { skill: 'React', level: 'Expert' },
                        { skill: 'TypeScript', level: 'Advanced' },
                        { skill: 'Tailwind CSS', level: 'Advanced' }
                      ].map(({ skill, level }) => (
                        <div key={skill} className="flex justify-between items-center">
                          <span className="text-sm">{skill}</span>
                          <Badge variant="secondary" className="text-xs">{level}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-3">Backend</h3>
                    <div className="space-y-2">
                      {[
                        { skill: 'Node.js', level: 'Advanced' },
                        { skill: 'MongoDB', level: 'Intermediate' },
                        { skill: 'PostgreSQL', level: 'Intermediate' }
                      ].map(({ skill, level }) => (
                        <div key={skill} className="flex justify-between items-center">
                          <span className="text-sm">{skill}</span>
                          <Badge variant="secondary" className="text-xs">{level}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-bold mb-3">Tools</h3>
                    <div className="space-y-2">
                      {[
                        { skill: 'Docker', level: 'Intermediate' },
                        { skill: 'AWS', level: 'Intermediate' },
                        { skill: 'Git', level: 'Advanced' }
                      ].map(({ skill, level }) => (
                        <div key={skill} className="flex justify-between items-center">
                          <span className="text-sm">{skill}</span>
                          <Badge variant="secondary" className="text-xs">{level}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Education Section */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-center">Education</h2>
              <div className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-blue-500">
                        <GraduationCap className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium">Bachelor of Science</h3>
                            <p className="text-sm text-muted-foreground">Computer Science</p>
                          </div>
                          <Badge variant="secondary">University</Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-4 w-4" />
                            Stanford University
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            Stanford, CA, USA
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            2018 - 2022
                          </div>
                        </div>
                        <div className="mt-2">
                          <span className="text-sm font-medium">CGPA: 3.8/4.0</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-yellow-500">
                        <GraduationCap className="h-5 w-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-medium">High School Diploma</h3>
                            <p className="text-sm text-muted-foreground">Science</p>
                          </div>
                          <Badge variant="secondary">School</Badge>
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <GraduationCap className="h-4 w-4" />
                            Central High School
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            San Francisco, CA, USA
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            2014 - 2018
                          </div>
                        </div>
                        <div className="mt-2">
                          <span className="text-sm font-medium">Percentage: 95%</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Testimonials Section */}
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-center">What Clients Say</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-muted-foreground mb-2" />
                    <p className="text-sm mb-3">
                      "Outstanding work on our e-commerce platform. Delivered on time and exceeded expectations."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                        SJ
                      </div>
                      <div>
                        <p className="text-sm font-medium">Sarah Johnson</p>
                        <p className="text-xs text-muted-foreground">Product Manager at TechCorp</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-muted-foreground mb-2" />
                    <p className="text-sm mb-3">
                      "Excellent technical skills and great communication throughout the project."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm">
                        MC
                      </div>
                      <div>
                        <p className="text-sm font-medium">Mike Chen</p>
                        <p className="text-xs text-muted-foreground">CTO at StartupXYZ</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Footer */}
            <footer className="text-center pt-8 border-t">
              <p className="text-sm text-muted-foreground">
                © 2025 John Doe. Built with Portfolio-as-a-Service.
              </p>
            </footer>
          </div>
        </div>
      </div>

      {/* Preview Actions */}
      <div className="flex justify-center gap-2">
        <Button variant="outline">
          <ExternalLink className="h-4 w-4 mr-2" />
          Open in New Tab
        </Button>
        <Button variant="outline">
          Share Preview Link
        </Button>
      </div>
    </div>
  );
}