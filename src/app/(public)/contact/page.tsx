import { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { getContentSection } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us | Pak Development Mission",
  description: "Get in touch with Pak Development Mission for inquiries about projects, donations, or volunteering.",
};

export default async function ContactPage() {
  const contact = await getContentSection("contact");
  const tel = contact.phone.replace(/[^+\d]/g, "");
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            We&apos;d love to hear from you. Reach out for inquiries about our projects, donations, or volunteering opportunities.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold text-pdm-blue mb-6">Get In Touch</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                For inquiries regarding our projects, donations, or volunteering opportunities, feel free to reach out through any of the channels below.
              </p>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pdm-green/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">📧</div>
                  <div>
                    <p className="font-semibold text-pdm-dark mb-1">Email</p>
                    <a href={`mailto:${contact.email}`} className="text-pdm-blue hover:underline break-all">{contact.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pdm-green/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">📞</div>
                  <div>
                    <p className="font-semibold text-pdm-dark mb-1">Phone</p>
                    <a href={`tel:${tel}`} className="text-pdm-blue hover:underline">{contact.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-pdm-green/10 rounded-xl flex items-center justify-center text-xl flex-shrink-0">📍</div>
                  <div>
                    <p className="font-semibold text-pdm-dark mb-1">Address</p>
                    <p className="text-gray-600">{contact.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-pdm-light rounded-2xl p-6 sm:p-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-pdm-blue mb-6">Send a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
