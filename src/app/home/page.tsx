import CareerFormWrapper from '@/components/career-form-wrapper';

export default function HomePage() {
  return (
    <div className="flex-1 w-full">
      <main className="container mx-auto px-4 py-12 md:py-20">
        <section className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 font-headline text-primary">
            Shape Your Career With Confidence
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover your strengths, connect with expert mentors, and unlock a
            personalized path to success.
          </p>
        </section>

        <CareerFormWrapper />
      </main>
    </div>
  );
}
