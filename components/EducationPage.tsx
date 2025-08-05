import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Edit, Trash2, GraduationCap, MapPin, Calendar } from 'lucide-react';

interface Education {
  id: string;
  type: 'School' | 'College' | 'University' | 'Professional Course' | 'Certification';
  institutionName: string;
  location: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear: number;
  cgpa?: string;
  percentage?: string;
  grade?: string;
  description?: string;
  status: 'Completed' | 'In Progress' | 'Dropped';
}

const mockEducation: Education[] = [
  {
    id: '1',
    type: 'University',
    institutionName: 'Stanford University',
    location: 'Stanford, CA, USA',
    degree: 'Bachelor of Science',
    fieldOfStudy: 'Computer Science',
    startYear: 2018,
    endYear: 2022,
    cgpa: '3.8/4.0',
    status: 'Completed',
    description: 'Specialized in AI and Machine Learning with focus on web technologies.'
  },
  {
    id: '2',
    type: 'School',
    institutionName: 'Central High School',
    location: 'San Francisco, CA, USA',
    degree: 'High School Diploma',
    fieldOfStudy: 'Science',
    startYear: 2014,
    endYear: 2018,
    percentage: '95%',
    status: 'Completed'
  },
  {
    id: '3',
    type: 'Professional Course',
    institutionName: 'Google',
    location: 'Online',
    degree: 'Google Cloud Professional',
    fieldOfStudy: 'Cloud Architecture',
    startYear: 2023,
    endYear: 2023,
    status: 'Completed',
    description: 'Comprehensive training in Google Cloud Platform services and architecture.'
  }
];

