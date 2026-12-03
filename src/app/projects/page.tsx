import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Work — Adigun - Premium Agency & Portfolio",
};

export default function ProjectsPage() {
  return (
    <div className="w-full bg-white">
      {/* Header */}
      <section className="site-container px-6 pt-[180px] pb-8 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:pt-[200px] min-[1200px]:pb-12 border-b border-black/10">
        <Reveal className="flex flex-col gap-6">
          <h1 className="type-h1 text-left">WORKS</h1>
          <p className="type-meta uppercase max-w-[420px]">
            A CURATED COLLECTION OF PROJECTS THAT
            <br />
            REFLECT THOUGHTFUL DESIGN, STRONG
            <br />
            EXECUTION, AND ATTENTION TO DETAIL
          </p>
        </Reveal>
      </section>

      {/* 2-Column Project Grid */}
      <section className="site-container px-6 py-10 min-[810px]:px-10 min-[1200px]:px-12 min-[1200px]:py-12">
        <div className="grid grid-cols-1 min-[810px]:grid-cols-2 gap-10">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </section>

      <Footer showHeadlineCta />
    </div>
  );
}
