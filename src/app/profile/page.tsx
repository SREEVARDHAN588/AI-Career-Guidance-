'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { User, Edit, Save, X, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { getUserProfile, updateUserProfile } from '@/lib/user-profile';

type ProfileData = ReturnType<typeof getUserProfile>;

export default function ProfilePage() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [formData, setFormData] = useState<ProfileData | null>(null);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    // When the component mounts, load the profile.
    const currentProfile = getUserProfile();
    setProfile(currentProfile);
    setFormData(currentProfile);
  }, []);
  

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    updateUserProfile(formData);
    setProfile(formData); // Update the read-only view
    setIsEditing(false);
    toast({
      title: 'Profile Updated',
      description: 'Your information has been successfully saved.',
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    if(profile) {
      setFormData(profile); // Reset form to last saved state
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => (prev ? { ...prev, [id]: value } : null));
  };

  const handleAddSkill = () => {
    if (newSkill && formData && !formData.skills.includes(newSkill)) {
      setFormData((prev) => (prev ? { ...prev, skills: [...prev.skills, newSkill] } : null));
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData((prev) => (
      prev ? {
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    } : null));
  };
  
  const currentProfile = isEditing ? formData : profile;
  
  if (!currentProfile) {
    return null; // Or a loading spinner
  }

  return (
    <div className="flex-1 w-full bg-muted/40">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold tracking-tight font-headline flex items-center gap-3">
              <User className="h-8 w-8" />
              Your Profile
            </h1>
            <p className="text-muted-foreground">
              {isEditing
                ? 'Update your personal and career information.'
                : 'View your personal and career information.'}
            </p>
          </div>
          {!isEditing && (
            <Button onClick={() => setIsEditing(true)}>
              <Edit className="mr-2" />
              Edit Profile
            </Button>
          )}
        </header>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>{isEditing ? 'Edit Profile' : 'Your Information'}</CardTitle>
            <CardDescription>
              {isEditing ?
                'Keep your details up-to-date to get the best career recommendations.' :
                'This is the information used to generate your career path.'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="grid gap-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" value={formData?.firstName || ''} onChange={handleInputChange} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" value={formData?.lastName || ''} onChange={handleInputChange} />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={formData?.email || ''} onChange={handleInputChange} />
                </div>
                
                <hr className="my-6" />
                
                <div className="grid gap-2">
                  <Label htmlFor="careerGoals">Career Goals</Label>
                  <Textarea
                    id="careerGoals"
                    value={formData?.careerGoals || ''}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="skills">Skills</Label>
                  <div className="flex gap-2">
                    <Input
                      id="newSkill"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      placeholder="e.g., Python"
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); } }}
                    />
                    <Button type="button" onClick={handleAddSkill}>
                      <Plus className="mr-2" /> Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData?.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                        {skill}
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          className="rounded-full hover:bg-muted-foreground/20"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                   <Button type="submit" className="w-full" size="lg">
                    <Save className="mr-2" />
                    Save Changes
                  </Button>
                  <Button type="button" variant="outline" className="w-full" size="lg" onClick={handleCancel}>
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
               <div className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>First Name</Label>
                    <p className="text-muted-foreground">{currentProfile.firstName}</p>
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <p className="text-muted-foreground">{currentProfile.lastName}</p>
                  </div>
                 </div>
                 <div>
                    <Label>Email</Label>
                    <p className="text-muted-foreground">{currentProfile.email}</p>
                 </div>
                 <hr className="my-6" />
                 <div>
                   <Label>Career Goals</Label>
                   <p className="text-muted-foreground whitespace-pre-wrap">{currentProfile.careerGoals}</p>
                 </div>
                 <div>
                   <Label>Skills</Label>
                   <div className="flex flex-wrap gap-2 mt-2">
                    {currentProfile.skills.map((skill) => (
                      <Badge key={skill} variant="default" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                        {skill}
                      </Badge>
                    ))}
                  </div>
                 </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
