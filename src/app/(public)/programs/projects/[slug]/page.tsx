import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Calendar, Handshake, MapPin, Target } from "lucide-react";
import { getProject, getProjects } from "@/lib/content";
import { GalleryGrid } from "@/components/gallery-grid";
import { ProjectCard } from "@/components/cards";
import { Img, Paragraphs } from "@/components/ui";

export async function generateMetadata(props: PageProps<"/programs/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = await getProject(slug);
  return project ? { title: `${project.title} | Pak Development Mission`, description: project.summary } : {};
}

export default async function ProjectPage(props: PageProps<"/programs/projects/[slug]">) {
  const { slug } = await props.params;
  const project = await getProject(slug);
  if (!project) notFound();
  const others = (await getProjects()).filter((p) => p.slug !== project.slug).slice(0, 3);
  const photos = project.gallery.map((image, i) => ({ id: i + 1, image, caption: "" }));
  const facts = [
    { icon: MapPin, label: "Location", value: project.location },
    { icon: Calendar, label: "Period", value: project.period },
    { icon: Handshake, label: "Partners", value: project.partners },
    { icon: BookOpen, label: "Source", value: project.source },
  ].filter((f) => f.value);

  return (
    <div>
      <section className="relative bg-pdm-blue text-white">
        {project.image && (
          <div className="absolute inset-0">
            <Img src={project.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          </div>
        )}
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <Link href="/programs/projects" className="inline-flex items-center gap-1 text-sm text-blue-100 hover:text-white mb-6">
            <ArrowLeft size={16} /> All projects
          </Link>
          {project.program_area && <p className="text-pdm-green font-semibold uppercase tracking-widest text-sm mb-2">{project.program_area}</p>}
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">{project.title}</h1>
          {project.summary && <p className="text-xl text-blue-100 max-w-3xl">{project.summary}</p>}
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div>
            {project.image && (
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-sm mb-8 bg-gray-100">
                <Img src={project.image} alt={project.title} fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
              </div>
            )}
            <Paragraphs text={project.body} className="text-gray-700 text-lg leading-relaxed mb-5" />
            {project.outcome && (
              <div className="mt-8 bg-pdm-green/10 border-l-4 border-pdm-green rounded-r-2xl p-6">
                <p className="flex items-center gap-2 font-bold text-pdm-dark mb-2">
                  <Target size={20} className="text-pdm-green" /> Result
                </p>
                <p className="text-gray-700 leading-relaxed">{project.outcome}</p>
              </div>
            )}
          </div>
          <aside className="space-y-6">
            {facts.length > 0 && (
              <dl className="bg-pdm-light rounded-2xl p-6 space-y-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex gap-3">
                    <f.icon size={20} className="text-pdm-green flex-shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-gray-500">{f.label}</dt>
                      <dd className="text-sm font-medium text-pdm-dark">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            )}
            <div className="bg-pdm-blue text-white rounded-2xl p-6 text-center">
              <h2 className="font-bold text-xl mb-2">Support work like this</h2>
              <p className="text-blue-100 text-sm mb-5">Your donation helps PDM reach more families.</p>
              <Link href="/donate" className="inline-block bg-pdm-green hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition shadow">
                Donate now
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="pb-14 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-pdm-blue mb-6">Photos</h2>
            <GalleryGrid items={photos} />
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="py-14 bg-pdm-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-pdm-blue mb-8 text-center">More projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
