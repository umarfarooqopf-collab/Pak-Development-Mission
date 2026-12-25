import Link from "next/link";
import { ProjectCard } from "@/components/cards";
import { getProjects } from "@/lib/content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Pak Development Mission",
  description: "PDM's strategic projects driving social development, infrastructure, and community welfare across Pakistan.",
};

const highlights = [
  { icon: "🏗️", title: "Infrastructure Projects", desc: "Building shelters, boundary walls, and facilities for schools and community centers." },
  { icon: "🤝", title: "Government Partnerships", desc: "Coordinating with local governments and international partners for large-scale implementation." },
  { icon: "📋", title: "Strategic Planning", desc: "Translating organizational vision directly into ground realities through well-planned execution." },
  { icon: "📊", title: "Impact Measurement", desc: "Tracking outcomes and ensuring every project achieves its intended social development goals." },
];

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Our comprehensive projects are designed to execute strategic visions directly into ground realities.
            We coordinate with local governments and international partners to fulfill major infrastructural and
            social development goals.
          </p>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="py-16 bg-pdm-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-pdm-blue mb-3 text-center">Our Projects</h2>
            <p className="text-gray-500 text-center mb-10">Work documented in PDM&apos;s annual reports.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pdm-blue mb-10 text-center">Key Focus Areas</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-4 p-6 bg-pdm-light rounded-2xl border border-gray-100 hover:shadow-sm transition">
                <div className="text-4xl flex-shrink-0">{h.icon}</div>
                <div>
                  <h3 className="font-bold text-pdm-dark text-lg mb-1">{h.title}</h3>
                  <p className="text-gray-600 text-sm">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/donate" className="inline-block bg-pdm-green text-white px-8 py-3 rounded-md font-bold hover:bg-green-600 transition shadow">
              Support Our Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
