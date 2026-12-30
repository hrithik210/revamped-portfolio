import Header from "@/components/Header";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Link from "next/link";
import { moneyAndLove } from "@/lib/blogs";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-18">
        <ProjectsSection />
        
        {/* Tech Stack and Experience Side by Side */}
        <section className="px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div>
                <TechStackSection />
              </div>
              <div>
                <ExperienceSection />
              </div>
            </div>
          </div>
        </section>
        
        <section className="px-6 py-12">
          <div className="container mx-auto">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight">Blogs</h2>
              <Link href="/blogs" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                All posts →
              </Link>
            </div>
            <Link
              href={`/blogs/${moneyAndLove.slug}`}
              className="block rounded-xl border border-border bg-card p-5 transition-colors hover:bg-muted/60 sm:p-6"
            >
              <p className="text-xs font-mono text-muted-foreground">
                <time dateTime={moneyAndLove.date}>{moneyAndLove.displayDate}</time> · Satire
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{moneyAndLove.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{moneyAndLove.description}</p>
            </Link>
          </div>
        </section>
        <ContactSection />
      </div>
      
      
    </div>
  );
}
