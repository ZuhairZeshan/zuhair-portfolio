import ExperienceCard from "../components/ExperienceCard";
import SkillBadge from "../components/SkillBadge";
import { experience } from "../data/experience";
import { skills } from "../data/skills";

export default function ExperiencePage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-32">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-bold mb-16">
        Experience & Skills<span className="text-blue-500">.</span>
      </h1>

      {/* Experience */}
      <h2 className="text-2xl font-semibold mb-6">Experience</h2>

      <div className="grid gap-6 mb-20">
        {experience.map((exp) => (
          <ExperienceCard key={exp.role} {...exp} />
        ))}
      </div>

      {/* Skills */}
      <h2 className="text-2xl font-semibold mb-6">Skills</h2>

      <div className="space-y-10">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="capitalize text-lg mb-4 text-gray-300">
              {category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {items.map((skill) => (
                <SkillBadge key={skill} name={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
