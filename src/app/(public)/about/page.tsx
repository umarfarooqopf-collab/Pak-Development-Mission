import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Pak Development Mission",
  description: "Learn about Pak Development Mission's history, vision, and mission to uplift underprivileged communities since 2009.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-pdm-blue text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Building a more equitable and empowered Pakistan <br /> one community at a time.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xl text-gray-700 mb-10 leading-relaxed">
            Pak Development Mission (PDM) is a non-profit organization working for social development since 2009,
            officially registered in 2012. Founded by intellectuals, academicians, and youth, PDM aims to uplift
            underprivileged communities through a positive and practical approach. Instead of charity, PDM focuses
            on empowerment and self-reliance by building skills and capacity for long-term impact.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-pdm-light rounded-2xl p-8 border-l-4 border-pdm-green">
              <h2 className="text-2xl font-bold text-pdm-blue mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                To create a world where development and empowerment are achieved with the highest social values,
                resulting in improved living standards for marginalized communities.
              </p>
            </div>

            <div className="bg-pdm-light rounded-2xl p-8 border-l-4 border-pdm-blue">
              <h2 className="text-2xl font-bold text-pdm-blue mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To work tirelessly for the progress of people — recognizing their needs and implementing efficient
                programs that humanize the marginalized sections of society through capacity building, self-reliance,
                and sustainable community development.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-pdm-blue text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-blue-100 mb-6 max-w-xl mx-auto">
              Whether you donate, volunteer, or partner with us <br /> every action helps transform lives across Pakistan.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/volunteer" className="bg-white text-pdm-blue px-6 py-3 rounded-md font-bold hover:bg-gray-100 transition">
                Volunteer With Us
              </Link>
              <Link href="/donate" className="bg-pdm-green text-white px-6 py-3 rounded-md font-bold hover:bg-green-600 transition">
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
