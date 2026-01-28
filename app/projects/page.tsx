import ProjectCard from "../components/ProjectCard";
import { webProjects, wordpressProjects } from "../data/projects";

export default function ProjectsPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-32">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold mb-12">
        Projects<span className="text-blue-500">.</span>
      </h1>

      {/* Web & AI Projects */}
      <h2 className="text-2xl font-semibold mb-6">
        Web & AI Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mb-20">
        {webProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      {/* WordPress Projects */}
      <h2 className="text-2xl font-semibold mb-6">
        International WordPress Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        {wordpressProjects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            link={project.link}
          />
        ))}
      </div>
    </section>
  );
}
