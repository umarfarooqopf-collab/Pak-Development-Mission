import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Program Areas | Pak Development Mission",
  description: "Explore PDM's core program areas — health, education, livelihood, women empowerment, and emergency relief.",
};

const programList = [
  { name: "Projects", slug: "projects", icon: "🏗️", desc: "Strategic execution of ground-level social development projects." },
  { name: "Health for All", slug: "health-for-all", icon: "🏥", desc: "Free medical camps, maternity support, and health awareness drives." },
  { name: "Education", slug: "education", icon: "📚", desc: "Books, scholarships, school shelters, and adult literacy programs." },
  { name: "Livelihood & Community Development", slug: "livelihood-community-development", icon: "🌱", desc: "Skills training, microfinance, solar energy, and agricultural support." },
  { name: "Women & Youth Empowerment", slug: "women-empowerment", icon: "👩", desc: "Sewing training, tech literacy, wedding assistance, and leadership." },
  { name: "Emergency Relief", slug: "emergency-relief", icon: "🚨", desc: "Rapid food, shelter, and medical response during disasters." },
];

export default function ProgramsIndex() {
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Program Areas</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Select one of our core programmatic areas below to learn more about our ongoing initiatives and community-driven projects.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programList.map((prog) => (
              <Link
                key={prog.slug}
                href={`/programs/${prog.slug}`}
                className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-md hover:border-pdm-green transition flex gap-4 items-start"
              >
                <div className="text-3xl flex-shrink-0">{prog.icon}</div>
                <div className="flex-grow">
                  <h2 className="text-lg font-bold text-gray-800 group-hover:text-pdm-green mb-1">{prog.name}</h2>
                  <p className="text-sm text-gray-500">{prog.desc}</p>
                </div>
                <ArrowRight className="text-gray-300 group-hover:text-pdm-green flex-shrink-0 mt-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
