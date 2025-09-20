'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { questions as initialQuestions, mentors } from '@/lib/mock-data';
import type { Question } from '@/lib/types';
import { Send, Clock, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getUserProfile } from '@/lib/user-profile';

export default function QandAPage() {
  const { toast } = useToast();
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [newQuestionText, setNewQuestionText] = useState('');
  
  const getMentorAvatar = (name: string) =>
    mentors.find((m) => m.name === name)?.avatarUrl || '';

  const handlePostQuestion = () => {
    if (newQuestionText.trim().length < 10) {
      toast({
        variant: 'destructive',
        title: 'Question is too short',
        description: 'Please elaborate on your question a bit more.',
      });
      return;
    }

    const userProfile = getUserProfile();
    const newQuestion: Question = {
      id: `user-q-${Date.now()}`,
      author: `${userProfile.firstName} (You)`,
      question: newQuestionText,
      timestamp: 'Just now',
      answers: [],
    };

    setQuestions([newQuestion, ...questions]);
    setNewQuestionText('');
    toast({
      title: 'Question Posted!',
      description: "Mentors have been notified and will answer shortly.",
    });
  };

  const handleDeleteQuestion = (questionId: string) => {
    setQuestions(questions.filter(q => q.id !== questionId));
    toast({
      title: 'Question Deleted',
      description: 'Your question has been removed from the forum.',
    });
  };

  return (
    <div className="flex-1 w-full bg-muted/40">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight font-headline">
            Career Q&A Forum
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
            Have a question? Ask our community of experienced mentors.
          </p>
        </header>

        <Card className="max-w-3xl mx-auto mb-12">
          <CardHeader>
            <CardTitle>Ask a Question</CardTitle>
            <CardDescription>
              Your question will be visible to all mentors.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-2">
              <Textarea
                placeholder="Type your career question here..."
                value={newQuestionText}
                onChange={(e) => setNewQuestionText(e.target.value)}
              />
              <Button onClick={handlePostQuestion}>
                <Send className="mr-2 h-4 w-4" />
                Post Question
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-3xl mx-auto space-y-8">
          {questions.map((q) => (
            <Card key={q.id}>
              <CardHeader className="relative">
                {q.author.includes('(You)') && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-6 w-6"
                    onClick={() => handleDeleteQuestion(q.id)}
                  >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Delete question</span>
                  </Button>
                )}
                <div className="flex items-start gap-4">
                  <Avatar>
                    <AvatarFallback>{q.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{q.author}</p>
                    <p className="text-sm text-muted-foreground">
                      {q.timestamp}
                    </p>
                  </div>
                </div>
                <p className="pt-4 font-medium text-lg">{q.question}</p>
              </CardHeader>
              <CardContent className="border-t pt-6">
                {q.answers.length > 0 ? (
                  q.answers.map((ans, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <Avatar>
                        <AvatarImage src={getMentorAvatar(ans.mentorName)} />
                        <AvatarFallback>
                          {ans.mentorName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">{ans.mentorName}</p>
                            <p className="text-sm text-primary font-medium">
                              {ans.mentorTitle}
                            </p>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {ans.timestamp}
                          </p>
                        </div>
                        <p className="mt-2 text-muted-foreground">
                          {ans.answer}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center justify-center text-sm text-muted-foreground gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Waiting for answers from mentors...</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
