import Link from "next/link";
import { ArrowRight, Calendar, FileText, MapPin } from "lucide-react";
import type { NewsPost, Project, TeamMember } from "@/lib/content";
import type { Faq, Partner } from "@/lib/site-defaults";
import { CopyButton } from "./copy-button";
import { Img, Initials, formatDate } from "./ui";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/programs/projects/${project.slug}`}
      className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-pdm-green/40 transition-all"
    >
      <div className="relative h-52 bg-gray-100 overflow-hidden">
        {project.image ? (
          <Img
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <Initials name={project.title} className="text-4xl" />
        )}
        {project.program_area && (
          <span className="absolute top-3 left-3 bg-white/95 text-pdm-blue text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            {project.program_area}
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-pdm-dark group-hover:text-pdm-blue transition-colors mb-2">{project.title}</h3>
        {(project.location || project.period) && (
          <p className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
            <MapPin size={14} className="text-pdm-green flex-shrink-0" />
            {[project.location, project.period].filter(Boolean).join(" · ")}
          </p>
        )}
        <p className="text-gray-600 text-sm leading-relaxed flex-grow">{project.summary}</p>
        <span className="mt-5 inline-flex items-center text-sm font-semibold text-pdm-green">
          Read more <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}

export function TeamCard({ member, eager = false }: { member: TeamMember; eager?: boolean }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
      <div className="relative h-72 w-full bg-gray-100 overflow-hidden">
        {member.image ? (
          <Img
            src={member.image}
            alt={member.name}
            fill
            loading={eager ? "eager" : "lazy"}
            className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <Initials name={member.name} className="text-5xl" />
        )}
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-bold text-pdm-dark mb-1">{member.name}</h3>
        <p className="text-pdm-green font-semibold text-sm mb-3">{member.designation}</p>
        {member.bio && <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>}
      </div>
    </div>
  );
}

const KIND_LABELS: Record<NewsPost["kind"], string> = { news: "News", publication: "Publication", event: "Event" };

export function NewsCard({ post }: { post: NewsPost }) {
  const href = `/publications/${post.slug}`;
  return (
    <article className="relative group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all">
      <div className="relative h-48 bg-pdm-light overflow-hidden">
        {post.image ? (
          <Img
            src={post.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-pdm-blue/40">
            <FileText size={56} />
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
          <span className="font-semibold px-3 py-1 rounded-full bg-pdm-blue/10 text-pdm-blue">{KIND_LABELS[post.kind]}</span>
          {post.published_at && (
            <span className="inline-flex items-center gap-1 text-gray-400">
              <Calendar size={12} /> {formatDate(post.published_at)}
            </span>
          )}
        </div>
        <h3 className="text-lg font-bold text-pdm-dark group-hover:text-pdm-blue transition-colors mb-2">
          <Link href={href} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed flex-grow">{post.summary}</p>
        <span className="mt-4 inline-flex items-center text-sm font-semibold text-pdm-green">
          {post.file_url ? "View report" : "Read more"} <ArrowRight size={16} className="ml-1" />
        </span>
      </div>
    </article>
  );
}

export function PartnerLogos({ partners }: { partners: Partner[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {partners.map((p) => (
        <li
          key={p.name}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col items-center text-center hover:shadow-md hover:border-pdm-green/40 transition"
        >
          <div className="relative h-20 w-full mb-3">
            {p.logo ? (
              <Img src={p.logo} alt={`${p.name} logo`} fill sizes="200px" className="object-contain" />
            ) : (
              <Initials name={p.name} className="text-2xl rounded-xl" />
            )}
          </div>
          <p className="text-sm font-semibold text-pdm-dark leading-snug">{p.name}</p>
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <details key={i} className="group bg-white rounded-2xl border border-gray-100 shadow-sm open:shadow-md open:border-pdm-green/40 transition">
          <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 md:p-6 font-semibold text-pdm-dark [&::-webkit-details-marker]:hidden">
            {f.question}
            <span className="flex-shrink-0 w-8 h-8 rounded-full bg-pdm-light text-pdm-green flex items-center justify-center text-xl leading-none group-open:rotate-45 transition-transform" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="px-5 md:px-6 pb-6 -mt-1 text-gray-600 leading-relaxed">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

type Bank = { bankName: string; accountTitle: string; iban: string; swift: string };

export function BankDetails({ bank, dark = false }: { bank: Bank; dark?: boolean }) {
  const rows = [
    { label: "Bank", value: bank.bankName, copy: false },
    { label: "Account title", value: bank.accountTitle, copy: false },
    { label: "IBAN", value: bank.iban, copy: true },
    { label: "SWIFT", value: bank.swift, copy: true },
  ].filter((r) => r.value);
  if (!rows.length) return null;
  return (
    <dl className={`rounded-2xl divide-y ${dark ? "bg-white/10 divide-white/10" : "bg-pdm-light divide-gray-200"}`}>
      {rows.map((r) => (
        <div key={r.label} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3">
          <dt className={`text-sm ${dark ? "text-blue-100" : "text-gray-500"}`}>{r.label}</dt>
          <dd className={`flex items-center gap-3 font-semibold min-w-0 ${dark ? "text-white" : "text-pdm-dark"}`}>
            <span className={`break-all ${r.copy ? "font-mono text-sm sm:text-base" : ""}`}>{r.value}</span>
            {r.copy && <CopyButton value={r.value} label={r.label} dark={dark} />}
          </dd>
        </div>
      ))}
    </dl>
  );
}
