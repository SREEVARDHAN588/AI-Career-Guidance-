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
import { questions, mentors } from '@/lib/mock-data';
import { Send } from 'lucide-react';

export default function QandAPage() {
  const getMentorAvatar = (name: string) =>
    mentors.find((m) => m.name === name)?.avatarUrl || '';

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
              <Textarea placeholder="Type your career question here..." />
              <Button>
                <Send className="mr-2 h-4 w-4" />
                Post Question
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="max-w-3xl mx-auto space-y-8">
          {questions.map((q) => (
            <Card key={q.id}>
              <CardHeader>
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
                {q.answers.map((ans, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <Avatar>
                      <AvatarImage src={getMentorAvatar(ans.mentorName)} />
                      <AvatarFallback>{ans.mentorName.charAt(0)}</AvatarFallback>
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
                      <p className="mt-2 text-muted-foreground">{ans.answer}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
