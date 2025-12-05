
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { chapters } from "@/lib/chapters";

interface ChapterPageProps {
  params: {
    chapterSlug: string;
  };
}

// Dummy function to load MDX content
// In a real application, this would load from a file system or database
async function getChapterContent(slug: string) {
  // This is a placeholder. In a real app, you'd load MDX from 'content/book/{slug}.mdx'
  const chapter = chapters.find((c) => c.slug === slug);
  if (!chapter) {
    return null;
  }

  // For now, return some dummy MDX content
  const mdxContent = `
# ${chapter.title}

This is the content for the **${chapter.title}** chapter.

## Topic 1: ${chapter.topics[0]}

Content for topic 1. Lorem ipsum dolor sit amet, consectetur adipiscing elit.

### Sub-section A

A sub-section under topic 1.

### Sub-section B

Another sub-section under topic 1.

## Topic 2: ${chapter.topics[1]}

Content for topic 2. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

### Sub-section C

A sub-section under topic 2.

---

## Lab Module

This is the lab module for the chapter.

## Problem Set Questions

1. Question 1?
2. Question 2?

## Instructor Notes

Notes for instructors.
`;

  return { source: mdxContent };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const chapter = await getChapterContent(params.chapterSlug);

  if (!chapter) {
    notFound();
  }

  return (
    <article className="prose dark:prose-invert mx-auto max-w-none">
      <MDXRemote source={chapter.source} />
    </article>
  );
}

export async function generateStaticParams() {
  return chapters.map((chapter) => ({
    chapterSlug: chapter.slug,
  }));
}