export default function EducationPage() {
  const [education, setEducation] = useState<Education[]>(mockEducation);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  const [formData, setFormData] = useState({
    type: 'University' as Education['type'],
    institutionName: '',
    location: '',
    degree: '',
    fieldOfStudy: '',
    startYear: new Date().getFullYear(),
    endYear: new Date().getFullYear(),
    cgpa: '',
    percentage: '',
    grade: '',
    description: '',
    status: 'Completed' as Education['status']
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEducation) {
      // Update existing education
      setEducation(education.map(edu => 
        edu.id === editingEducation.id 
          ? { ...editingEducation, ...formData }
          : edu
      ));
    } else {
      // Add new education
      const newEducation: Education = {
        id: Date.now().toString(),
        ...formData
      };
      setEducation([...education, newEducation]);
    }
    
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      type: 'University',
      institutionName: '',
      location: '',
      degree: '',
      fieldOfStudy: '',
      startYear: new Date().getFullYear(),
      endYear: new Date().getFullYear(),
      cgpa: '',
      percentage: '',
      grade: '',
      description: '',
      status: 'Completed'
    });
    setEditingEducation(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (edu: Education) => {
    setEditingEducation(edu);
    setFormData({
      type: edu.type,
      institutionName: edu.institutionName,
      location: edu.location,
      degree: edu.degree,
      fieldOfStudy: edu.fieldOfStudy,
      startYear: edu.startYear,
      endYear: edu.endYear,
      cgpa: edu.cgpa || '',
      percentage: edu.percentage || '',
      grade: edu.grade || '',
      description: edu.description || '',
      status: edu.status
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (educationId: string) => {
    setEducation(education.filter(edu => edu.id !== educationId));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'University': return 'bg-blue-500';
      case 'College': return 'bg-green-500';
      case 'School': return 'bg-yellow-500';
      case 'Professional Course': return 'bg-purple-500';
      case 'Certification': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const formatYears = (start: number, end: number, status: string) => {
    if (status === 'In Progress') {
      return `${start} - Present`;
    }
    return `${start} - ${end}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Education</h1>
          <p className="text-muted-foreground">Manage your educational background and qualifications</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetForm()}>
              <Plus className="h-4 w-4 mr-2" />
              Add Education
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingEducation ? 'Edit Education' : 'Add Education'}
              </DialogTitle>
              <DialogDescription>
                {editingEducation ? 'Update your educational details' : 'Add your educational background'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="type">Type</Label>
                  <select
                    id="type"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as Education['type'] })}
                    className="w-full p-2 border rounded-md bg-background"
                  >
                    <option value="School">School</option>
                    <option value="College">College</option>
                    <option value="University">University</option>
                    <option value="Professional Course">Professional Course</option>
                    <option value="Certification">Certification</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <select
                    id="status"
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as Education['status'] })}
                    className="w-full p-2 border rounded-md bg-background"
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Dropped">Dropped</option>
                  </select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="institutionName">Institution Name</Label>
                <Input
                  id="institutionName"
                  value={formData.institutionName}
                  onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                  placeholder="e.g., Stanford University"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g., Stanford, CA, USA"
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="degree">Degree/Certificate</Label>
                  <Input
                    id="degree"
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    placeholder="e.g., Bachelor of Science"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="fieldOfStudy">Field of Study</Label>
                  <Input
                    id="fieldOfStudy"
                    value={formData.fieldOfStudy}
                    onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                    placeholder="e.g., Computer Science"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startYear">Start Year</Label>
                  <Input
                    id="startYear"
                    type="number"
                    value={formData.startYear}
                    onChange={(e) => setFormData({ ...formData, startYear: Number(e.target.value) })}
                    min="1950"
                    max="2030"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="endYear">End Year</Label>
                  <Input
                    id="endYear"
                    type="number"
                    value={formData.endYear}
                    onChange={(e) => setFormData({ ...formData, endYear: Number(e.target.value) })}
                    min="1950"
                    max="2030"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="cgpa">CGPA (optional)</Label>
                  <Input
                    id="cgpa"
                    value={formData.cgpa}
                    onChange={(e) => setFormData({ ...formData, cgpa: e.target.value })}
                    placeholder="e.g., 3.8/4.0"
                  />
                </div>
                <div>
                  <Label htmlFor="percentage">Percentage (optional)</Label>
                  <Input
                    id="percentage"
                    value={formData.percentage}
                    onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                    placeholder="e.g., 85%"
                  />
                </div>
                <div>
                  <Label htmlFor="grade">Grade (optional)</Label>
                  <Input
                    id="grade"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    placeholder="e.g., A+"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="description">Description (optional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Additional details about coursework, achievements, etc."
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
                <Button type="submit">
                  {editingEducation ? 'Update Education' : 'Add Education'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Education Cards */}
      <div className="grid gap-4">
        {education.map((edu) => (
          <Card key={edu.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  <div className={`p-2 rounded-lg ${getTypeColor(edu.type)}`}>
                    <GraduationCap className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium">{edu.degree}</h3>
                        <p className="text-sm text-muted-foreground">{edu.fieldOfStudy}</p>
                      </div>
                      <div className="flex gap-2">
                        <Badge variant="secondary">{edu.type}</Badge>
                        <Badge variant={edu.status === 'Completed' ? 'default' : edu.status === 'In Progress' ? 'secondary' : 'outline'}>
                          {edu.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-1 mb-3">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <GraduationCap className="h-4 w-4" />
                        {edu.institutionName}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {edu.location}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {formatYears(edu.startYear, edu.endYear, edu.status)}
                      </div>
                    </div>
                    
                    {(edu.cgpa || edu.percentage || edu.grade) && (
                      <div className="flex gap-4 mb-3">
                        {edu.cgpa && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">CGPA: </span>
                            <span className="font-medium">{edu.cgpa}</span>
                          </div>
                        )}
                        {edu.percentage && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Percentage: </span>
                            <span className="font-medium">{edu.percentage}</span>
                          </div>
                        )}
                        {edu.grade && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Grade: </span>
                            <span className="font-medium">{edu.grade}</span>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {edu.description && (
                      <p className="text-sm text-muted-foreground">{edu.description}</p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(edu)}
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(edu.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {education.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <GraduationCap className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="mb-2">No education records</h3>
            <p className="text-muted-foreground mb-4">Start by adding your educational background</p>
            <Button onClick={() => setIsDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add First Education
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}