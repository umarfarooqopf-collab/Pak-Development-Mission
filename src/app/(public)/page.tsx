import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  Eye,
  FileText,
  HeartHandshake,
  HeartPulse,
  LifeBuoy,
  Quote,
  ShieldCheck,
  Sprout,
  Target,
  Truck,
  Users,
} from "lucide-react";
import CeoMessage from "@/components/ceo-message";
import HeroSlider from "@/components/hero-slider";
import { BankDetails, FaqList, NewsCard, PartnerLogos, ProjectCard, TeamCard } from "@/components/cards";
import { GalleryGrid } from "@/components/gallery-grid";
import { Img, Paragraphs, SectionHeading } from "@/components/ui";
import { getGallery, getNews, getProjects, getSiteContent, getTeam } from "@/lib/content";
import { programAreas } from "@/lib/programs";

const programIcons = {
  "health-for-all": HeartPulse,
  education: BookOpen,
  "livelihood-community-development": Sprout,
  "women-empowerment": Users,
  "emergency-relief": LifeBuoy,
} as const;

const stepIcons = [BadgeCheck, ShieldCheck, Truck, FileText];

export default async function Home() {
  const [content, projects, team, news, gallery] = await Promise.all([
    getSiteContent(),
    getProjects(),
    getTeam(),
    getNews(),
    getGallery(),
  ]);
  const { about, mission, impact, stories, donations, faq, partners } = content;
  const [featured, ...moreProjects] = projects;
  const latestNews = news.filter((n) => n.kind !== "event").slice(0, 3);

  return (
    <div>
      <HeroSlider />

      {/* Who we are */}
      {about.text && (
        <section className="py-16 md:py-20 bg-white" aria-labelledby="about-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:gap-16 lg:grid-cols-2 items-center">
            {about.image && (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gray-100">
                <Img src={about.image} alt="Pak Development Mission team and community members" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            )}
            <div>
              <SectionHeading id="about-heading" eyebrow="About PDM" title={about.heading} center={false} />
              <div className="-mt-4">
                <Paragraphs text={about.text} className="text-gray-700 text-lg leading-relaxed mb-4" />
              </div>
              <Link href="/about" className="mt-2 inline-flex items-center font-bold text-pdm-green hover:text-pdm-blue transition-colors">
                Learn more about us <ArrowRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CEO Message Section */}
      <CeoMessage />

      {/* Vision, mission and values */}
      {(mission.vision || mission.mission) && (
        <section className="py-16 md:py-20 bg-white" aria-labelledby="mission-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="mission-heading" eyebrow="What drives us" title="Our vision & mission" />
            <div className="grid gap-6 md:grid-cols-2">
              {mission.vision && (
                <div className="bg-pdm-blue text-white rounded-2xl p-8 shadow-sm">
                  <Eye className="text-pdm-green mb-4" size={36} />
                  <h3 className="text-2xl font-bold mb-3">Vision</h3>
                  <p className="text-blue-100 text-lg leading-relaxed">{mission.vision}</p>
                </div>
              )}
              {mission.mission && (
                <div className="bg-pdm-light rounded-2xl p-8 border border-gray-100 shadow-sm">
                  <Target className="text-pdm-green mb-4" size={36} />
                  <h3 className="text-2xl font-bold text-pdm-blue mb-3">Mission</h3>
                  <p className="text-gray-700 text-lg leading-relaxed">{mission.mission}</p>
                </div>
              )}
            </div>
            {mission.values.length > 0 && (
              <div className="mt-10 text-center">
                <h3 className="text-lg font-bold text-pdm-dark mb-4">Our core values</h3>
                <ul className="flex flex-wrap justify-center gap-3">
                  {mission.values.map((v) => (
                    <li key={v} className="px-4 py-2 rounded-full bg-pdm-green/10 text-pdm-dark font-medium text-sm border border-pdm-green/30">
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Impact numbers */}
      {impact.stats.length > 0 && (
        <section className="py-16 bg-pdm-blue text-white" aria-labelledby="impact-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="impact-heading" eyebrow="Our impact" title="Impact in numbers" intro={impact.intro} light />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {impact.stats.map((s) => (
                <li key={s.label} className="bg-white/10 rounded-2xl p-6 text-center border border-white/10">
                  <span className="block text-4xl md:text-5xl font-extrabold text-pdm-green">{s.value}</span>
                  <span className="block mt-3 text-blue-50 leading-snug">{s.label}</span>
                  {s.source && <span className="block mt-2 text-xs text-blue-200/80">{s.source}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Program areas */}
      <section className="py-16 md:py-20 bg-pdm-light" aria-labelledby="programs-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading id="programs-heading" eyebrow="What we do" title="Our program areas" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {programAreas.map((p) => {
              const Icon = programIcons[p.slug];
              return (
                <Link
                  key={p.slug}
                  href={`/programs/${p.slug}`}
                  className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-pdm-green transition flex flex-col"
                >
                  <span className="w-14 h-14 rounded-2xl bg-pdm-green/10 text-pdm-green flex items-center justify-center mb-4 group-hover:bg-pdm-green group-hover:text-white transition-colors">
                    <Icon size={28} />
                  </span>
                  <h3 className="font-bold text-pdm-dark group-hover:text-pdm-blue mb-2">{p.name}</h3>
                  <p className="text-sm text-gray-500 flex-grow">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center text-sm font-semibold text-pdm-green">
                    Explore <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects */}
      {featured && (
        <section className="py-16 md:py-20 bg-white" aria-labelledby="projects-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="projects-heading" eyebrow="Our work" title="Projects on the ground" />
            <Link
              href={`/programs/projects/${featured.slug}`}
              className="group grid lg:grid-cols-2 bg-pdm-light rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition mb-8"
            >
              <div className="relative h-64 sm:h-80 lg:h-auto lg:min-h-[26rem] bg-gray-100 overflow-hidden">
                {featured.image && (
                  <Img src={featured.image} alt={featured.title} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                )}
              </div>
              <div className="p-8 md:p-10 flex flex-col justify-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-pdm-green mb-2">Featured project</p>
                <h3 className="text-2xl md:text-3xl font-bold text-pdm-blue mb-2">{featured.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{[featured.location, featured.period].filter(Boolean).join(" · ")}</p>
                <p className="text-gray-700 text-lg leading-relaxed mb-5">{featured.summary}</p>
                {featured.outcome && (
                  <div className="bg-white border-l-4 border-pdm-green rounded-r-xl p-4 mb-6">
                    <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Result</p>
                    <p className="text-pdm-dark font-medium">{featured.outcome}</p>
                  </div>
                )}
                <span className="inline-flex items-center font-bold text-pdm-green">
                  Read the full story <ArrowRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
            {moreProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {moreProjects.slice(0, 3).map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>
            )}
            <div className="mt-10 text-center">
              <Link href="/programs/projects" className="inline-flex items-center px-8 py-3 bg-pdm-blue text-white rounded-md font-bold hover:bg-pdm-blue/90 transition shadow">
                View all projects <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Success stories */}
      {stories.items.length > 0 && (
        <section className="py-16 md:py-20 bg-pdm-light" aria-labelledby="stories-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="stories-heading" eyebrow="Stories of change" title="Success stories" intro={stories.intro} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stories.items.map((s) => (
                <article key={s.title} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
                  {s.image && (
                    <div className="relative h-48 bg-gray-100">
                      <Img src={s.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <div className="p-6 flex flex-col flex-grow">
                    <Quote className="text-pdm-green mb-3" size={28} aria-hidden="true" />
                    <h3 className="text-lg font-bold text-pdm-blue mb-2">{s.title}</h3>
                    <p className="text-gray-600 leading-relaxed flex-grow">{s.text}</p>
                    {s.source && <p className="mt-4 text-xs text-gray-400">Source: {s.source}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* How donations are used */}
      {donations.steps.length > 0 && (
        <section className="py-16 md:py-20 bg-white" aria-labelledby="donations-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="donations-heading" eyebrow="Transparency" title="How your donation is used" intro={donations.intro} />
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {donations.steps.map((s, i) => {
                const Icon = stepIcons[i % stepIcons.length];
                return (
                  <li key={s.title} className="relative bg-pdm-light rounded-2xl p-6 border border-gray-100">
                    <span className="absolute top-5 right-5 text-5xl font-extrabold text-pdm-blue/10" aria-hidden="true">
                      {i + 1}
                    </span>
                    <Icon className="text-pdm-green mb-4" size={32} />
                    <h3 className="font-bold text-pdm-dark text-lg mb-2">{s.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{s.text}</p>
                  </li>
                );
              })}
            </ol>
            {donations.example && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center bg-pdm-green/10 border border-pdm-green/30 rounded-2xl p-6">
                <HeartHandshake className="text-pdm-green flex-shrink-0" size={32} />
                <p className="text-pdm-dark font-medium text-lg">
                  {donations.example}
                  {donations.exampleSource && <span className="block sm:inline text-sm text-gray-500 sm:ml-2">({donations.exampleSource})</span>}
                </p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Team */}
      {team.length > 0 && (
        <section className="py-16 md:py-20 bg-pdm-light/60" aria-labelledby="team-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="team-heading" eyebrow="The people behind PDM" title="Meet our team" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.slice(0, 3).map((m) => (
                <TeamCard key={m.id} member={m} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/team" className="inline-flex items-center font-bold text-pdm-green hover:text-pdm-blue transition-colors">
                See the whole team <ArrowRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Partners */}
      {partners.items.length > 0 && (
        <section className="py-16 md:py-20 bg-white" aria-labelledby="partners-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="partners-heading" eyebrow="Working together" title="Partners & networks" intro={partners.intro} />
            <PartnerLogos partners={partners.items} />
            <div className="mt-10 text-center">
              <Link href="/networking" className="inline-flex items-center font-bold text-pdm-green hover:text-pdm-blue transition-colors">
                About our partnerships <ArrowRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* News & publications */}
      {latestNews.length > 0 && (
        <section className="py-16 md:py-20 bg-pdm-light" aria-labelledby="news-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="news-heading" eyebrow="Stay informed" title="News & publications" />
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${latestNews.length > 2 ? "lg:grid-cols-3" : "max-w-4xl mx-auto"}`}>
              {latestNews.map((post) => (
                <NewsCard key={post.id} post={post} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/publications" className="inline-flex items-center font-bold text-pdm-green hover:text-pdm-blue transition-colors">
                All publications <ArrowRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="py-16 md:py-20 bg-white" aria-labelledby="gallery-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="gallery-heading" eyebrow="In pictures" title="Gallery" />
            <GalleryGrid items={gallery} variant="mosaic" />
            <div className="mt-10 text-center">
              <Link href="/gallery" className="inline-flex items-center font-bold text-pdm-green hover:text-pdm-blue transition-colors">
                View the full gallery <ArrowRight size={18} className="ml-1" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faq.items.length > 0 && (
        <section className="py-16 md:py-20 bg-pdm-light" aria-labelledby="faq-heading">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading id="faq-heading" eyebrow="Questions" title="Frequently asked questions" />
            <FaqList items={faq.items} />
          </div>
        </section>
      )}

      {/* Call to action: donate, volunteer or get in touch */}
      <section className="bg-pdm-blue text-white py-16 md:py-20" aria-labelledby="donate-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="donate-heading" className="text-3xl md:text-4xl font-bold mb-4">
              Ready to make a difference?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">Donate, volunteer or get in touch. Every contribution helps PDM reach more families.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
              <h3 className="flex items-center gap-2 text-xl font-bold mb-4">
                <Building2 className="text-pdm-green" size={24} /> Donate by bank transfer
              </h3>
              <BankDetails bank={donations} dark />
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/donate" className="inline-flex items-center px-6 py-3 bg-pdm-green text-white rounded-md font-bold hover:bg-green-600 transition shadow">
                  Donate now <ArrowRight className="ml-2" size={18} />
                </Link>
                {donations.pledgeUrl && (
                  <a
                    href={donations.pledgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-white text-pdm-blue rounded-md font-bold hover:bg-gray-100 transition shadow"
                  >
                    Fill the pledge form
                  </a>
                )}
              </div>
              <p className="mt-3 text-sm text-blue-200">After your transfer, please fill the pledge form so the team can acknowledge your gift.</p>
            </div>
            <div className="flex flex-col gap-6">
              <div className="bg-pdm-green rounded-2xl p-6 md:p-8 flex-grow">
                <Users size={32} className="mb-3" />
                <h3 className="text-xl font-bold mb-2">Become a volunteer</h3>
                <p className="text-green-50 mb-5">Give your time and skills to communities across Khyber Pakhtunkhwa.</p>
                <Link href="/volunteer" className="inline-flex items-center px-6 py-3 bg-white text-pdm-blue rounded-md font-bold hover:bg-gray-100 transition shadow">
                  Join us <ArrowRight className="ml-2" size={18} />
                </Link>
              </div>
              <Link href="/contact" className="inline-flex items-center justify-center px-8 py-3 bg-white text-pdm-blue rounded-md font-bold hover:bg-gray-100 transition shadow">
                Contact Us Today
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
