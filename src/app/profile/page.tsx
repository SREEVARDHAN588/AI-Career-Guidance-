'use client';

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
import { User } from 'lucide-react';

export default function ProfilePage() {
  const { toast } = useToast();

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send the updated data to your backend.
    toast({
      title: 'Profile Updated',
      description: 'Your information has been successfully saved.',
    });
  };

  return (
    <div className="flex-1 w-full bg-muted/40">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight font-headline flex items-center gap-3">
            <User className="h-8 w-8" />
            Your Profile
          </h1>
          <p className="text-muted-foreground">
            Update your personal and career information.
          </p>
        </header>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Edit Profile</CardTitle>
            <CardDescription>
              Keep your details up-to-date to get the best career recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleUpdateProfile} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <Input id="first-name" placeholder="Max" defaultValue="Max" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input id="last-name" placeholder="Robinson" defaultValue="Robinson" />
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="m@example.com" defaultValue="m@example.com" />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="password">Change Password</Label>
                <Input id="password" type="password" placeholder="Enter new password" />
              </div>
              
              <hr className="my-6" />

              <div className="grid gap-2">
                <Label htmlFor="skills">Your Skills</Label>
                <Input
                  id="skills"
                  placeholder="e.g., Python, Graphic Design, Public Speaking"
                  defaultValue="Python, Data Analysis, Machine Learning, SQL, Problem Solving"
                />
                <p className="text-sm text-muted-foreground">
                  Comma-separated list of your skills.
                </p>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="interests">Your Interests</Label>
                <Input
                  id="interests"
                  placeholder="e.g., Artificial Intelligence, Video Games, Sustainability"
                  defaultValue="AI, Cloud Computing, UX"
                />
                 <p className="text-sm text-muted-foreground">
                  What are you passionate about?
                </p>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="academic-background">Academic Background</Label>
                <Textarea
                  id="academic-background"
                  placeholder="e.g., B.S. in Computer Science, focusing on machine learning..."
                  defaultValue="B.S. in Computer Science from Tech University"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="career-goals">Career Goals</Label>
                <Textarea
                  id="career-goals"
                  placeholder="e.g., I want to become a product manager in a tech company..."
                   defaultValue="To become a Data Scientist specializing in Natural Language Processing."
                />
              </div>

              <Button type="submit" className="w-full" size="lg">
                Update Profile
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
