import type { Metadata } from "next";
import { VolunteerForm } from "@/components/public-forms";

export const metadata: Metadata = {
  title: "Volunteer | Pak Development Mission",
  description: "Join Pak Development Mission's volunteers and make a real impact in communities across Khyber Pakhtunkhwa.",
};

export default function VolunteerPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Become a Volunteer</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Join our dedicated team of volunteers and make a real impact in your community across Pakistan.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-pdm-light rounded-2xl border border-gray-100 p-6 sm:p-8">
            <VolunteerForm />
          </div>
        </div>
      </section>
    </div>
  );
}
