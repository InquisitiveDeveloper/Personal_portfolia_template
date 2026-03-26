"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Github, ArrowLeft } from "lucide-react";
import { projects } from "@/lib/data";

const allCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center gap-3 mb-2">
          <Link href="/" className="text-gray-500 hover:text-white transition"><ArrowLeft className="w-4 h-4" /></Link>
          <h1 className="text-4xl font-bold">All Projects</h1>
        </div>
        <p className="text-gray-500 mb-10">A collection of my recent work</p>

        <div className="flex flex-wrap gap-2 mb-10">
          {allCategories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                active === cat ? "bg-emerald-500 text-gray-950" : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <div key={project.id} className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/10 transition-all duration-300">
              <div className="aspect-video bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
                {project.image}
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg mb-2 group-hover:text-emerald-400 transition">{project.name}</h4>
                <p className="text-sm text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <a href={project.link} className="flex items-center gap-1 text-gray-400 hover:text-emerald-400 transition"><ExternalLink className="w-3.5 h-3.5" /> View</a>
                  <a href={project.github} className="flex items-center gap-1 text-gray-400 hover:text-emerald-400 transition"><Github className="w-3.5 h-3.5" /> Code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
