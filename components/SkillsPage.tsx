import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Plus, X } from 'lucide-react';

const mockSkills = [
  { name: 'React', category: 'Frontend', level: 'Expert' },
  { name: 'Node.js', category: 'Backend', level: 'Advanced' },
  { name: 'TypeScript', category: 'Language', level: 'Advanced' },
  { name: 'MongoDB', category: 'Database', level: 'Intermediate' },
  { name: 'AWS', category: 'Cloud', level: 'Intermediate' },
  { name: 'Docker', category: 'DevOps', level: 'Intermediate' },
];

export default function SkillsPage() {
  const [skills, setSkills] = useState(mockSkills);
  const [newSkill, setNewSkill] = useState({ name: '', category: '', level: 'Beginner' });

  const addSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.name && newSkill.category) {
      setSkills([...skills, newSkill]);
      setNewSkill({ name: '', category: '', level: 'Beginner' });
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="space-y-6">
      <div>
        <h1>Skills</h1>
        <p className="text-muted-foreground">Manage your technical skills and expertise</p>
      </div>

      {/* Add New Skill */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Skill</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={addSkill} className="flex gap-4 items-end">
            <div>
              <Label htmlFor="skillName">Skill Name</Label>
              <Input
                id="skillName"
                value={newSkill.name}
                onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                placeholder="e.g., React"
              />
            </div>
            <div>
              <Label htmlFor="skillCategory">Category</Label>
              <Input
                id="skillCategory"
                value={newSkill.category}
                onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
                placeholder="e.g., Frontend"
              />
            </div>
            <div>
              <Label htmlFor="skillLevel">Level</Label>
              <select
                id="skillLevel"
                value={newSkill.level}
                onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                className="p-2 border rounded-md bg-background"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            <Button type="submit">
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Skills by Category */}
      <div className="grid gap-6">
        {Object.entries(groupedSkills).map(([category, categorySkills]) => (
          <Card key={category}>
            <CardHeader>
              <CardTitle>{category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {categorySkills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2 bg-accent rounded-lg p-2">
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {skill.level}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSkill(skills.indexOf(skill))}
                      className="p-1 h-auto"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}