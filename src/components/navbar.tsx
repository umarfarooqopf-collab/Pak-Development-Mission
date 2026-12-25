"use client";

import Link from "next/link";
import { useState } from "react";

const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const LinkedinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>;
const CloseIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>;

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">

          {/* Mobile Menu Button (Left Side) */}
          <div className="flex items-center lg:hidden flex-1">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-gray-500 hover:text-pdm-green focus:outline-none p-2"
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </div>

          {/* Logo - Centered on Mobile, Left on Desktop */}
          <div className="flex-1 flex justify-center lg:justify-start items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <img
                src="/logos/pdm.png"
                alt="PDM Logo"
                className="h-10 md:h-14 lg:h-16 w-auto object-contain transition-all duration-300"
              />
            </Link>
          </div>

          {/* Empty Space for Mobile Right Side to Keep Logo Centered */}
          <div className="flex-1 lg:hidden"></div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-5 xl:space-x-8">
            <Link href="/" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">Home</Link>
            <Link href="/about" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">About</Link>

            <div className="relative group flex items-center h-full py-6">
              <Link href="/programs" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">
                Program Areas
                <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </Link>
              <div className="absolute top-full left-0 hidden group-hover:block z-[9999]">
                <div className="w-72 bg-white shadow-xl rounded-md border border-gray-100 py-2 flex flex-col mt-1">
                  <Link href="/programs/projects" className="px-4 py-3 text-sm text-gray-700 hover:bg-pdm-light hover:text-pdm-green transition-colors">Projects</Link>
                  <Link href="/programs/health-for-all" className="px-4 py-3 text-sm text-gray-700 hover:bg-pdm-light hover:text-pdm-green transition-colors">Health for All</Link>
                  <Link href="/programs/education" className="px-4 py-3 text-sm text-gray-700 hover:bg-pdm-light hover:text-pdm-green transition-colors">Education</Link>
                  <Link href="/programs/livelihood-community-development" className="px-4 py-3 text-sm text-gray-700 hover:bg-pdm-light hover:text-pdm-green transition-colors">Livelihood & Community Development</Link>
                  <Link href="/programs/women-empowerment" className="px-4 py-3 text-sm text-gray-700 hover:bg-pdm-light hover:text-pdm-green transition-colors">Women & youth Empowerment</Link>
                  <Link href="/programs/emergency-relief" className="px-4 py-3 text-sm text-gray-700 hover:bg-pdm-light hover:text-pdm-green transition-colors">Emergency Relief</Link>
                </div>
              </div>
            </div>

            <Link href="/volunteer" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">Volunteer</Link>
            <Link href="/team" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">Team</Link>
            <Link href="/networking" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">Networking</Link>
            <Link href="/publications" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">Publications</Link>
            <Link href="/contact" className="border-transparent text-gray-600 hover:text-pdm-blue inline-flex items-center whitespace-nowrap px-1 pt-1 border-b-2 hover:border-pdm-blue text-sm font-medium transition-colors">Contact</Link>
          </div>

          <div className="hidden lg:flex lg:items-center space-x-6 ml-5 xl:ml-8">
            <div className="hidden xl:flex items-center space-x-4 text-pdm-green border-l border-gray-200 pl-6 xl:pl-8">
              <a href="https://www.facebook.com/PDM.org" target="_blank" rel="noreferrer" className="hover:text-pdm-blue transition-colors"><FacebookIcon /></a>
              <a href="https://x.com/shah_zertashia" target="_blank" rel="noreferrer" className="hover:text-pdm-blue transition-colors"><TwitterIcon /></a>
              <a href="https://www.instagram.com/pak.developmentmission?igsh=MTEwY2pqc3RuZnoxbw%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-pdm-blue transition-colors"><InstagramIcon /></a>
              <a href="https://www.linkedin.com/company/dmpak/about/?viewAsMember=true" target="_blank" rel="noreferrer" className="hover:text-pdm-blue transition-colors"><LinkedinIcon /></a>
            </div>
            <Link href="/donate" className="whitespace-nowrap bg-pdm-green text-white px-5 xl:px-6 py-2.5 rounded-md font-bold hover:bg-green-600 transition-all shadow-md hover:shadow-lg">
              Donate Now
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 left-0 w-80 max-w-[85vw] bg-white shadow-2xl z-50 lg:hidden transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} overflow-y-auto`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-8 border-b pb-4">
            <img src="/logos/pdm.png" alt="PDM Logo" className="h-10 w-auto object-contain" />
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-500 hover:text-red-500 focus:outline-none p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="flex flex-col space-y-4 flex-grow">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">Home</Link>
            <Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">About</Link>

            <div className="flex flex-col">
              <button
                onClick={() => setIsProgramsOpen(!isProgramsOpen)}
                className="flex justify-between items-center text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1 w-full text-left"
              >
                <span>Program Areas</span>
                <svg className={`h-5 w-5 transform transition-transform ${isProgramsOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>

              <div className={`overflow-hidden transition-all duration-300 ${isProgramsOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                <div className="flex flex-col pl-6 space-y-3 border-l-2 border-gray-100 ml-4 py-2">
                  <Link href="/programs/projects" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-pdm-green">Projects</Link>
                  <Link href="/programs/health-for-all" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-pdm-green">Health for All</Link>
                  <Link href="/programs/education" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-pdm-green">Education</Link>
                  <Link href="/programs/livelihood-community-development" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-pdm-green">Livelihood Dev.</Link>
                  <Link href="/programs/women-empowerment" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-pdm-green">Women & youth Empowerment</Link>
                  <Link href="/programs/emergency-relief" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-pdm-green">Emergency Relief</Link>
                </div>
              </div>
            </div>

            <Link href="/volunteer" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">Volunteer</Link>
            <Link href="/team" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">Team</Link>
            <Link href="/networking" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">Networking</Link>
            <Link href="/publications" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">Publications</Link>
            <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-gray-800 hover:text-pdm-blue px-2 py-1">Contact</Link>
          </div>

          <div className="mt-8 pt-8 border-t">
            <Link
              href="/donate"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full block text-center bg-pdm-green text-white px-6 py-3 rounded-md font-bold hover:bg-green-600 transition shadow-md"
            >
              Donate Now
            </Link>
            <div className="flex justify-center space-x-6 mt-6 text-pdm-green">
              <a href="https://www.facebook.com/PDM.org" target="_blank" rel="noreferrer" className="hover:text-pdm-blue"><FacebookIcon /></a>
              <a href="https://x.com/shah_zertashia" target="_blank" rel="noreferrer" className="hover:text-pdm-blue"><TwitterIcon /></a>
              <a href="https://www.instagram.com/pak.developmentmission?igsh=MTEwY2pqc3RuZnoxbw%3D%3D&utm_source=qr" target="_blank" rel="noreferrer" className="hover:text-pdm-blue"><InstagramIcon /></a>
              <a href="https://www.linkedin.com/company/dmpak/about/?viewAsMember=true" target="_blank" rel="noreferrer" className="hover:text-pdm-blue"><LinkedinIcon /></a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

