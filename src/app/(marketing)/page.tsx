'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Bell,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Award,
  Search,
  Briefcase,
  Flame,
  Trophy,
  Landmark,
  Quote,
  GraduationCap,
  ShieldCheck,
  Mail,
  MapPin,
  Users,
  ExternalLink,
} from 'lucide-react';

const LinkedinIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const InstagramIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const HERO_SLIDES = [
  {
    src: '/images/vidyatraa/akhila_with_kid.jpg',
    alt: 'Akhila engaging warmly with a school student during Vidyatraa outreach',
    imgClass: 'object-[center_35%]',
    badge: 'Unified Student Portal',
    titleLine1: 'Best Student Hub for',
    titleHighlight: 'Board Prep & Scholarships',
    subtitle: 'Class 10 Boards • AI Scholarship Matcher • Student Internships',
    audience: 'Grades VIII - XII & College Aspirants',
    ctaLabel: 'Explore Scholarships',
    ctaHref: '/search',
  },
  {
    src: '/images/vidyatraa/school_awards_group.jpg',
    alt: 'Vidyatraa team and teachers recognizing award-winning school students',
    imgClass: 'object-[center_65%]',
    badge: '100% Free Core Prep',
    titleLine1: 'Master Your Exams.',
    titleHighlight: 'Secure Your Future.',
    subtitle: 'Formula Sheets • Timed Mock Tests • 24/7 AI Doubt Solver',
    audience: 'CBSE, ICSE & State Board Students',
    ctaLabel: 'Start Learning',
    ctaHref: '/courses',
  },
  {
    src: '/images/vidyatraa/zphs_outdoor_activity.jpg',
    alt: 'Students participating in outdoor writing activity at Z.P. High School',
    imgClass: 'object-[center_72%]',
    badge: 'Hands-On Experience',
    titleLine1: 'Build Real Skills with',
    titleHighlight: 'Student Micro-Internships',
    subtitle: 'Verified Projects • Mentorship • Early Career Portfolios',
    audience: 'Open for Ambitious Young Learners Across India',
    ctaLabel: 'View Internships',
    ctaHref: '/internships',
  },
];

const MARQUEE_UPDATES = [
  { text: 'AI Scholarship Eligibility Matcher is Live — Check Your Match in Seconds', href: '/eligibility', urgent: true },
  { text: 'Class 10 Board Prep: Formula Sheets & Mock Tests Now Open (Free)', href: '/courses', urgent: true },
  { text: 'Student Micro-Internships Hiring for Digital, Coding & Writing Tracks', href: '/internships', urgent: false },
  { text: 'Verified State & National Scholarships Available Across India', href: '/search', urgent: false },
];

const WHY_CHOOSE_ITEMS = [
  { title: 'AI Scholarship Matching', desc: 'Instant personalized matching with verified state, national, and private grants.' },
  { title: 'Complete Class 10 Prep', desc: 'Chapter-wise notes, formula sheets, and board-pattern mock tests.' },
  { title: '100% Manually Audited', desc: 'Zero spam or expired links — every scholarship listing is verified.' },
  { title: '24/7 AI Doubt Solver', desc: 'Step-by-step friendly explanations for Maths, Science, and concepts.' },
  { title: 'Paid Micro-Internships', desc: 'Curated remote projects to build early portfolios and earn stipends.' },
  { title: 'Gamified Progress Tracker', desc: 'XP streaks, daily quizzes, and predictive board exam score analytics.' },
];

const LEADERSHIP_MEMBERS = [
  {
    name: 'Akhila Kondamadugu',
    img: '/akhila_kondamadugu.jpeg',
    initials: 'AK',
    linkedin: 'https://www.linkedin.com/in/akaakhila-/',
  },
  {
    name: 'Sourav Kumar',
    img: '/images/team/sourav.jpg',
    initials: 'SK',
    linkedin: 'https://www.linkedin.com/in/kumarsourav-/',
  },
  {
    name: 'Tejaswee G',
    img: '/images/team/tejaswee.jpg',
    initials: 'TG',
    linkedin: 'https://www.linkedin.com/in/tejaswee-gundu-16504a292/',
  },
  {
    name: 'Naveen M',
    img: '/images/team/naveen.jpg',
    initials: 'NM',
    linkedin: 'https://www.linkedin.com/in/myakala-naveen-0087212a1/',
  },
  {
    name: 'Balaji Girijala',
    img: '/images/team/balaji.jpg',
    initials: 'BG',
    linkedin: 'https://www.linkedin.com/in/balaji-girijala-b878aa32b/',
  },
];

