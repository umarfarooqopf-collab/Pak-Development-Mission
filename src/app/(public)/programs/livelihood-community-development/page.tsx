import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Livelihood & Community Development | Pak Development Mission",
  description: "PDM's livelihood programs — skills training, microfinance, and vocational development for sustainable income generation.",
};

const highlights = [
  { icon: "🧵", title: "Vocational Skills Training", desc: "Tailoring, embroidery, and handicraft training centers helping women earn independent incomes." },
  { icon: "☀️", title: "Solar Panel Installation", desc: "Helping low-income households access clean energy through subsidized solar panel programs." },
  { icon: "💼", title: "Microfinance Support", desc: "Providing small business loans and mentoring to help community members start sustainable livelihoods." },
  { icon: "🌱", title: "Agricultural Development", desc: "Supporting farmers with tools, seeds, and modern farming techniques to boost crop yields." },
];

export default function LivelihoodPage() {
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Livelihood &amp; Community Development</h1>
          <p className="text-xl text-blue-100 max-w-3xl leading-relaxed">
            Through skills training centers, vocational programs, and microfinance, PDM helps individuals
            develop sustainable incomes that uplift their entire communities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-pdm-blue mb-10 text-center">Livelihood Programs</h2>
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
              Support Livelihoods
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
