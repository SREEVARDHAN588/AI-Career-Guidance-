import CareerFormWrapper from '@/components/career-form-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Rocket, Target, Lightbulb } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex-1 w-full">
      <main className="container mx-auto px-4 py-12 md:py-20">
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 font-headline bg-gradient-to-r from-primary via-accent to-primary text-transparent bg-clip-text">
            Find Your Future with CareerCompass AI
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Your personal AI career counselor. Discover personalized career
            paths, learning resources, and mentorship opportunities to achieve
            your professional dreams.
          </p>
        </section>

        <CareerFormWrapper />

        <section className="mt-24 text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center">
              <CardHeader className="items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-2">
                  <Lightbulb className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>1. Tell Us About You</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Share your skills, interests, and academic background using
                  our simple form.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader className="items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-2">
                  <Rocket className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>2. Get AI Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Our AI analyzes your profile to suggest personalized career
                  paths and growth areas.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader className="items-center">
                <div className="p-4 bg-primary/10 rounded-full mb-2">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>3. Start Your Journey</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Explore recommended courses, jobs, and connect with mentors to
                  kickstart your career.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
