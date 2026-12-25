import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Networking | Pak Development Mission",
  description: "PDM's memberships, alliances, and partnerships with national and provincial networks and organizations.",
};

const alliances = [
  {
    title: "Member – EVAW Alliance KP",
    description:
      "PDM is an active member of the Elimination of Violence Against Women (EVAW) Alliance Khyber Pakhtunkhwa, contributing to collective efforts to end gender-based violence and protect women's rights across the province.",
    icon: null,
    logo: "/partners/EVAW.jpeg",
    color: "bg-rose-50 border-rose-200 text-rose-700",
    logoBg: "bg-white",
  },
  {
    title: "National Humanitarian Network",
    description:
      "PDM is a recognized member of the National Humanitarian Network (NHN), enabling coordinated disaster response, resource mobilization, and collaboration with leading humanitarian actors across Pakistan.",
    icon: null,
    logo: "/partners/NHN.png",
    color: "bg-blue-50 border-blue-200 text-blue-700",
    logoBg: "bg-white",
  },
  {
    title: "Child Rights Movement",
    description:
      "As a member of the Child Rights Movement, PDM actively advocates for the protection, promotion, and fulfillment of children's rights — including access to education, healthcare, and protection from exploitation.",
    icon: null,
    logo: "/partners/child right logo.jpg",
    color: "bg-amber-50 border-amber-200 text-amber-700",
    logoBg: "bg-white",
  },
  {
    title: "Partner – All Pakistan Women Association",
    description:
      "PDM partners with the All Pakistan Women Association (APWA) to advance women's empowerment, social welfare, and gender equality initiatives at the national level.",
    icon: null,
    logo: "/partners/all paksitan women logo.jpg",
    color: "bg-purple-50 border-purple-200 text-purple-700",
    logoBg: "bg-white",
  },
  {
    title: "Partner – Quick Action Foundation",
    description:
      "In partnership with Quick Action Foundation, PDM works on rapid-response social development projects, combining resources and expertise to serve vulnerable communities more effectively.",
    icon: null,
    logo: "/partners/quick action logo.png",
    color: "bg-green-50 border-green-200 text-green-700",
    logoBg: "bg-white",
  },
];

const govDepts = [
  {
    title: "Youth Directorate KP",
    description:
      "PDM collaborates with the Youth Directorate of Khyber Pakhtunkhwa to design and implement youth development programs, leadership training, and skill-building initiatives that prepare young people for an active role in society.",
    logo: "/partners/youth.jpg",
    color: "bg-indigo-50 border-indigo-200 text-indigo-700",
    logoBg: "bg-white",
  },
  {
    title: "Tourism & Culture Department",
    description:
      "Working alongside the Tourism and Culture Department, PDM supports initiatives that promote local heritage, cultural awareness, and sustainable tourism as tools for community economic development.",
    logo: "/partners/tourism.jpg",
    color: "bg-teal-50 border-teal-200 text-teal-700",
    logoBg: "bg-white",
  },
  {
    title: "Sports Department KP",
    description:
      "PDM collaborates with the Sports Department of Khyber Pakhtunkhwa to promote sports as a vehicle for youth engagement, physical wellness, community cohesion, and talent development.",
    logo: "/partners/sportskp.jpg",
    color: "bg-orange-50 border-orange-200 text-orange-700",
    logoBg: "bg-white",
  },
];

export default function NetworkingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-pdm-blue text-white py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Networking & Partnerships</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            PDM&apos;s strength lies in its wide network of alliances, memberships, and partnerships — working together for a more equitable and empowered Pakistan.
          </p>
        </div>
      </section>

      {/* Alliances & Memberships */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-pdm-blue mb-2 text-center">Alliances & Memberships</h2>
          <p className="text-gray-500 text-center mb-12">Organizations PDM is officially affiliated with or partnered alongside.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {alliances.map((item) => (
              <div
                key={item.title}
                className={`border rounded-2xl p-6 flex gap-5 items-start shadow-sm transition-shadow hover:shadow-md ${item.color}`}
              >
                <div className={`w-14 h-14 flex-shrink-0 rounded-xl flex items-center justify-center overflow-hidden shadow-sm ${item.logoBg}`}>
                  {item.logo ? (
                    <Image
                      src={item.logo}
                      alt={item.title}
                      width={56}
                      height={56}
                      className="object-contain w-full h-full"
                    />
                  ) : (
                    <span className="text-2xl">{item.icon}</span>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-sm leading-relaxed opacity-80">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Departments */}
      <section className="py-16 bg-pdm-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-pdm-blue mb-2 text-center">Government Collaborations</h2>
          <p className="text-gray-500 text-center mb-12">Provincial departments PDM works in coordination with.</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {govDepts.map((item) => (
              <div
                key={item.title}
                className={`border rounded-2xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow ${item.color}`}
              >
                <div className={`w-24 h-24 rounded-xl flex items-center justify-center mb-4 overflow-hidden ${item.logoBg} shadow-sm`}>
                  <Image
                    src={item.logo}
                    alt={item.title}
                    width={96}
                    height={96}
                    className="object-contain w-full h-full"
                  />
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed opacity-80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
