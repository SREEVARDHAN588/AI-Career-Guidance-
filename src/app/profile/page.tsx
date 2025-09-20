'use client';

import { useState } from 'react';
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
import { User, Edit, Save } from 'lucide-react';

type ProfileData = {
  firstName: string;
  lastName: string;
  email: string;
  skills: string;
  interests: string;
  academicBackground: string;
  careerGoals: string;
};

export default function ProfilePage() {
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    firstName: 'Max',
    lastName: 'Robinson',
    email: 'm@example.com',
    skills: 'Python, Data Analysis, Machine Learning, SQL, Problem Solving',
    interests: 'AI, Cloud Computing, UX',
    academicBackground: 'B.S. in Computer Science from Tech University',
    careerGoals: 'To become a Data Scientist specializing in Natural Language Processing.',
  });
  const [formData, setFormData] = useState<ProfileData>(profileData);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileData(formData);
    setIsEditing(false);
    toast({
      title: 'Profile Updated',
      description: 'Your information has been successfully saved.',
    });
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };
  
  // A simple mapping to render profile fields.
  const profileFields = [
    { id: 'skills', label: 'Your Skills', value: profileData.skills },
    { id: 'interests', label: 'Your Interests', value: profileData.interests },
    { id: 'academicBackground', label: 'Academic Background', value: profileData.academicBackground, type: 'textarea' },
    { id: 'careerGoals', label: 'Career Goals', value: profileData.careerGoals, type: 'textarea' },
  ];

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
                    <Input id="firstName" value={formData.firstName} onChange={handleInputChange} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" value={formData.lastName} onChange={handleInputChange} />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" value={formData.email} onChange={handleInputChange} />
                </div>
                
                <hr className="my-6" />
                
                <div className="grid gap-2">
                  <Label htmlFor="skills">Your Skills</Label>
                  <Input
                    id="skills"
                    value={formData.skills}
                    onChange={handleInputChange}
                  />
                  <p className="text-sm text-muted-foreground">
                    Comma-separated list of your skills.
                  </p>
                </div>
                
                <div className="grid gap-2">
                  <Label htmlFor="interests">Your Interests</Label>
                  <Input
                    id="interests"
                    value={formData.interests}
                    onChange={handleInputChange}
                  />
                   <p className="text-sm text-muted-foreground">
                    What are you passionate about?
                  </p>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="academicBackground">Academic Background</Label>
                  <Textarea
                    id="academicBackground"
                    value={formData.academicBackground}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="careerGoals">Career Goals</Label>
                  <Textarea
                    id="careerGoals"
                    value={formData.careerGoals}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="flex gap-2">
                   <Button type="submit" className="w-full" size="lg">
                    <Save className="mr-2" />
                    Save Changes
                  </Button>
                  <Button type="button" variant="outline" className="w-full" size="lg" onClick={() => { setIsEditing(false); setFormData(profileData); }}>
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
               <div className="space-y-6">
                 <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label>First Name</Label>
                    <p className="text-muted-foreground">{profileData.firstName}</p>
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <p className="text-muted-foreground">{profileData.lastName}</p>
                  </div>
                 </div>
                 <div>
                    <Label>Email</Label>
                    <p className="text-muted-foreground">{profileData.email}</p>
                 </div>
                 <hr className="my-6" />
                 {profileFields.map(field => (
                   <div key={field.id}>
                     <Label>{field.label}</Label>
                     <p className="text-muted-foreground whitespace-pre-wrap">{field.value}</p>
                   </div>
                 ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
