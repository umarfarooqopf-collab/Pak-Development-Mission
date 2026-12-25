"use client";

import { useState } from "react";
import Image from "next/image";

export default function CeoMessage() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="py-16 bg-pdm-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">

          {/* ── Top row: image + intro (never changes height) ── */}
          <div className="flex flex-col md:flex-row md:items-start">
            {/* Image — fixed height, stays locked */}
            <div className="md:w-[400px] flex-shrink-0 relative h-[400px] bg-gray-100 rounded-xl overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
              <Image
                src="/team/ceo.jpeg"
                alt="Ms Zartashia, CEO of Pak Development Mission"
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>

            {/* Intro content */}
            <div className="md:w-2/3 p-8 md:p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-pdm-blue mb-2">CEO&apos;s Message</h2>
              <h3 className="text-xl font-semibold text-pdm-green mt-4 mb-1">Ms Zartashia</h3>
              <p className="text-gray-500 font-medium mb-6">CEO, Pak Development Mission (PDM)</p>

              <p className="text-gray-700 leading-relaxed text-lg">
                At Pak Development Mission (PDM), our journey is driven by a clear vision to uplift
                vulnerable communities and create meaningful, lasting impact across Pakistan. As CEO,
                I am proud of the progress we have achieved through dedication, transparency, and the
                unwavering support of our donors, partners, and volunteers.
              </p>
            </div>
          </div>

          {/* ── Expandable content — full-width below the row ── */}
          <div
            className={`transition-all duration-500 ease-in-out overflow-hidden ${
              isExpanded ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-8 md:px-12 pb-8 space-y-4 text-gray-700 leading-relaxed text-lg border-t border-gray-100 pt-6">
              <p>
                Over the years, PDM has steadily grown into a trusted platform for social development,
                focusing on those who need support the most—women, children, and youth. Our initiatives
                are designed not only to provide immediate relief but also to empower individuals with
                the tools, skills, and opportunities necessary to build a better future.
              </p>
              <p>
                With your generous contributions, we have been able to make a tangible difference in
                the lives of many families. From supporting underprivileged girls with wedding
                assistance to helping low-income households install solar panel systems, our work
                reflects a commitment to dignity, sustainability, and hope. These efforts are not just
                projects—they are pathways toward stability and self-reliance for countless families.
              </p>
              <p>
                As we look ahead, our mission is to expand our reach and strengthen our impact. We are
                committed to supporting every Pakistani in need, regardless of background or
                circumstance, and to developing innovative solutions that address the evolving
                challenges faced by our communities.
              </p>
              <p>
                We remain focused on building a future where compassion meets action, and where every
                contribution helps transform lives. I encourage you to continue being part of this
                journey with us as we work together to create a more inclusive, empowered, and
                resilient Pakistan.
              </p>
              <p className="pt-2 font-semibold text-pdm-blue">
                With dedication and purpose,<br />
                CEO<br />
                Pak Development Mission (PDM)
              </p>
            </div>
          </div>

          {/* ── Button — always at the bottom of the card ── */}
          <div className="px-8 md:px-12 pb-8 pt-4">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-pdm-blue font-bold px-6 py-2 border-2 border-pdm-blue rounded-full hover:bg-pdm-blue hover:text-white transition-colors focus:outline-none"
            >
              {isExpanded ? "See Less" : "See More"}
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