const PLATFORM_FACILITIES = [
  {
    title: 'Study Notes & Formulas',
    desc: 'Structured chapter summaries & quick revision cards.',
    img: '/images/vidyatraa/school_corridor_students.jpg',
    imgAlt: 'Students seated in school corridor for Vidyatraa study session',
    href: '/resources',
    icon: BookOpen,
  },
  {
    title: 'AI Doubt Solver',
    desc: 'Instant step-by-step explanations whenever you get stuck.',
    img: '/images/vidyatraa/akhila_students.jpg',
    imgAlt: 'Akhila interacting with school students with a microphone',
    href: '/doubt-solver',
    icon: Sparkles,
  },
  {
    title: 'Board Mock Tests',
    desc: 'Real-time timed exam simulation with instant scoring.',
    img: '/images/vidyatraa/zphs_outdoor_activity.jpg',
    imgAlt: 'Students writing practice activities outdoors at Z.P. High School',
    href: '/mock-tests',
    icon: Award,
  },
  {
    title: 'Scholarship Hub',
    desc: 'Search & filter verified financial aid across every state.',
    img: '/images/vidyatraa/school_awards_group.jpg',
    imgAlt: 'Teachers and Vidyatraa team recognizing award-winning school students',
    href: '/search',
    icon: Search,
  },
  {
    title: 'Micro-Internships',
    desc: 'Hands-on student gigs with real mentorship & stipends.',
    img: '/images/vidyatraa/akhila_students.jpg',
    imgAlt: 'Vidyatraa mentor encouraging students in career communication',
    href: '/internships',
    icon: Briefcase,
  },
  {
    title: 'Daily XP Practice',
    desc: '20-question daily challenges to keep your streak alive.',
    img: '/images/vidyatraa/zphs_outdoor_activity.jpg',
    imgAlt: 'School students completing daily writing challenges outdoors',
    href: '/daily',
    icon: Flame,
  },
];

const CURRICULUM_TRACKS = [
  {
    title: 'Class 10 Board Excellence',
    badge: 'CBSE & State Boards',
    desc: 'Master Mathematics, Science, and Social Studies with curated formula sheets, practice papers, and predictive score tracking.',
    href: '/courses',
    cta: 'Explore Prep',
    img: '/images/vidyatraa/zphs_outdoor_activity.jpg',
    imgAlt: 'Students participating in writing exercises at Z.P. High School',
  },
  {
    title: 'Verified Scholarship Discovery',
    badge: 'All-India Coverage',
    desc: 'Match automatically with Pre-Matric, Post-Matric, EWS, and merit-based scholarships tailored to your academic profile.',
    href: '/eligibility',
    cta: 'Check Eligibility',
    img: '/images/vidyatraa/school_awards_group.jpg',
    imgAlt: 'Award-winning school students recognized with trophies and certificates',
  },
  {
    title: 'Micro-Internships & Career Lanes',
    badge: 'Skill Building',
    desc: 'Explore career roadmaps from engineering to entrepreneurship and join beginner-friendly remote student projects.',
    href: '/internships',
    cta: 'Browse Internships',
    img: '/images/vidyatraa/akhila_students.jpg',
    imgAlt: 'Akhila mentoring students on communication and confidence',
  },
];

const TESTIMONIALS = [
  {
    quote: 'Vidyatraa Prep completely changed how I revised for my Class 10 boards. The mistake log and formulas kept me focused, and I scored 94% in my CBSE exams. Now I use the Vidyatraa portal for college scholarships!',
    author: 'Aditya Verma',
    meta: 'Class 10 Student • CBSE (94%)',
    initials: 'AV',
  },
  {
    quote: 'Finding verified scholarships used to be a nightmare of broken links. Vidyatraa’s eligibility checker scanned our details and matched us with real government schemes in seconds. Real financial relief for our family.',
    author: 'Radha Reddy',
    meta: 'Parent of Varsha • Telangana SSC',
    initials: 'RR',
  },
  {
    quote: 'Vidyatraa is exactly what students need. The platform guides you from secondary board preparation straight to college financing, micro-projects, and career opportunities on a single clean dashboard.',
    author: 'Sneha Nair',
    meta: 'First-Gen Learner • Science Stream',
    initials: 'SN',
  },
  {
    quote: 'The daily 20-question practice streak and timed mock tests removed my exam fear. Having scholarships and revision notes in one place saves hours every week.',
    author: 'Rohan Kulkarni',
    meta: 'Class 10 Aspirant • Maharashtra Board',
    initials: 'RK',
  },
];

