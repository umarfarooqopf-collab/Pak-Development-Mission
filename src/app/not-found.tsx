import Link from "next/link";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = { title: "Page not found | Pak Development Mission" };

export default function NotFound() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center bg-pdm-light px-4 py-24">
        <div className="text-center max-w-xl">
          <p className="text-7xl md:text-8xl font-extrabold text-pdm-green mb-4">404</p>
          <h1 className="text-3xl md:text-4xl font-bold text-pdm-blue mb-4">Page not found</h1>
          <p className="text-gray-600 text-lg mb-8">The page you are looking for may have moved or no longer exists.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="px-6 py-3 bg-pdm-green text-white rounded-md font-bold hover:bg-green-600 transition shadow">
              Go to the homepage
            </Link>
            <Link href="/contact" className="px-6 py-3 bg-white text-pdm-blue border border-pdm-blue rounded-md font-bold hover:bg-pdm-blue hover:text-white transition">
              Contact us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
