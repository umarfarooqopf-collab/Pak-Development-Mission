import { Metadata } from "next";
import Link from "next/link";
import { NewsCard } from "@/components/cards";
import { Img, formatDate } from "@/components/ui";
import { getNews } from "@/lib/content";

export const metadata: Metadata = {
  title: "Publications | Pak Development Mission",
  description: "Annual reports, research papers, and official publications from Pak Development Mission.",
};

const categoryColors: Record<string, string> = {
  "Annual Report": "bg-blue-100 text-blue-700",
  "Research": "bg-purple-100 text-purple-700",
  "Relief Report": "bg-red-100 text-red-700",
  "Program Report": "bg-green-100 text-green-700",
};

export default async function PublicationsPage() {
  const all = await getNews();
  const publications = all.filter((p) => p.kind === "publication");
  const news = all.filter((p) => p.kind === "news");
  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Publications</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Annual reports, impact assessments, and official publications from Pak Development Mission.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {publications.map((pub) => (
              <Link
                key={pub.id}
                href={`/publications/${pub.slug}`}
                className="group block bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-pdm-blue/30 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="w-full md:w-72 lg:w-80 flex-shrink-0 rounded-xl overflow-hidden shadow-sm border border-gray-100 relative h-[200px]">
                    <Img
                      src={pub.image || "/logos/pdm.png"}
                      alt={`${pub.title} Cover`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </div>
                  <div className="flex-grow flex flex-col h-full justify-center">
                    <div className="flex flex-wrap gap-2 mb-3 items-center">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${categoryColors["Annual Report"]}`}>
                        Publication
                      </span>
                      <span className="text-xs text-gray-400">
                        {pub.published_at ? `Published: ${formatDate(pub.published_at)}` : ""}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-pdm-dark mb-3 group-hover:text-pdm-blue transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
                      {pub.summary}
                    </p>
                    <div className="mt-auto pt-2">
                      <span className="inline-flex items-center text-sm font-semibold text-pdm-blue bg-pdm-blue/5 px-4 py-2 rounded-lg group-hover:bg-pdm-blue group-hover:text-white transition-colors">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        {pub.file_url ? "View & download PDF" : "Read more"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {publications.length === 0 && <p className="text-center text-gray-500">No publications yet.</p>}
        </div>
      </section>

      {news.length > 0 && (
        <section className="py-16 bg-pdm-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-pdm-blue mb-10 text-center">News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {news.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
