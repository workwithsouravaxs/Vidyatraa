"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Sparkles,
  Trophy,
  Award,
  Search,
  UserCheck,
  Flame,
  Landmark,
  ArrowRight,
  Box,
  Headphones,
  X,
  FileText,
  NotebookPen,
  BookMarked,
} from "lucide-react";
import BuddyMascot from "@/components/BuddyMascot";
import StudyMaterialModal from "@/components/StudyMaterialModal";

export default function Home() {
  const [showStudyNotesModal, setShowStudyNotesModal] = useState(false);
  const [materialModal, setMaterialModal] = useState<{ open: boolean; kind: "textbooks" | "workbooks" }>({
    open: false,
    kind: "textbooks",
  });

  const studyNoteOptions = [
    {
      title: "Text Books",
      desc: "Complete chapter-wise NCERT and board reference textbooks.",
      icon: BookMarked,
      accent: "bg-[#e4f3ff] text-[#014f8d]",
      href: "/resources",
    },
    {
      title: "Work Books",
      desc: "Structured practice workbooks and solved exercise sheets.",
      icon: FileText,
      accent: "bg-[#fff7ed] text-[#f2780f]",
      href: "/resources",
    },
    {
      title: "Handwritten Notes",
      desc: "Concise handwritten revision notes and formula summaries.",
      icon: NotebookPen,
      accent: "bg-[#d4f5e3] text-[#0f5d3b]",
      href: "/resources",
    },
  ];

  const features = [
    {
      title: "Study Notes",
      desc: "Text Books, Work Books, and Handwritten Notes for board mastery.",
      icon: BookOpen,
      bg: "bg-[#e4f3ff] text-[#014f8d] border-[#014f8d]/20",
      comingSoon: false,
    },
    {
      title: "Practice Papers",
      desc: "Customize difficulty and topics to generate model exams.",
      icon: Sparkles,
      bg: "bg-[#fff7ed] text-[#f2780f] border-[#f2780f]/20",
      comingSoon: true,
    },
    {
      title: "AI Doubt Solver",
      desc: "Get instant step-by-step friendly solutions to any query.",
      icon: Search,
      bg: "bg-[#d4f5e3] text-[#0f5d3b] border-[#0f5d3b]/20",
      comingSoon: true,
    },
    {
      title: "Mock Tests",
      desc: "Real-time board exam simulation with timers and scoring.",
      icon: Award,
      bg: "bg-[#e4f3ff] text-[#014f8d] border-[#014f8d]/20",
      comingSoon: true,
    },
    {
      title: "Daily Practice",
      desc: "Quick 20-question randomized challenges to build XP streaks.",
      icon: Flame,
      bg: "bg-[#fff7ed] text-[#f2780f] border-[#f2780f]/20",
      comingSoon: true,
    },
    {
      title: "Progress Tracker",
      desc: "Watch your levels rise, track accuracy, and review weak areas.",
      icon: Trophy,
      bg: "bg-[#d4f5e3] text-[#0f5d3b] border-[#0f5d3b]/20",
      comingSoon: true,
    },
    {
      title: "Career Guidance",
      desc: "Explore tailored roadmaps from science to entrepreneurship.",
      icon: Landmark,
      bg: "bg-[#e4f3ff] text-[#014f8d] border-[#014f8d]/20",
      comingSoon: true,
    },
    {
      title: "Scholarship Hub",
      desc: "Search, filter, and apply to nationwide financial aid options.",
      icon: UserCheck,
      bg: "bg-[#d4f5e3] text-[#0f5d3b] border-[#0f5d3b]/20",
      comingSoon: true,
    },
    {
      title: "3D Explainer",
      desc: "Interactive 3D models to visualize tough Science & Math concepts.",
      icon: Box,
      bg: "bg-[#e4f3ff] text-[#014f8d] border-[#014f8d]/20",
      comingSoon: true,
    },
    {
      title: "Podcast",
      desc: "Bite-sized audio revision episodes for learning on the go.",
      icon: Headphones,
      bg: "bg-[#fff7ed] text-[#f2780f] border-[#f2780f]/20",
      comingSoon: true,
    },
  ];

  const testimonials = [
    {
      quote: "My math anxiety literally vanished! Vidyatraa makes revision feel like leveling up in a game.",
      author: "Sneha, Class 10 (96.4% expected)",
      role: "Student",
      initials: "S",
      bg: "bg-[#e4f3ff] border-[#dbe5df]",
      avatarColor: "bg-[#014f8d] text-white"
    },
    {
      quote: "At ₹69, Vidyatraa is a blessing. It keeps my son focused, and the revision schedules save us from planning stress.",
      author: "Mr. Sharma, Bangalore",
      role: "Parent",
      initials: "MS",
      bg: "bg-[#fff7ed] border-[#dbe5df]",
      avatarColor: "bg-[#f2780f] text-white"
    },
    {
      quote: "I recommend Vidyatraa's practice sheets to all my students. The questions are spot on with CBSE guidelines.",
      author: "Mrs. Anjali, Science Teacher",
      role: "Teacher",
      initials: "MA",
      bg: "bg-[#d4f5e3] border-[#dbe5df]",
      avatarColor: "bg-[#0f5d3b] text-white"
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#173321]">

      {/* Hero Section */}
      <section className="relative overflow-hidden py-14 md:py-20 px-4 md:px-8 border-b border-[#0a4229] bg-[#0f5d3b] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 font-bold text-[#d4f5e3] text-xs md:text-sm mb-6">
              <span>🚀 Class 10 Board Exam Special</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold font-poppins leading-tight text-white mb-6">
              Ace Your Board Exams with <span className="text-[#f9a03c] underline decoration-white/30 decoration-4 underline-offset-8">Confidence!</span>
            </h1>

            <p className="text-lg md:text-xl text-[#d4f5e3] font-medium mb-8 max-w-xl leading-relaxed">
              Everything you need to score higher—Notes, Practice Papers, Mock Tests, Career Guidance, AI Doubt Solver, and much more.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/auth?mode=signup" className="cartoon-btn cartoon-btn-orange text-base px-8 py-4 flex items-center gap-2">
                <span>Start Learning</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="cartoon-btn cartoon-btn-white text-base px-8 py-4">
                Explore Features
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 bg-white border border-[#dbe5df] rounded-2xl p-3.5 shadow-lg">
              <div className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full border border-white bg-[#d4f5e3] flex items-center justify-center text-xs">🎓</span>
                <span className="w-8 h-8 rounded-full border border-white bg-[#e4f3ff] flex items-center justify-center text-xs">⭐</span>
                <span className="w-8 h-8 rounded-full border border-white bg-[#fff7ed] flex items-center justify-center text-xs">🔥</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-[#173321]">
                Join <span className="text-[#0f5d3b]">12,000+ Class 10 students</span> revising today!
              </p>
            </div>
          </div>

          {/* Illustration Area */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-72 h-72 md:w-96 md:h-96 bg-[#f8fbf9] border-4 border-white/30 flex items-center justify-center p-6 rounded-3xl overflow-hidden shadow-2xl">
              {/* Custom SVG Illustration representing students studying together */}
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Big Sun */}
                <circle cx="170" cy="30" r="15" fill="#fcd34d" />
                <path d="M170,10 L170,5 M170,50 L170,45 M150,30 L145,30 M190,30 L185,30" stroke="#000" strokeWidth="2" />

                {/* Desk */}
                <rect x="20" y="145" width="160" height="25" rx="5" fill="#f97316" stroke="#0f172a" strokeWidth="3" />
                <rect x="40" y="170" width="12" height="25" fill="#0f172a" />
                <rect x="148" y="170" width="12" height="25" fill="#0f172a" />

                {/* Laptop & Books */}
                <rect x="75" y="115" width="40" height="30" rx="3" fill="#bae6fd" stroke="#0f172a" strokeWidth="3" />
                <line x1="75" y1="140" x2="115" y2="140" stroke="#0f172a" strokeWidth="3" />
                <rect x="35" y="125" width="25" height="20" rx="2" fill="#34d399" stroke="#0f172a" strokeWidth="3" />

                {/* Cute Student 1 */}
                <circle cx="60" cy="80" r="20" fill="#fed7aa" stroke="#0f172a" strokeWidth="3" />
                {/* hair */}
                <path d="M 40,80 Q 60,50 80,80" fill="#b45309" stroke="#0f172a" strokeWidth="3" />
                <rect x="52" y="100" width="16" height="45" fill="#3b82f6" stroke="#0f172a" strokeWidth="3" />
                <circle cx="50" cy="78" r="2" fill="#000" />
                <circle cx="58" cy="78" r="2" fill="#000" />
                <path d="M 52,85 Q 54,88 56,85" fill="none" stroke="#000" strokeWidth="2" />

                {/* Cute Student 2 */}
                <circle cx="130" cy="85" r="20" fill="#fbcfe8" stroke="#0f172a" strokeWidth="3" />
                {/* hair */}
                <circle cx="115" cy="75" r="8" fill="#1e293b" />
                <circle cx="145" cy="75" r="8" fill="#1e293b" />
                <path d="M 110,85 Q 130,60 150,85" fill="#1e293b" stroke="#0f172a" strokeWidth="3" />
                <rect x="122" y="105" width="16" height="40" fill="#ec4899" stroke="#0f172a" strokeWidth="3" />
                <circle cx="122" cy="83" r="2" fill="#000" />
                <circle cx="130" cy="83" r="2" fill="#000" />
                <path d="M 124,89 Q 126,92 128,89" fill="none" stroke="#000" strokeWidth="2" />

                {/* Sparkles */}
                <path d="M 100,50 L 102,55 L 107,55 L 103,58 L 105,63 L 100,60 L 95,63 L 97,58 L 93,55 L 98,55 Z" fill="#f59e0b" />
              </svg>
            </div>

            {/* Buddy Mascot talking */}
            <div className="absolute -bottom-6 left-2 sm:-left-4 md:-left-12">
              <BuddyMascot
                state="wave"
                message="Hey! Let's conquer these board exams together! 🚀"
                bubblePosition="right"
                size={110}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-20 px-4 md:px-8 border-b border-[#dbe5df] bg-white scroll-mt-10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#173321] mb-4">
              Explore Our Power-ups!
            </h2>
            <p className="text-lg text-[#5c6f61] font-medium max-w-xl mx-auto">
              We packed every tool you need into Vidyatraa to make study sessions super productive.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              const isStudyNotes = feat.title === "Study Notes";
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => {
                    if (isStudyNotes) setShowStudyNotesModal(true);
                  }}
                  className={`cartoon-card p-6 flex flex-col items-center text-center group relative overflow-hidden ${
                    isStudyNotes ? "cursor-pointer border-[#0f5d3b]" : "cursor-default"
                  }`}
                >
                  <div
                    className={`flex flex-col items-center text-center w-full flex-1 transition-all ${
                      feat.comingSoon ? "opacity-75 select-none" : ""
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${feat.bg} mb-4 group-hover:scale-110 transition-transform`}>
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-extrabold font-poppins text-[#173321] mb-2">{feat.title}</h3>
                    <p className="text-sm font-semibold text-[#5c6f61] leading-relaxed mb-4">{feat.desc}</p>
                    <div className="mt-auto pt-1">
                      {isStudyNotes ? (
                        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0f5d3b] text-white text-xs font-bold">
                          <span>Open Study Notes</span>
                          <ArrowRight size={13} />
                        </span>
                      ) : (
                        <span className="inline-block px-4 py-1.5 rounded-full bg-[#014f8d] text-white text-xs font-extrabold uppercase tracking-wider shadow-sm">
                          Coming Soon
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Study Notes Popup Modal */}
      <AnimatePresence>
        {showStudyNotesModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowStudyNotesModal(false)}
            className="fixed inset-0 z-50 bg-[#173321]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white border border-[#dbe5df] rounded-3xl p-5 sm:p-8 shadow-2xl text-left"
            >
              <button
                type="button"
                onClick={() => setShowStudyNotesModal(false)}
                aria-label="Close Study Notes Modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#f8fbf9] border border-[#dbe5df] text-[#173321] hover:bg-[#0f5d3b] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>

              <span className="inline-block px-3 py-1 rounded-full bg-[#d4f5e3] text-[#0f5d3b] text-[11px] font-extrabold uppercase tracking-wider mb-2">
                Study Notes Library
              </span>
              <h3 className="text-2xl font-extrabold font-poppins text-[#173321] mb-1">
                Choose Your Study Material
              </h3>
              <p className="text-xs sm:text-sm text-[#5c6f61] mb-6">
                Select from Text Books, Work Books, or Handwritten Notes to start revising.
              </p>

              <div className="space-y-3">
                {studyNoteOptions.map((item) => {
                  const ItemIcon = item.icon;
                  const isMaterialFlow = item.title === "Text Books" || item.title === "Work Books";
                  const cardInner = (
                    <>
                      <div className="flex items-center gap-4 text-left">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${item.accent}`}>
                          <ItemIcon size={22} />
                        </div>
                        <div>
                          <h4 className="text-base font-extrabold font-poppins text-[#173321] group-hover:text-[#0f5d3b] transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#5c6f61]">{item.desc}</p>
                        </div>
                      </div>
                      <ArrowRight size={18} className="text-[#0f5d3b] shrink-0 group-hover:translate-x-1 transition-transform" />
                    </>
                  );

                  if (isMaterialFlow) {
                    return (
                      <button
                        key={item.title}
                        type="button"
                        onClick={() => {
                          setShowStudyNotesModal(false);
                          setMaterialModal({
                            open: true,
                            kind: item.title === "Work Books" ? "workbooks" : "textbooks",
                          });
                        }}
                        className="w-full flex items-center justify-between gap-4 p-4 rounded-2xl border border-[#dbe5df] bg-[#f8fbf9] hover:bg-white hover:border-[#0f5d3b] hover:shadow-md transition-all group cursor-pointer"
                      >
                        {cardInner}
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={() => setShowStudyNotesModal(false)}
                      className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-[#dbe5df] bg-[#f8fbf9] hover:bg-white hover:border-[#0f5d3b] hover:shadow-md transition-all group"
                    >
                      {cardInner}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* State -> Board -> Class -> Textbooks / Workbooks Popup Flow */}
      <StudyMaterialModal
        open={materialModal.open}
        initialKind={materialModal.kind}
        onClose={() => setMaterialModal((prev) => ({ ...prev, open: false }))}
      />

      {/* Feature Showcase Section 1: Predictive Board Score */}
      <section className="py-20 px-4 md:px-8 border-b border-[#dbe5df] bg-[#f8fbf9] relative overflow-hidden text-left">

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Dashboard Widget Mockup */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="cartoon-card p-6 bg-white"
            >
              <div className="flex justify-between items-center border-b border-[#dbe5df] pb-3 mb-4">
                <span className="bg-[#014f8d] text-white text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Live Estimator
                </span>
                <span className="text-xs font-bold text-[#5c6f61] font-poppins">Board Potentials 🎓</span>
              </div>

              {/* Progress Circle & Score */}
              <div className="flex flex-col items-center justify-center p-4 bg-[#f8fbf9] border border-[#dbe5df] rounded-2xl mb-4 text-center">
                <div className="relative w-32 h-32 flex items-center justify-center mb-3">
                  {/* Visual SVG Progress Ring */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="52" stroke="#e2e8f0" strokeWidth="8" fill="transparent" />
                    <circle cx="64" cy="64" r="52" stroke="#0f5d3b" strokeWidth="10" fill="transparent"
                      strokeDasharray={2 * Math.PI * 52}
                      strokeDashoffset={2 * Math.PI * 52 * (1 - 0.93)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-black text-[#173321] font-poppins">93%</span>
                    <span className="text-[9px] font-black text-[#0f5d3b] uppercase">Predicted</span>
                  </div>
                </div>
                <p className="text-xs font-extrabold text-[#173321] font-poppins">Estimated Class 10 Board Score</p>
                <p className="text-[10px] font-bold text-[#5c6f61] mt-0.5">Based on study consistency metrics</p>
              </div>

              {/* Subject Breakdown Predictions */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-[#173321]">
                  <span>📐 Mathematics</span>
                  <span className="bg-[#fff7ed] text-[#f2780f] border border-[#f2780f]/20 px-2 py-0.5 rounded-lg text-[10px]">95% Predicted</span>
                </div>
                <div className="flex justify-between items-center text-xs font-bold text-[#173321]">
                  <span>🧪 Science</span>
                  <span className="bg-[#d4f5e3] text-[#0f5d3b] border border-[#0f5d3b]/20 px-2 py-0.5 rounded-lg text-[10px]">91% Predicted</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Copy & Details */}
          <div className="lg:col-span-7 text-left order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-[#e4f3ff] border border-[#014f8d]/20 rounded-full px-4 py-1 font-extrabold text-[#014f8d] text-xs md:text-sm">
              <span>🎯 Know Your Board Potential Before the Exam</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#173321] leading-tight">
              Predictive Board Score
            </h2>

            <p className="text-sm md:text-base font-medium text-[#5c6f61] leading-relaxed">
              Why wait until the final board exam to know where you stand? Our <strong>Predictive Board Score</strong> uses your daily learning progress to estimate your expected board exam performance. Instead of guessing, you'll receive a smart prediction based on your study habits, helping you improve before it really matters.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="cartoon-card-flat p-4 bg-white">
                <h3 className="font-extrabold text-xs text-[#014f8d] uppercase mb-2">⚡ Smarter Predictors</h3>
                <ul className="text-xs font-bold text-[#5c6f61] space-y-1">
                  <li>📊 Performance in Mock Tests</li>
                  <li>📝 Daily Practice Accuracy</li>
                  <li>📚 Chapter Completion Progress</li>
                  <li>🔄 Revision Consistency</li>
                  <li>⏱️ Time Spent Learning</li>
                  <li>🎯 AI Practice Paper Scores</li>
                  <li>📈 Improvement Over Time</li>
                  <li>🧩 Strong &amp; Weak Topic Analysis</li>
                </ul>
              </div>

              <div className="cartoon-card-flat p-4 bg-white">
                <h3 className="font-extrabold text-xs text-[#0f5d3b] uppercase mb-2">👁️ What You'll See</h3>
                <ul className="text-xs font-bold text-[#5c6f61] space-y-1">
                  <li>⭐ Predicted Board Percentage</li>
                  <li>📚 Subject-wise Score Prediction</li>
                  <li>🚀 Improvement Suggestions</li>
                  <li>🎯 Chapters to Focus On</li>
                  <li>📈 Weekly Progress Updates</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section 2: Teach Me Back */}
      <section className="py-20 px-4 md:px-8 border-b border-[#dbe5df] bg-white relative overflow-hidden text-left">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Copy & Details */}
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-[#fff7ed] border border-[#f2780f]/25 rounded-full px-4 py-1 font-extrabold text-[#f2780f] text-xs md:text-sm">
              <span>🎤 Teach Me Back</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#173321] leading-tight">
              The Best Way to Learn is to Teach
            </h2>

            <p className="text-sm md:text-base font-medium text-[#5c6f61] leading-relaxed">
              Reading is good. Practising is better. But explaining what you've learned is one of the most effective ways to remember it. With <strong>Teach Me Back</strong>, you become the teacher! After completing a chapter, explain the concept in your own words—just like you're teaching a friend or your younger sibling.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-[#f8fbf9] border border-[#dbe5df] rounded-xl text-left">
                <span className="text-xl">🎙️</span>
                <h3 className="font-extrabold text-[#173321] font-poppins text-xs mt-1 mb-0.5">Voice Explanation</h3>
                <p className="text-[10px] font-bold text-[#5c6f61] leading-tight">Record your voice and build confidence while improving retention.</p>
              </div>
              <div className="p-4 bg-[#f8fbf9] border border-[#dbe5df] rounded-xl text-left">
                <span className="text-xl">✍️</span>
                <h3 className="font-extrabold text-[#173321] font-poppins text-xs mt-1 mb-0.5">Written Explanation</h3>
                <p className="text-[10px] font-bold text-[#5c6f61] leading-tight">Write everything you remember without looking at your notes.</p>
              </div>
              <div className="p-4 bg-[#f8fbf9] border border-[#dbe5df] rounded-xl text-left">
                <span className="text-xl">🎥</span>
                <h3 className="font-extrabold text-[#173321] font-poppins text-xs mt-1 mb-0.5">Video Setup</h3>
                <p className="text-[10px] font-bold text-[#5c6f61] leading-tight">Coming Soon! Teach using expressions &amp; develop speech skills.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Feynman Waveform */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="cartoon-card p-6 bg-white text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-[#fff7ed] border border-[#f2780f]/30 flex items-center justify-center text-3xl mb-4">
                🤖
              </div>
              <p className="text-xs font-black text-[#173321] font-poppins">Buddy Mascot Listening...</p>

              <div className="flex justify-center items-center gap-1.5 h-12 my-6">
                {[4, 8, 12, 6, 14, 10, 4, 8, 12, 6].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h * 2.5}px` }}
                    className="w-1.5 bg-[#f2780f] rounded-full"
                  />
                ))}
              </div>

              <div className="w-full p-3.5 bg-[#f8fbf9] border border-[#dbe5df] rounded-2xl text-left">
                <p className="text-[10px] text-[#5c6f61] font-extrabold uppercase">Feynman Technique benefits</p>
                <ul className="text-xs font-bold text-[#173321] mt-1.5 space-y-1">
                  <li>🧠 Improves Memory Retention</li>
                  <li>💬 Builds Communication Skills</li>
                  <li>🎯 Reveals Knowledge Gaps</li>
                  <li>🌟 Boosts Confidence</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section 3: Parent Guidance Centre */}
      <section className="py-20 px-4 md:px-8 border-b border-[#dbe5df] bg-[#e4f3ff]/50 relative overflow-hidden text-left">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="cartoon-card p-6 bg-white"
            >
              <h3 className="font-extrabold text-[#014f8d] font-poppins text-sm border-b border-[#dbe5df] pb-3 mb-4">
                Parent Guidance Centre
              </h3>

              <div className="space-y-3">
                <div className="p-3 bg-[#f2fff8] border border-[#0f5d3b]/20 rounded-xl text-left">
                  <p className="text-[9px] font-black text-[#0f5d3b]">WEEKLY RECOMMENDATION</p>
                  <p className="text-xs font-bold text-[#173321] mt-0.5">
                    "Appreciate the daily efforts they show in notes revision rather than expecting full marks on mock tests."
                  </p>
                </div>

                <div className="p-3 bg-[#f8fbf9] border border-[#dbe5df] rounded-xl text-left text-[11px] font-bold text-[#5c6f61] space-y-1.5">
                  <p className="text-[#173321] font-black">🎓 Stress Buster Checklist:</p>
                  <p>✔ Maintain regular sleep times</p>
                  <p>✔ Encourage simple study gaps</p>
                  <p>✔ Positive reinforcing talks</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-white border border-[#014f8d]/20 rounded-full px-4 py-1 font-extrabold text-[#014f8d] text-xs md:text-sm">
              <span>❤️ Because Every Child Needs Support, Not Pressure</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#173321] leading-tight">
              Parent Guidance Centre
            </h2>

            <p className="text-sm md:text-base font-medium text-[#5c6f61] leading-relaxed">
              Board exams can be stressful—not just for students, but for parents too. Sometimes, a few encouraging words can make a bigger difference than hours of studying. Our Parent Guidance Centre helps families create a healthy, positive, and motivating environment where children can perform at their best without pressure.
            </p>

            <div className="p-5 bg-white border border-[#dbe5df] rounded-2xl">
              <h3 className="font-extrabold text-xs text-[#014f8d] uppercase mb-2">🤝 Parents Will Receive Guidance On:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-bold text-[#5c6f61]">
                <p>• How to motivate instead of pressuring</p>
                <p>• Encouraging confidence during stress</p>
                <p>• Understanding exam stress and anxiety</p>
                <p>• Creating a peaceful study environment</p>
                <p>• Appreciating effort instead of only marks</p>
                <p>• Building healthy study routines</p>
                <p>• Supporting emotional well-being</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Section 4: My Mistake Book */}
      <section className="py-20 px-4 md:px-8 border-b border-[#dbe5df] bg-white relative overflow-hidden text-left">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-left space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-[#d4f5e3] border border-[#0f5d3b]/20 rounded-full px-4 py-1 font-extrabold text-[#0f5d3b] text-xs md:text-sm">
              <span>📖 Every Mistake is a Step Towards Success</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-[#173321] leading-tight">
              My Mistake Book
            </h2>

            <p className="text-sm md:text-base font-medium text-[#5c6f61] leading-relaxed">
              Top scorers don't avoid mistakes. They learn from them. The <strong>Mistake Book</strong> is your personal learning diary where every incorrect answer becomes an opportunity to improve. Instead of forgetting what went wrong, you'll build a collection of lessons that help you avoid making the same mistake again.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-[#f8fbf9] border border-[#dbe5df] rounded-xl">
                <h3 className="font-extrabold text-xs text-[#0f5d3b] uppercase mb-2">❌ Save Every Mistake:</h3>
                <div className="grid grid-cols-2 gap-1 text-[11px] font-bold text-[#5c6f61]">
                  <p>• Wrong Answers</p>
                  <p>• Difficult Questions</p>
                  <p>• Calculation Errors</p>
                  <p>• Concept Confusion</p>
                  <p>• Time Mistakes</p>
                  <p>• Formula Mistakes</p>
                  <p>• Careless Errors</p>
                </div>
              </div>

              <div className="p-4 bg-[#f8fbf9] border border-[#dbe5df] rounded-xl">
                <h3 className="font-extrabold text-xs text-[#014f8d] uppercase mb-2">💡 Reflect and Improve:</h3>
                <div className="text-[11px] font-bold text-[#5c6f61] space-y-1">
                  <p><strong>1. What happened?</strong> (Calculation slip)</p>
                  <p><strong>2. Why did it happen?</strong> (Hurried near end)</p>
                  <p><strong>3. What did I learn?</strong> (Always verify signs)</p>
                  <p><strong>4. Next time?</strong> (Pace myself better)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="cartoon-card p-6 bg-white"
            >
              <div className="border-b border-[#dbe5df] pb-3 mb-4 flex justify-between items-center text-xs font-black text-[#173321]">
                <span>📖 Mistake Ledger</span>
                <span className="text-[10px] text-[#5c6f61]">Class 10 Math</span>
              </div>

              <div className="space-y-3">
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-left text-xs font-bold text-rose-950">
                  <p className="text-[9px] font-black text-rose-700">INCORRECT MCQ</p>
                  <p className="mt-1">"Discriminant value of 2x² - 4x + 3 = 0 is positive."</p>
                </div>

                <div className="p-3 bg-[#d4f5e3]/50 border border-[#0f5d3b]/20 rounded-xl text-left text-xs font-bold text-[#173321]">
                  <p className="text-[9px] font-black text-[#0f5d3b]">CORRECT ANALYSIS &amp; REMEDIAL</p>
                  <p className="mt-1">D = (-4)² - 4*2*3 = 16 - 24 = -8. Discriminant is negative, so roots are imaginary!</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 md:px-8 bg-[#014f8d] text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold font-poppins text-white mb-14">
            Hear From Our Study Crew!
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="rounded-2xl p-6 bg-white shadow-xl max-w-sm mb-6">
                  <p className="text-[#173321] font-semibold text-sm md:text-base leading-relaxed italic text-left">
                    &ldquo;{test.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full border-2 border-white ${test.avatarColor} flex items-center justify-center text-sm font-black shadow`}>
                    {test.initials}
                  </div>
                  <div className="text-left">
                    <h3 className="font-extrabold text-white font-poppins text-sm md:text-base">{test.author}</h3>
                    <p className="text-xs font-bold text-[#e4f3ff]">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



    </div>
  );
}
