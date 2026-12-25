import type { Metadata } from "next";
import { getGallery } from "@/lib/content";
import { GalleryGrid } from "@/components/gallery-grid";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Gallery | Pak Development Mission",
  description: "Photos from Pak Development Mission's projects and activities in Khyber Pakhtunkhwa.",
};

export default async function GalleryPage() {
  const items = await getGallery();
  return (
    <div>
      <PageHeader title="Gallery" intro="Moments from our projects, trainings and community work." />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {items.length ? <GalleryGrid items={items} /> : <p className="text-center text-gray-500">No photos yet.</p>}
        </div>
      </section>
    </div>
  );
}
