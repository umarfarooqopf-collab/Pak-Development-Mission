import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Women & Youth Empowerment | Pak Development Mission",
  description: "PDM's programs supporting women entrepreneurs, providing skills training and leadership opportunities for women and youth.",
};

const highlights = [
  { icon: "🪡", title: "Sewing & Tailoring", desc: "Providing sewing machines and professional tailoring training to help women earn an independent income." },
  { icon: "💒", title: "Wedding Assistance", desc: "Supporting underprivileged girls with wedding expenses to preserve family dignity and reduce financial burden." },
  { icon: "💻", title: "Tech Literacy", desc: "Teaching digital skills, computer basics, and online tools to empower young women in the digital age." },
  { icon: "🎤", title: "Leadership Training", desc: "Developing confident female leaders through workshops, mentorship, and community engagement programs." },
];

export default function WomenEmpowermentPage() {
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Women &amp; Youth Empowerment</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Supporting women entrepreneurs, offering sewing machines, tech literacy, and leadership programs
            to build strong, independent female leaders throughout our communities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pdm-blue mb-10 text-center">Empowerment Initiatives</h2>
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
              Empower Women Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
