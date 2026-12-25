import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education | Pak Development Mission",
  description: "PDM's education programs — scholarships, school supplies, and literacy drives for underprivileged children and adults.",
};

const highlights = [
  { icon: "📚", title: "Book & Supply Distribution", desc: "Providing textbooks, stationery, and essential school supplies to students who cannot afford them." },
  { icon: "🏫", title: "School Infrastructure", desc: "Building and renovating school shelters and classrooms in underserved rural communities." },
  { icon: "🎓", title: "Scholarship Program", desc: "Offering financial stipends to keep underprivileged children in school and off the streets." },
  { icon: "📖", title: "Adult Literacy", desc: "Running adult literacy classes for women and youth who missed formal schooling opportunities." },
];

export default function EducationPage() {
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Education</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Education is the cornerstone of development. PDM supplies books, builds school shelters,
            and provides stipends to ensure children stay off the streets and inside the classroom.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pdm-blue mb-10 text-center">Education Initiatives</h2>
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
              Support Education
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
