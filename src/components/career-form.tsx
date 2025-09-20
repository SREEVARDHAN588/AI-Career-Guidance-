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
  searchJobsAction,
} from '@/lib/actions';
import { type CareerPathOutput } from '@/ai/flows/ai-career-path-generator';
import { type RoadmapOutput } from '@/ai/flows/ai-roadmap-generator';
import { type JobSearcherOutput } from '@/ai/flows/ai-job-searcher';
import { Loader2, GitMerge, Search } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  careerGoals: z.string().min(10, 'Please describe your career goals or desired job title.'),
});

type CareerFormProps = {
  setCareerResult: (result: CareerPathOutput) => void;
  setRoadmapResult: (result: RoadmapOutput) => void;
  setJobSearchResult: (result: JobSearcherOutput) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
};

export function CareerForm({
  setCareerResult,
  setRoadmapResult,
  setJobSearchResult,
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

  async function onJobSearchSubmit() {
    const { careerGoals } = form.getValues();
    if (!careerGoals || careerGoals.length < 10) {
      form.trigger('careerGoals');
      return;
    }

    setIsLoading(true);
    const result = await searchJobsAction({ jobTitle: careerGoals });
    setIsLoading(false);

    if (result.success && result.data) {
        setJobSearchResult(result.data);
    } else {
        toast({
            variant: 'destructive',
            title: 'An error occurred',
            description:
                result.error || 'Failed to search for jobs. Please try again.',
        });
    }
  }

  return (
    <Card className="max-w-4xl mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="text-2xl font-headline">Find Your Path</CardTitle>
        <CardDescription>
          Enter your career goal or desired job title to get started.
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
                  <FormLabel>Career Goal / Job Title</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Product Manager in a tech company' or 'Software Engineer'"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full"
                size="lg"
              >
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : null}
                {isLoading ? 'Generating...' : 'Get Career Path'}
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
                {isLoading ? 'Generating...' : 'Find Roadmaps'}
              </Button>
              <Button
                type="button"
                variant="secondary"
                disabled={isLoading}
                className="w-full"
                size="lg"
                onClick={onJobSearchSubmit}
              >
                <Search className="mr-2 h-4 w-4" />
                {isLoading ? 'Searching...' : 'Search Jobs'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
