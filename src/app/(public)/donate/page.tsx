import { Metadata } from "next";
import { BankDetails } from "@/components/cards";
import { getContentSection } from "@/lib/content";

export const metadata: Metadata = {
  title: "Make a Donation | Pak Development Mission",
  description: "Support Pak Development Mission's mission through a donation — helping education, health, and relief operations across Pakistan.",
};

export default async function DonatePage() {
  const d = await getContentSection("donations");
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Make a Donation</h1>
          <p className="text-xl text-green-100 max-w-2xl mx-auto">
            Your contribution helps us continue our mission to support education, health, and relief operations for those who need it most.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Pledge Form */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center items-center text-center gap-6">
              <div className="w-16 h-16 bg-pdm-green/10 rounded-2xl flex items-center justify-center text-3xl">
                📋
              </div>
              <div>
                <h2 className="text-2xl font-bold text-pdm-dark mb-2">Pledge Form</h2>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                  After transferring your donation, please fill out our pledge form so our team can acknowledge your generous contribution.
                </p>
              </div>
              <a
                href={d.pledgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-pdm-green hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition shadow-md text-base"
              >
                <span>✍️</span>
                Fill Pledge Form
              </a>
              <p className="text-xs text-gray-400">Opens in a new tab · Google Form</p>
            </div>

            {/* Bank Details */}
            <div className="flex flex-col gap-6">
              <div className="bg-pdm-light rounded-2xl p-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-pdm-blue mb-4">Bank Account Details</h2>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  Transfer your generous donation directly to our bank account, then fill the pledge form to notify our team.
                </p>
                <div className="bg-white rounded-xl border border-gray-200 p-2">
                  <BankDetails bank={d} />
                </div>
              </div>

              <div className="bg-pdm-blue text-white rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">🙏</div>
                <h3 className="font-bold text-xl mb-2">Every Contribution Counts</h3>
                <p className="text-blue-100 text-sm">
                  Your generosity directly helps families across Pakistan access healthcare, education, and economic opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
