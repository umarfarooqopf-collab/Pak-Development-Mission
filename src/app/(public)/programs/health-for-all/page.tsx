import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Health for All | Pak Development Mission",
  description: "PDM's healthcare initiatives — free medical camps, maternity support, and health awareness across marginalized communities.",
};

const highlights = [
  { icon: "🏥", title: "Free Medical Camps", desc: "Regular medical camps providing free checkups, medicines, and specialist consultations in remote areas." },
  { icon: "🤱", title: "Maternity Support Fund", desc: "Financial support for low-income women during pregnancy and childbirth to reduce maternal mortality." },
  { icon: "💊", title: "Medicine Distribution", desc: "Providing essential medicines and health supplies to households that cannot afford them." },
  { icon: "📢", title: "Health Awareness Drives", desc: "Community sessions on hygiene, nutrition, disease prevention, and mental health across villages." },
];

export default function HealthPage() {
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Health for All</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Every individual deserves access to basic healthcare. PDM establishes free medical camps,
            maternity funds, and health awareness programs throughout marginalized areas.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pdm-blue mb-10 text-center">Our Health Initiatives</h2>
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
              Help Fund Health Camps
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
