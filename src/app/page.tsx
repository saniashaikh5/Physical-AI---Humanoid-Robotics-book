import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { chapters } from "@/lib/chapters";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <section className="container grid lg:grid-cols-2 place-items-center py-20 md:py-32 gap-10">
        <div className="text-center lg:text-start space-y-6">
          <main className="text-5xl md:text-6xl font-bold">
            <h1 className="inline">
              <span className="inline bg-gradient-to-r from-[#F596D3] to-[#EEB8AE] text-transparent bg-clip-text">Teaching Physical AI</span>
            </h1>{" "}
            <h2 className="inline">
              <span className="inline bg-gradient-to-r from-[#EEB8AE] to-[#F596D3] text-transparent bg-clip-text"> & Humanoid Robotics</span>
            </h2>
          </main>

          <p className="text-xl text-muted-foreground md:w-10/12 mx-auto lg:mx-0">
            A comprehensive textbook for upper-undergraduate and graduate students
            interested in physical AI and humanoid robotics.
          </p>

          <div className="space-y-4 md:space-y-0 md:space-x-4">
            <Button asChild>
              <Link href="/book/chapter-1">Start Reading</Link>
            </Button>
          </div>
        </div>

        {/* Hero illustration */}
        <div className="relative w-full max-w-[500px] aspect-square rounded-lg shadow-lg overflow-hidden">
          {/* Placeholder for a cool illustration or animation */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <span className="text-2xl font-semibold text-muted-foreground">Book Preview / Illustration</span>
          </div>
        </div>

      </section>

      <section id="chapters" className="container py-12 lg:py-24 text-center">
        <h2 className="text-3xl lg:text-4xl font-bold mb-8">Book Chapters</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {chapters.map((chapter) => (
            <Card key={chapter.slug} className="flex flex-col">
              <CardHeader>
                <CardTitle>{chapter.title}</CardTitle>
                <CardDescription>
                  {chapter.topics.map((topic, index) => (
                    <span key={index} className="block text-sm text-muted-foreground">{topic}</span>
                  ))}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end justify-center">
                <Button asChild>
                  <Link href={`/book/${chapter.slug}`}>Read Chapter</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
