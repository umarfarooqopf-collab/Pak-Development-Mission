import { Metadata } from "next";
import { TeamCard } from "@/components/cards";
import { getTeam } from "@/lib/content";

export const metadata: Metadata = {
  title: "Our Team | Pak Development Mission",
  description: "Meet the dedicated team behind Pak Development Mission's community development work.",
};

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <div>
      {/* Hero */}
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            We are proud of our dedicated team of professionals and volunteers who work tirelessly to fulfill PDM&apos;s mission.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 bg-pdm-light/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <TeamCard key={member.id} member={member} eager={i < 3} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
