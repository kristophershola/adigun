"use client";

import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  sticky?: boolean;
  index?: number;
}

/**
 * Matches Framer's .framer-C7Glb project card:
 * Pure CSS sticky positioning (top: 70px) on desktop homepage, opacity: 1 throughout,
 * no scale/blur/opacity change when covered by subsequent cards.
 */
export function ProjectCard({ project, sticky = false, index = 0 }: ProjectCardProps) {
  return (
    <article
      className={
        sticky
          ? "min-[1200px]:sticky min-[1200px]:top-[70px] w-full"
          : "w-full"
      }
      style={sticky ? { zIndex: 10 + index } : undefined}
    >
      <Link
        href={`/projects-detail/${project.slug}`}
        className="group block w-full bg-white border border-black/20 rounded-[16px] overflow-hidden"
      >
        {/* Image wrapper */}
        <div className="w-full h-[464px] min-[1200px]:h-[600px] overflow-hidden bg-[#f0f0f0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.heroImage}
            alt={project.heroAlt}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>

        {/* Metadata footer */}
        <div className="px-4 pt-10 pb-6 flex flex-col gap-3 bg-white">
          <div className="type-meta flex items-center gap-3">
            <span>{project.year}</span>
            <span>\\</span>
            <span>{project.role}</span>
          </div>
          <h3 className="type-h3">{project.title}</h3>
        </div>
      </Link>
    </article>
  );
}
