"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  sticky?: boolean;
  index?: number;
}

export function ProjectCard({ project, sticky = false, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0.001, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={
        sticky
          ? "min-[1200px]:sticky min-[1200px]:top-[70px] w-full"
          : "w-full"
      }
      style={sticky ? { zIndex: 10 + index } : undefined}
    >
      <Link
        href={`/projects-detail/${project.slug}`}
        className="group block w-full bg-white border border-black/20 rounded-[16px] overflow-hidden transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.08)]"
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
    </motion.article>
  );
}
