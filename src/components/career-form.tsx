'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { generateCareerPathAction } from '@/lib/actions';
import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  skills: z.string().min(1, 'Please enter at least one skill.'),
  interests: z.string().min(1, 'Please enter at least one interest.'),
  academicBackground: z
    .string()
    .min(10, 'Please describe your academic background.'),
  careerGoals: z.string().min(10, 'Please describe your career goals.'),
});

type CareerFormProps = {
  setResult: (result: CareerPathOutput) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
};

export function CareerForm({
  setResult,
  setIsLoading,
  isLoading,
}: CareerFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skills: '',
      interests: '',
      academicBackground: '',
      careerGoals: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const result = await generateCareerPathAction(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setResult(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          result.error || 'Failed to generate career path. Please try again.',
      });
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Career Profile</CardTitle>
        <CardDescription>
          Fill in your details below and let our AI find the perfect career path
          for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Skills</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Python, Graphic Design, Public Speaking"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Comma-separated list of your skills.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Interests</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Artificial Intelligence, Video Games, Sustainability"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What are you passionate about?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="academicBackground"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Academic Background</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., B.S. in Computer Science, focusing on machine learning..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="careerGoals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Career Goals</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I want to become a product manager in a tech company..."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {isLoading
                ? 'Generating Your Path...'
                : 'Discover My Career Path'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