const FAQS = [
  {
    q: 'What is the relationship between Vidyatraa and Vidyatraa Prep?',
    a: 'Vidyatraa is the unified student-success platform. Vidyatraa Prep is our interactive learning wing dedicated to Class 10 board exam preparation, while the Vidyatraa Scholarship Hub helps you discover, verify, and apply for financial aid.',
  },
  {
    q: 'How does the Predictive Board Score work?',
    a: 'As you complete study notes, take mock tests, and solve daily challenges, Vidyatraa tracks your accuracy, speed, and error logs to estimate your board exam readiness and highlight focus chapters.',
  },
  {
    q: 'Are the scholarships listed verified and up-to-date?',
    a: 'Yes! Every listing undergoes manual verification checks against state registries, national scholarship portals, and private foundations so you never waste time on expired or fake links.',
  },
  {
    q: 'Are the micro-internships suitable for school students?',
    a: 'Yes, all internships and micro-projects on Vidyatraa are curated specifically for school students and early learners, emphasizing digital skills, coding, writing, and guided mentorship.',
  },
  {
    q: 'Is Vidyatraa free to join?',
    a: 'Core board exam study notes, scholarship search, eligibility matching, and daily practice challenges are 100% free for all students across India.',
  },
];

const INSTAGRAM_REELS = [
  {
    id: 'DfuYV8pu0NL',
    title: 'Vidyatraa Instagram Reel 1',
    url: 'https://www.instagram.com/reel/DfuYV8pu0NL/',
  },
  {
    id: 'DcLrKB9u62F',
    title: 'Vidyatraa Instagram Reel 2',
    url: 'https://www.instagram.com/reel/DcLrKB9u62F/',
  },
  {
    id: 'DbVuvXWyvLZ',
    title: 'Vidyatraa Instagram Reel 3',
    url: 'https://www.instagram.com/reel/DbVuvXWyvLZ/',
  },
];

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);

  const [facilityIndex, setFacilityIndex] = useState(0);
  const [facilityPaused, setFacilityPaused] = useState(false);
  const facilityRef = useRef<HTMLElement | null>(null);
  const [facilityInView, setFacilityInView] = useState(false);

  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Hero Carousel auto-advance
  useEffect(() => {
    if (heroPaused) return;
    const id = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(id);
  }, [heroPaused]);

  // IntersectionObserver for Facilities Slider auto-play when in viewport
  useEffect(() => {
    const el = facilityRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => setFacilityInView(entry.isIntersecting));
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  useEffect(() => {
    if (!facilityInView || facilityPaused) return;
    const id = setInterval(() => {
      setFacilityIndex((prev) => (prev + 1) % PLATFORM_FACILITIES.length);
    }, 4000);
    return () => clearInterval(id);
  }, [facilityInView, facilityPaused]);

  const visibleFacilities = Array.from({ length: 4 }, (_, i) => {
    return PLATFORM_FACILITIES[(facilityIndex + i) % PLATFORM_FACILITIES.length];
  });

  const visibleTestimonials = Array.from({ length: 3 }, (_, i) => {
    return TESTIMONIALS[(testimonialIndex + i) % TESTIMONIALS.length];
  });

  if (!mounted) return null;

  const currentHero = HERO_SLIDES[heroSlide];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#173321] overflow-x-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {/* 1. HERO CAROUSEL SECTION (Clean Solid #0f5d3b Background — No image behind hero) */}
      <section
        id="heroSection"
        className="relative w-full overflow-hidden bg-[#0f5d3b] text-white"
        onMouseEnter={() => setHeroPaused(true)}
        onMouseLeave={() => setHeroPaused(false)}
      >
        <div className="relative min-h-[460px] md:min-h-[540px] flex items-center">
          {/* Hero Content + Right Student Showcase */}
          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-8 lg:px-10 py-10 sm:py-14 md:py-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${heroSlide}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="lg:col-span-7 space-y-4 sm:space-y-5"
              >
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/30 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#d4f5e3]">
                  <Sparkles size={13} className="text-[#f9a03c]" />
                  {currentHero.badge}
                </span>

                <h1 className="text-[1.85rem] sm:text-4xl lg:text-[3.25rem] font-extrabold font-poppins leading-[1.18] tracking-tight text-white">
                  {currentHero.titleLine1} <br className="hidden sm:block" />
                  <span className="text-[#f9a03c] underline decoration-white/35 decoration-4 underline-offset-4 sm:underline-offset-8">
                    {currentHero.titleHighlight}
                  </span>
                </h1>

                <div className="w-20 sm:w-24 h-1 rounded-full bg-[#f2780f]" />

                <p className="text-sm sm:text-lg font-bold text-[#f2fff8]">
                  {currentHero.subtitle}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#d4f5e3]/90">
                  {currentHero.audience}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2">
                  <Link
                    href={currentHero.ctaHref}
                    className="inline-flex items-center gap-2 px-5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#f2780f] hover:bg-[#d66306] text-white font-bold text-xs sm:text-sm shadow-[0_10px_28px_rgba(0,0,0,0.22)] hover:-translate-y-0.5 transition-all"
                  >
                    <span>{currentHero.ctaLabel}</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    href="/eligibility"
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full bg-white text-[#0f5d3b] hover:bg-[#f2fff8] font-bold text-xs sm:text-sm shadow-md transition-all"
                  >
                    <span>Eligibility Check</span>
                  </Link>
                </div>

                <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-3 sm:gap-5 text-xs sm:text-sm text-[#d4f5e3] font-medium">
                  <a
                    href="mailto:workwithsouravaxs@gmail.com"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors break-all"
                  >
                    <Mail size={15} className="shrink-0" />
                    <span>workwithsouravaxs@gmail.com</span>
                  </a>
                  <span className="hidden sm:inline text-white/40">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck size={15} className="shrink-0" />
                    <span>Verified Pan-India Portal</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Right Visual Showcase Frame (Visible on Mobile, Tablet & Desktop) */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`frame-${heroSlide}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white p-2 sm:p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.3)] border-2 sm:border-4 border-white/25 max-w-lg mx-auto lg:max-w-none"
                >
                  <img
                    src={currentHero.src}
                    alt={currentHero.alt}
                    className={`w-full h-56 sm:h-64 lg:h-72 object-cover rounded-xl sm:rounded-2xl ${currentHero.imgClass}`}
                  />
                  <div className="mt-2 px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between gap-2 text-[#173321]">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#014f8d]">
                        Vidyatraa Platform
                      </p>
                      <p className="text-xs sm:text-sm font-extrabold font-poppins truncate">
                        Prep • Scholarships • Internships
                      </p>
                    </div>
                    <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#d4f5e3] text-[#0f5d3b] text-[11px] sm:text-xs font-bold shrink-0">
                      Free Access
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Carousel Prev / Next Arrows on wide screens */}
          <button
            type="button"
            onClick={() => setHeroSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
            aria-label="Previous Hero Slide"
            className="hidden xl:flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0f5d3b] backdrop-blur-md border border-white/30 absolute left-5 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
            aria-label="Next Hero Slide"
            className="hidden xl:flex items-center justify-center w-11 h-11 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0f5d3b] backdrop-blur-md border border-white/30 absolute right-5 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dot Indicators + Mobile/Tablet Prev/Next Controls */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20">
            <button
              type="button"
              onClick={() => setHeroSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              aria-label="Previous Slide"
              className="xl:hidden w-7 h-7 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0f5d3b] border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft size={14} />
            </button>
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setHeroSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    heroSlide === idx ? 'w-8 bg-[#f9a03c]' : 'w-2.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label="Next Slide"
              className="xl:hidden w-7 h-7 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0f5d3b] border border-white/30 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 2. NOTICE BOARD MARQUEE BAR */}
      <div className="w-full bg-[#f8fbf9] border-y border-[#dbe5df] overflow-hidden">
        <div className="max-w-[1440px] mx-auto flex items-center h-12">
          {/* Left Angled Royal Blue Label Badge */}
          <div className="hidden md:flex items-center gap-2.5 bg-[#014f8d] text-white pl-5 pr-4 h-full relative shrink-0 z-10">
            <Bell size={18} className="text-[#f9a03c] animate-bounce-slow" />
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#e4f3ff]">
                Notice Board
              </span>
              <span className="text-xs font-extrabold tracking-wide font-poppins">
                LATEST UPDATES
              </span>
            </div>
            <div
              className="w-0 h-0 border-y-[24px] border-y-transparent border-l-[18px] border-l-[#014f8d] absolute -right-[18px] top-0"
              aria-hidden="true"
            />
          </div>

          {/* Continuous Scroll Area */}
          <div className="marquee-scroll-area flex-1 overflow-hidden pl-4 md:pl-8">
            <div className="marquee-track gap-10">
              {[...MARQUEE_UPDATES, ...MARQUEE_UPDATES].map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#173321] hover:text-[#0f5d3b] transition-colors whitespace-nowrap"
                >
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    {item.urgent && (
                      <span className="pulse-dot-ping absolute inline-flex h-full w-full rounded-full bg-[#f2780f] opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                        item.urgent ? 'bg-[#f2780f]' : 'bg-[#0f5d3b]'
                      }`}
                    />
                  </span>
                  <span>{item.text}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* View All Right Action */}
          <Link
            href="/search"
            className="hidden sm:inline-flex items-center gap-1 px-5 h-full bg-white border-l border-[#dbe5df] text-xs font-extrabold text-[#014f8d] hover:bg-[#014f8d] hover:text-white transition-colors shrink-0"
          >
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* 3. ABOUT / WELCOME SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-20 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-4 sm:space-y-5"
          >
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#d4f5e3] text-[#0f5d3b] text-xs font-extrabold uppercase tracking-wider">
              About Vidyatraa
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-poppins text-[#173321] leading-tight">
              Bridging Talent with <span className="text-[#0f5d3b]">Opportunity</span> Across India
            </h2>
            <p className="text-[#5c6f61] text-sm sm:text-base leading-relaxed">
              Vidyatraa is India’s unified student success ecosystem built so no deserving student loses an opportunity due to scattered information. We bring Class 10 board preparation, verified scholarships, and early career micro-internships into one seamless portal.
            </p>
            <p className="text-[#5c6f61] text-sm sm:text-base leading-relaxed">
              Whether you are revising formulas for CBSE and State Board exams, checking your eligibility for state and national grants, or applying to hands-on remote internships, Vidyatraa guides every step with clarity.
            </p>
            <p className="text-[#173321] font-semibold text-sm sm:text-base leading-relaxed border-l-4 border-[#0f5d3b] pl-4 bg-[#f2fff8] py-3 rounded-r-xl">
              Supporting learners across India — from first-generation school students to top board aspirants.
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-sm font-bold shadow-[0_8px_20px_rgba(15,93,59,0.22)] transition-all"
              >
                <span>Our Story &amp; Mission</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#014f8d]/30 text-[#014f8d] hover:bg-[#e4f3ff] text-sm font-bold transition-all"
              >
                <span>Talk to Us</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Showcase Photo with Offset Mint Backdrop & Hover Lift */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 relative px-1 sm:px-0"
          >
            <div className="absolute inset-0 rounded-2xl sm:rounded-3xl translate-x-2 translate-y-2 sm:translate-x-4 sm:translate-y-4 -z-10 bg-[#d4f5e3]" />
            <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-[#dbe5df] bg-white transition-transform duration-300 hover:-translate-y-2">
              <img
                src="/images/vidyatraa/akhila_with_kid.jpg"
                alt="Akhila engaging warmly with a school student during Vidyatraa outreach"
                className="w-full h-[250px] sm:h-[320px] lg:h-[360px] object-cover object-[center_35%]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. WHY CHOOSE VIDYATRAA? */}
      <section className="py-12 md:py-20 bg-[#f8fbf9] border-y border-[#dbe5df] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Photo (zoom-in reveal) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5 flex justify-center order-2 lg:order-1"
            >
              <div className="relative rounded-2xl sm:rounded-3xl bg-white p-2.5 sm:p-3 shadow-xl border border-[#dbe5df] max-w-md w-full">
                <img
                  src="/images/vidyatraa/school_awards_group.jpg"
                  alt="Vidyatraa team and teachers recognizing award-winning school students"
                  className="w-full h-[240px] sm:h-[300px] lg:h-[340px] object-cover object-[center_68%] rounded-xl sm:rounded-2xl"
                />
              </div>
            </motion.div>

            {/* Right 6-Pillar Checklist (staggered fade-up) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#014f8d] text-white flex items-center justify-center shadow-md shrink-0">
                    <GraduationCap size={20} />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold font-poppins text-[#173321]">
                    Why Choose <span className="text-[#0f5d3b]">Vidyatraa</span>?
                  </h2>
                </div>
                <p className="text-[#5c6f61] text-sm sm:text-base mb-8">
                  Vidyatraa combines smart board exam preparation, manually verified scholarship databases, and student work opportunities in one trusted place.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_CHOOSE_ITEMS.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-[#dbe5df] shadow-sm hover:shadow-md hover:border-[#0f5d3b] transition-all"
                  >
                    <CheckCircle2 size={20} className="text-[#0f5d3b] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-extrabold font-poppins text-[#173321] mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#5c6f61] leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEADERSHIP & ECOSYSTEM PILLARS (All 5 Team Members with LinkedIn Links) */}
      <section className="py-12 md:py-20 bg-[#014f8d] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold font-poppins mb-2">
              Leadership &amp; Ecosystem Pillars
            </h2>
            <p className="text-xs sm:text-sm text-[#e4f3ff]">
              The people behind Vidyatraa driving student success across India
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-5">
            {LEADERSHIP_MEMBERS.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white text-[#173321] rounded-2xl overflow-hidden shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col"
              >
                <div className="h-40 sm:h-52 overflow-hidden bg-[#f8fbf9] flex items-center justify-center border-b border-[#dbe5df]">
                  {member.img ? (
                    <img
                      src={member.img}
                      alt={`${member.name} — Vidyatraa Leadership Team`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-[#e4f3ff] flex flex-col items-center justify-center gap-2">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0f5d3b] text-white font-extrabold font-poppins text-xl sm:text-2xl flex items-center justify-center shadow-md">
                        {member.initials}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <h3 className="text-sm sm:text-base font-extrabold font-poppins text-[#173321] leading-snug text-center">
                    {member.name}
                  </h3>

                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 sm:mt-4 inline-flex items-center justify-center gap-1.5 w-full py-2 rounded-xl bg-[#014f8d] hover:bg-[#0f5d3b] text-white text-[11px] sm:text-xs font-bold transition-colors"
                  >
                    <LinkedinIcon size={14} />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TOOLS & FEATURES AT VIDYATRAA */}
      <section
        ref={facilityRef}
        id="facilities-home"
        className="py-12 md:py-20 bg-[#f8fbf9] overflow-hidden"
        onMouseEnter={() => setFacilityPaused(true)}
        onMouseLeave={() => setFacilityPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[#f2780f] text-white flex items-center justify-center shadow-sm">
                  <Sparkles size={18} />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-poppins text-[#173321]">
                  Tools &amp; Features at <span className="text-[#0f5d3b]">Vidyatraa</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#5c6f61]">
                Designed to inspire focused board preparation, scholarship wins, and career growth.
              </p>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#014f8d] hover:text-[#0f5d3b]"
            >
              <span>Explore All Features</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {visibleFacilities.map((fac, idx) => {
                const Icon = fac.icon;
                return (
                  <Link
                    key={`${fac.title}-${idx}`}
                    href={fac.href}
                    className="group relative block rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[3/4] shadow-[0_6px_20px_rgba(15,93,59,0.1)] hover:shadow-[0_14px_32px_rgba(15,93,59,0.22)] hover:-translate-y-1.5 transition-all duration-300 bg-[#0a4229]"
                  >
                    <img
                      src={fac.img}
                      alt={fac.imgAlt}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-[#0f5d3b]/95 text-white">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#f2780f] text-white flex items-center justify-center mb-2 sm:mb-3 shadow">
                        <Icon size={16} />
                      </div>
                      <h3 className="text-sm sm:text-base font-bold font-poppins mb-1">{fac.title}</h3>
                      <p className="text-xs text-[#d4f5e3] leading-relaxed">{fac.desc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Desktop Floating Circular Navigation Arrows */}
            <button
              type="button"
              onClick={() =>
                setFacilityIndex(
                  (prev) => (prev - 1 + PLATFORM_FACILITIES.length) % PLATFORM_FACILITIES.length
                )
              }
              aria-label="Previous Feature"
              className="hidden md:flex w-11 h-11 rounded-full bg-white text-[#173321] hover:bg-[#0f5d3b] hover:text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] items-center justify-center absolute -left-3 lg:-left-5 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() =>
                setFacilityIndex((prev) => (prev + 1) % PLATFORM_FACILITIES.length)
              }
              aria-label="Next Feature"
              className="hidden md:flex w-11 h-11 rounded-full bg-white text-[#173321] hover:bg-[#0f5d3b] hover:text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] items-center justify-center absolute -right-3 lg:-right-5 top-1/2 -translate-y-1/2 z-20 transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>

            {/* Mobile Carousel Controls */}
            <div className="flex md:hidden justify-center items-center gap-3 mt-5">
              <button
                type="button"
                onClick={() =>
                  setFacilityIndex(
                    (prev) => (prev - 1 + PLATFORM_FACILITIES.length) % PLATFORM_FACILITIES.length
                  )
                }
                aria-label="Previous Feature"
                className="w-10 h-10 rounded-full bg-white border border-[#dbe5df] text-[#173321] hover:bg-[#0f5d3b] hover:text-white shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() =>
                  setFacilityIndex((prev) => (prev + 1) % PLATFORM_FACILITIES.length)
                }
                aria-label="Next Feature"
                className="w-10 h-10 rounded-full bg-white border border-[#dbe5df] text-[#173321] hover:bg-[#0f5d3b] hover:text-white shadow-sm flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOCUSED LEARNING & FUNDING TRACKS */}
      <section className="py-12 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Framed Photo with Offset Emerald Border */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative p-2 sm:p-3">
                <div className="absolute inset-0 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 rounded-2xl sm:rounded-3xl border-2 border-[#0f5d3b] -z-10" />
                <img
                  src="/images/vidyatraa/school_corridor_students.jpg"
                  alt="Students seated in school corridor during Vidyatraa session"
                  className="w-full h-[250px] sm:h-[320px] lg:h-[380px] rounded-xl sm:rounded-2xl shadow-lg object-cover object-[center_72%]"
                />
              </div>
            </motion.div>

            {/* Right Stacked Track Cards */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <div className="mb-3 sm:mb-4">
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#014f8d]">
                  Structured Pathways
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-poppins text-[#173321] mt-1">
                  Focused Learning &amp; Funding Tracks
                </h2>
              </div>

              {CURRICULUM_TRACKS.map((track, idx) => (
                <motion.div
                  key={track.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="p-4 sm:p-5 rounded-2xl bg-[#f8fbf9] border border-[#dbe5df] hover:bg-white hover:border-[#0f5d3b] hover:shadow-[0_12px_30px_rgba(15,93,59,0.1)] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <img
                      src={track.img}
                      alt={track.imgAlt}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 border border-[#dbe5df]"
                    />
                    <div className="space-y-1 min-w-0">
                      <span className="inline-block px-3 py-0.5 rounded-full bg-[#014f8d] text-white text-[10px] font-bold uppercase tracking-wider">
                        {track.badge}
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold font-poppins text-[#173321]">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5c6f61] leading-relaxed max-w-md">
                        {track.desc}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={track.href}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-xs font-bold shrink-0 shadow-sm transition-all self-start sm:self-center"
                  >
                    <span>{track.cta}</span>
                    <ArrowRight size={14} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SNAPSHOTS OF STUDENT LIFE (Vidyatraa Instagram @vidyatraa.app) */}
      <section className="py-16 md:py-20 bg-[#f8fbf9] border-t border-[#dbe5df]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#014f8d]">
              Community Highlights
            </span>
            <h2 className="text-3xl font-extrabold font-poppins text-[#173321] mt-1">
              Snapshots of Student Life
            </h2>
            <p className="text-sm text-[#5c6f61] mt-2">
              Quick prep tips, scholarship alerts, and updates from{' '}
              <a
                href="https://www.instagram.com/vidyatraa.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0f5d3b] hover:underline"
              >
                @vidyatraa.app
              </a>
            </p>
            <div className="mt-5">
              <a
                href="https://www.instagram.com/vidyatraa.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#f2780f] hover:bg-[#d66306] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm transition-all"
              >
                <InstagramIcon size={15} />
                <span>Follow Vidyatraa on Instagram</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>

          {/* Featured Vidyatraa Video */}
          <div className="max-w-4xl mx-auto mb-8 sm:mb-10 rounded-2xl sm:rounded-3xl overflow-hidden border border-[#dbe5df] bg-white p-2.5 sm:p-4 shadow-[0_12px_36px_rgba(15,93,59,0.1)]">
            <div className="rounded-xl sm:rounded-2xl overflow-hidden bg-black">
              <video
                src="/videos/vidyatraa-understand.mp4"
                controls
                playsInline
                preload="metadata"
                className="w-full max-h-[380px] sm:max-h-[480px] lg:max-h-[520px] object-contain mx-auto"
              />
            </div>
            <div className="mt-3 px-2 py-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-xs sm:text-base font-bold font-poppins text-[#173321]">
                Most students memorize. Few ever understand. We’re building a way to learn where you can see it.
              </p>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#d4f5e3] text-[#0f5d3b] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider shrink-0 self-start sm:self-center">
                Featured Video
              </span>
            </div>
          </div>

          {/* 3 Instagram Reels in 1x3 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-start">
            {INSTAGRAM_REELS.map((reel) => (
              <div
                key={reel.id}
                className="rounded-2xl overflow-hidden border border-[#dbe5df] bg-white shadow-sm hover:shadow-lg transition-all w-full min-w-0 max-w-[420px] mx-auto md:max-w-none"
              >
                <iframe
                  src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                  title={reel.title}
                  className="w-full h-[460px] sm:h-[500px] lg:h-[560px] border-0 bg-white block"
                  loading="lazy"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. COMMITMENT & IMPACT PILLARS (Zero Fake Numbers) */}
      <section className="py-12 md:py-14 bg-[#e4f3ff]/60 border-y border-[#dbe5df]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold font-poppins text-[#173321] mb-8 sm:mb-10">
            Our Impact Reflects a Commitment to <span className="text-[#0f5d3b]">Student Success</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                title: 'Verified Scholarships',
                desc: 'Manually reviewed state, national, and merit-based financial aid.',
                icon: Landmark,
                accent: 'bg-[#d4f5e3] text-[#0f5d3b]',
              },
              {
                title: 'SCERT & Board Prep',
                desc: 'Official Class 1–10 textbooks, workbooks, and structured study guides.',
                icon: BookOpen,
                accent: 'bg-[#e4f3ff] text-[#014f8d]',
              },
              {
                title: 'Pan-India Coverage',
                desc: 'Accessible guidance designed for students across rural and urban schools.',
                icon: MapPin,
                accent: 'bg-[#fff7ed] text-[#f2780f]',
              },
              {
                title: 'Free Student Access',
                desc: 'Core board resources and scholarship matching with zero paywalls.',
                icon: Trophy,
                accent: 'bg-[#d4f5e3] text-[#0f5d3b]',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, scale: 0.94 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-5 sm:p-6 rounded-2xl bg-white border border-[#dbe5df] shadow-sm hover:shadow-md hover:border-[#0f5d3b] transition-all flex flex-col items-center text-center"
                >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${item.accent}`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold font-poppins text-[#014f8d]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5c6f61] mt-1.5 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. STUDENT TESTIMONIALS CAROUSEL (Solid Royal Navy Blue #014f8d Band) */}
      <section className="py-12 md:py-20 bg-[#014f8d] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold font-poppins mb-2">
              What Students &amp; Parents Say
            </h2>
            <p className="text-xs sm:text-sm text-[#e4f3ff]">
              Real experiences from learners using Vidyatraa across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleTestimonials.map((t, idx) => (
              <motion.div
                key={`${t.author}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="bg-white text-[#173321] rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all flex flex-col justify-between"
              >
                <div>
                  <Quote size={28} className="text-[#f2780f] mb-3" />
                  <p className="text-sm text-[#5c6f61] leading-relaxed mb-6">“{t.quote}”</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-[#dbe5df]">
                  <div className="w-10 h-10 rounded-full bg-[#0f5d3b] text-white font-extrabold text-xs flex items-center justify-center shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold font-poppins text-[#173321]">{t.author}</h3>
                    <p className="text-[11px] font-semibold text-[#014f8d]">{t.meta}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              type="button"
              onClick={() =>
                setTestimonialIndex(
                  (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                )
              }
              aria-label="Previous Testimonial"
              className="w-11 h-11 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#014f8d] flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next Testimonial"
              className="w-11 h-11 rounded-full border-2 border-white text-white hover:bg-white hover:text-[#014f8d] flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 11. START JOURNEY CTA BANNER + FAQ ACCORDION */}
      <section className="py-12 md:py-14 bg-white border-b border-[#dbe5df]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="rounded-2xl sm:rounded-3xl bg-[#f8fbf9] border border-[#dbe5df] p-6 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center shadow-sm">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#014f8d]">
                <Users size={15} />
                Join Students Across India
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold font-poppins text-[#173321]">
                Ready to Start Your <span className="text-[#0f5d3b]">Vidyatraa</span> Journey?
              </h2>
              <p className="text-sm sm:text-base text-[#5c6f61] max-w-2xl">
                Create your free student profile to unlock Class 10 mock tests, save matched scholarships, and apply for curated student micro-internships.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <Link
                href="/auth?mode=signup"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-sm font-bold shadow-[0_8px_22px_rgba(15,93,59,0.24)] transition-all"
              >
                <span>Join Free Now</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f2780f] hover:bg-[#d66306] text-white text-sm font-bold transition-all"
              >
                <span>Browse Aid</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion (#faq-sec-wrapper) */}
      <section id="faq-sec-wrapper" className="py-16 md:py-20 bg-[#f8fbf9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#014f8d]">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold font-poppins text-[#173321] mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="bg-white rounded-3xl border border-[#dbe5df] shadow-sm divide-y divide-[#dbe5df] overflow-hidden">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={faq.q} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#f2fff8] transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#173321]">{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#0f5d3b] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 text-sm text-[#5c6f61] leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
