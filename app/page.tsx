import Header from "@/components/Header";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Link from "next/link";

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
          </div>
        </section>
        <ContactSection />
      </div>
      
      
    </div>
  );
}
