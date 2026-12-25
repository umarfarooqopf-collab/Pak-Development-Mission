import { Metadata } from "next";
import Link from "next/link";
import { getNews } from "@/lib/content";
import { formatDate } from "@/components/ui";

export const metadata: Metadata = {
  title: "Events | Pak Development Mission",
  description: "Upcoming and past events organized by Pak Development Mission across Pakistan.",
};

const typeColors: Record<string, string> = {
  Upcoming: "bg-green-100 text-green-700",
  Past: "bg-gray-100 text-gray-600",
};

export default async function EventsPage() {
  // Events are managed in the admin panel (News & publications → type "Event").
  const events = await getNews("event");
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.published_at && e.published_at >= today).reverse();
  const past = events.filter((e) => !e.published_at || e.published_at < today);

  const list = (items: typeof events, type: "Upcoming" | "Past") => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((event) => (
        <div key={event.id} className={`${type === "Upcoming" ? "bg-pdm-light" : "bg-white"} rounded-2xl border border-gray-100 p-6 hover:shadow-sm transition`}>
          <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${typeColors[type]}`}>{type}</span>
            {event.published_at && <span className="text-xs text-gray-500">{formatDate(event.published_at)}</span>}
          </div>
          <h3 className="text-lg font-bold text-pdm-dark mb-2">
            <Link href={`/publications/${event.slug}`} className="hover:text-pdm-blue">{event.title}</Link>
          </h3>
          <p className="text-gray-600 text-sm mb-3 leading-relaxed">{event.summary}</p>
          {event.location && <p className={`${type === "Upcoming" ? "text-pdm-green" : "text-gray-400"} text-sm font-medium`}>📍 {event.location}</p>}
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <section className="bg-pdm-blue text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Events</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Stay updated on upcoming events and see the impact of our past programs.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {events.length === 0 && (
            <div className="text-center bg-pdm-light rounded-2xl p-10">
              <p className="text-gray-600 mb-4">There are no events to show right now. Follow our latest work in Publications.</p>
              <Link href="/publications" className="inline-block bg-pdm-green text-white px-6 py-3 rounded-md font-bold hover:bg-green-600 transition">
                See publications
              </Link>
            </div>
          )}
          {upcoming.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-pdm-blue mb-6">Upcoming Events</h2>
              {list(upcoming, "Upcoming")}
            </div>
          )}
          {past.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-pdm-blue mb-6">Past Events</h2>
              {list(past, "Past")}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
