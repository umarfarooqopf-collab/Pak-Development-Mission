import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Download, MapPin } from "lucide-react";
import { getNewsPost } from "@/lib/content";
import { Img, Paragraphs, formatDate } from "@/components/ui";

export async function generateMetadata(props: PageProps<"/publications/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getNewsPost(slug);
  return post ? { title: `${post.title} | Pak Development Mission`, description: post.summary } : {};
}

export default async function PublicationPage(props: PageProps<"/publications/[slug]">) {
  const { slug } = await props.params;
  const post = await getNewsPost(slug);
  if (!post) notFound();

  return (
    <div>
      <section className="bg-pdm-blue text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href={post.kind === "event" ? "/events" : "/publications"} className="inline-flex items-center gap-1 text-sm text-blue-100 hover:text-white mb-6">
            <ArrowLeft size={16} /> Back to {post.kind === "event" ? "events" : "publications"}
          </Link>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{post.title}</h1>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-blue-100 text-sm">
            {post.published_at && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={16} /> {formatDate(post.published_at)}
              </span>
            )}
            {post.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={16} /> {post.location}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid gap-10 ${post.image ? "md:grid-cols-[18rem_1fr]" : ""}`}>
            {post.image && (
              <div className="relative w-full max-w-xs mx-auto md:mx-0 aspect-[3/4] rounded-2xl overflow-hidden shadow-md border border-gray-100 bg-pdm-light">
                <Img src={post.image} alt="" fill sizes="300px" className="object-cover object-top" priority />
              </div>
            )}
            <div>
              {post.summary && <p className="text-xl text-gray-700 leading-relaxed mb-6">{post.summary}</p>}
              {post.body && <Paragraphs text={post.body} className="text-gray-600 leading-relaxed mb-4" />}
              {post.file_url && (
                <a
                  href={post.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 bg-pdm-green hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition shadow"
                >
                  <Download size={18} /> Download PDF
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
