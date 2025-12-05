
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { chapters } from "@/lib/chapters";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="flex w-full flex-col p-4">
      <h2 className="mb-4 text-lg font-semibold tracking-tight">Chapters</h2>
      <div className="space-y-2">
        {chapters.map((chapter) => (
          <div key={chapter.slug} className="space-y-1">
            <Link
              href={`/book/${chapter.slug}`}
              className={cn(
                "block rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                pathname.startsWith(`/book/${chapter.slug}`)
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
              )}
            >
              {chapter.title}
            </Link>
            {pathname.startsWith(`/book/${chapter.slug}`) && (
              <div className="ml-4 space-y-1">
                {chapter.topics.map((topic, index) => (
                  <Link
                    key={topic}
                    href={`/book/${chapter.slug}#topic-${index + 1}`}
                    className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    {topic}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
