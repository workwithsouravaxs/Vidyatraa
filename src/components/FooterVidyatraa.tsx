'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Mail, Send, CheckCircle2, ArrowRight } from 'lucide-react';

const TOP_STATES = [
  'Telangana',
  'Andhra Pradesh',
  'Maharashtra',
  'Karnataka',
  'Tamil Nadu',
  'Delhi',
  'Uttar Pradesh',
  'West Bengal',
  'Gujarat',
  'Rajasthan',
  'Bihar',
  'Kerala',
];

export default function Footer() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <footer className="relative bg-[#0a4229] text-white pt-16 pb-8 mt-auto overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/15">
          {/* Column 1: Brand & Contact Info */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white bg-white shadow-lg shrink-0">
                <Image
                  src="/footer_logo.jpeg"
                  alt="Vidyatraa Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-2xl font-extrabold font-poppins tracking-tight text-white">
                  Vidya<span className="text-[#f9a03c]">traa</span>
                </span>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#d4f5e3]">
                  Student Success Ecosystem
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#d4f5e3]/90 leading-relaxed max-w-sm">
              Empowering Indian students with free Class 10 board prep, manually verified scholarships, and real-world micro-internships.
            </p>

            <div className="space-y-2.5 text-sm text-white">
              <a
                href="mailto:workwithsouravaxs@gmail.com"
                className="inline-flex items-center gap-2.5 hover:text-[#f9a03c] transition-colors font-semibold break-all"
              >
                <span className="w-8 h-8 rounded-full border border-white/35 bg-white/10 flex items-center justify-center shrink-0">
                  <Mail size={14} />
                </span>
                <span>workwithsouravaxs@gmail.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-[#d4f5e3]">
                <span className="w-8 h-8 rounded-full border border-white/35 bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={14} />
                </span>
                <span>Serving Students Across India</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold font-poppins uppercase tracking-wider text-[#f9a03c] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'Courses & Prep', href: '/courses' },
                { label: 'Find Scholarships', href: '/search' },
                { label: 'Eligibility Check', href: '/eligibility' },
                { label: 'Micro-Internships', href: '/internships' },
                { label: 'Mock Tests', href: '/mock-tests' },
                { label: 'Contact Support', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 hover:text-[#f9a03c] hover:translate-x-1 inline-flex items-center gap-1.5 transition-all"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f9a03c]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Scholarships by State */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold font-poppins uppercase tracking-wider text-[#f9a03c] mb-4">
              Scholarships by State
            </h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-sm">
              {TOP_STATES.map((state) => (
                <Link
                  key={state}
                  href={`/search?state=${encodeURIComponent(state)}`}
                  className="text-white/85 hover:text-[#f9a03c] transition-colors truncate"
                >
                  {state}
                </Link>
              ))}
            </div>
            <Link
              href="/search"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#f9a03c] hover:text-white transition-colors"
            >
              <span>Explore All Regions</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Column 4: Footer Enquiry Form */}
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="rounded-2xl bg-white text-[#173321] p-5 shadow-2xl">
              <h3 className="text-base font-extrabold font-poppins text-[#0f5d3b] mb-1">
                Enquiry Form
              </h3>
              <p className="text-xs text-[#5c6f61] mb-4">
                Have a scholarship or board prep query? Send us a quick note.
              </p>

              {submitted ? (
                <div className="py-6 text-center space-y-2.5 animate-[fadeInUp_0.3s_ease]">
                  <div className="w-11 h-11 rounded-full bg-[#d4f5e3] text-[#0f5d3b] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={24} />
                  </div>
                  <h4 className="text-base font-extrabold font-poppins text-[#0f5d3b]">
                    Thank you!
                  </h4>
                  <p className="text-xs text-[#5c6f61]">
                    Your enquiry has been received. Our team will reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-bold text-[#014f8d] hover:underline cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbe5df] text-xs font-medium text-[#173321] placeholder:text-slate-400 focus:outline-none focus:border-[#0f5d3b]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Email or Phone"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#dbe5df] text-xs font-medium text-[#173321] placeholder:text-slate-400 focus:outline-none focus:border-[#0f5d3b]"
                  />
                  <textarea
                    rows={2}
                    placeholder="Your Question (optional)"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#dbe5df] text-xs font-medium text-[#173321] placeholder:text-slate-400 focus:outline-none focus:border-[#0f5d3b] resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-xs font-extrabold uppercase tracking-wider shadow-md transition-all cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <Send size={13} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-[#d4f5e3]/85">
          <p>© {new Date().getFullYear()} Vidyatraa. Empowering Indian Students.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#f9a03c] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#f9a03c] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
