import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Emergency Relief | Pak Development Mission",
  description: "PDM's emergency relief efforts — rapid volunteer response, food distribution, and disaster aid across Pakistan.",
};

const highlights = [
  { icon: "🍱", title: "Food Ration Distribution", desc: "Rapidly delivering food packages to flood and disaster-affected families in the hardest-hit areas." },
  { icon: "⛺", title: "Shelter & Tents", desc: "Providing tents and temporary shelters to displaced families during floods and natural disasters." },
  { icon: "🩺", title: "Emergency Medical Aid", desc: "Deploying medical teams and supplies to disaster zones where healthcare is urgently needed." },
  { icon: "🚐", title: "Volunteer Mobilization", desc: "Activating our volunteer network instantly when disasters strike to coordinate and deliver relief." },
];

export default function EmergencyReliefPage() {
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Emergency Relief</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            When disaster strikes, our volunteer network mobilizes instantly to distribute food rations,
            tents, and medical aid to the hardest-hit regions across Pakistan.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pdm-blue mb-10 text-center">Relief Operations</h2>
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

          <div className="mt-12 text-center flex justify-center gap-4 flex-wrap">
            <Link href="/volunteer" className="inline-block bg-pdm-blue text-white px-8 py-3 rounded-md font-bold hover:bg-pdm-blue/90 transition shadow">
              Volunteer for Relief
            </Link>
            <Link href="/donate" className="inline-block bg-pdm-green text-white px-8 py-3 rounded-md font-bold hover:bg-green-600 transition shadow">
              Donate to Relief Fund
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
