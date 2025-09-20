'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  generateCareerPathAction,
  generateRoadmapAction,
} from '@/lib/actions';
import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { type RoadmapOutput } from '@/ai/flows/ai-roadmap-generator';
import { Loader2, GitMerge } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  careerGoals: z.string().min(10, 'Please describe your career goals.'),
});

type CareerFormProps = {
  setCareerResult: (result: CareerPathOutput) => void;
  setRoadmapResult: (result: RoadmapOutput) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
};

export function CareerForm({
  setCareerResult,
  setRoadmapResult,
  setIsLoading,
  isLoading,
}: CareerFormProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      careerGoals: '',
    },
  });

  async function onGetStartedSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const result = await generateCareerPathAction(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setCareerResult(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          result.error || 'Failed to generate career path. Please try again.',
      });
    }
  }

  async function onRoadmapSubmit() {
    const { careerGoals } = form.getValues();
    if (!careerGoals || careerGoals.length < 10) {
      form.trigger('careerGoals');
      return;
    }

    setIsLoading(true);
    const result = await generateRoadmapAction({ careerGoals });
    setIsLoading(false);

    if (result.success && result.data) {
      setRoadmapResult(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description:
          result.error || 'Failed to generate roadmap. Please try again.',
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
          <form
            onSubmit={form.handleSubmit(onGetStartedSubmit)}
            className="space-y-8"
          >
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
            <div className="flex flex-col gap-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {isLoading ? 'Generating...' : 'Get Started'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                disabled={isLoading}
                className="w-full"
                size="lg"
                onClick={onRoadmapSubmit}
              >
                <GitMerge className="mr-2 h-4 w-4" />
                {isLoading ? 'Generating...' : 'Roadmap'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
