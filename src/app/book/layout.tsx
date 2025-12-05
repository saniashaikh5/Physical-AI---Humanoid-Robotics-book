
import { Sidebar } from "@/components/sidebar";

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container flex-1 items-start md:grid md:grid-cols-[220px_minmax(0,1fr)] md:gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
      <aside className="fixed top-16 z-30 -ml-2 hidden h-[calc(100vh-3.5rem)] w-full shrink-0 md:sticky md:block">
        <div className="relative overflow-hidden py-6 pr-6 lg:py-8">
          <Sidebar />
        </div>
      </aside>
      <main className="relative py-6 lg:py-8">
        {children}
      </main>
    </div>
  );
}
