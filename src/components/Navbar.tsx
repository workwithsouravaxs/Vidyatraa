"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Trophy, Compass, Award, User, LogOut, Menu, X, Flame } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [stats, setStats] = useState({
    name: "Rahul",
    xp: 1250,
    coins: 340,
    streak: 5,
    level: 4,
  });

  useEffect(() => {
    const stored = localStorage.getItem("vidyatraa_student");
    if (stored) {
      try {
        const profile = JSON.parse(stored);
        setStats({
          name: profile.name || "Rahul",
          xp: profile.xp || 1250,
          coins: profile.coins || 340,
          streak: profile.streak || 5,
          level: profile.level || 4,
        });
      } catch (e) {
        console.error(e);
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (!isMoreOpen && !isProfileOpen) return;

    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".nav-dropdown-trigger") && !target.closest(".nav-dropdown-content")) {
        setIsMoreOpen(false);
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isMoreOpen, isProfileOpen]);

  const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: Trophy },
    { name: "Study Resources", href: "/resources", icon: BookOpen },
    { name: "AI Practice", href: "/generator", icon: SparklesIcon },
    { name: "Mock Tests", href: "/mock-tests", icon: Award },
    { name: "Doubt Solver", href: "/doubt-solver", icon: Compass },
  ];

  const secondaryNavItems = [
    { name: "Scholarships", href: "/scholarships" },
    { name: "Leaderboard", href: "/leaderboard" },
    { name: "Career Roadmaps", href: "/careers" },
    { name: "Parent View", href: "/parent" },
    { name: "Admin Control", href: "/admin" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("vidyatraa_student");
    router.push("/");
  };

  const isLanding = pathname === "/" || pathname === "/courses";
  const isAuth = pathname === "/auth";

  if (isAuth) return null;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Emerald Bar matching landing header */}
      <div className="bg-[#0f5d3b] text-white text-xs font-semibold py-1.5 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-[#f2fff8]">Vidyatraa Student Learning &amp; Opportunity Portal</span>
          <div className="hidden sm:flex items-center gap-4">
            <Link href="/search" className="hover:text-[#d4f5e3] transition-colors">
              Scholarships
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/courses" className="hover:text-[#d4f5e3] transition-colors">
              Board Prep
            </Link>
            <span className="text-white/30">|</span>
            <Link href="/contact" className="hover:text-[#d4f5e3] transition-colors">
              Help Desk
            </Link>
          </div>
        </div>
      </div>

      <nav className="bg-white/95 backdrop-blur-md border-b border-[#dbe5df] py-3 px-4 md:px-8 shadow-[0_6px_20px_rgba(15,93,59,0.08)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 select-none group">
            <div className="relative w-9 h-9 border-2 border-[#0f5d3b] rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform shrink-0 bg-white">
              <Image
                src="/footer_logo.jpeg"
                alt="Vidyatraa Logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span className="text-2xl font-extrabold font-poppins tracking-tight text-[#173321]">
              Vidya<span className="text-[#0f5d3b]">traa</span>
            </span>
          </Link>

          {/* Desktop Navigation Links for Landing Pages */}
          {isLanding && (
            <div className="hidden lg:flex items-center gap-6 text-xs font-bold uppercase tracking-wider text-[#173321]">
              <Link href="/about" className="hover:text-[#0f5d3b] transition-colors">About Us</Link>
              <Link href="/contact" className="hover:text-[#0f5d3b] transition-colors">Contact Us</Link>
              <Link href="/scholarships" className="hover:text-[#0f5d3b] transition-colors">Find Scholarships</Link>
              <Link href="/courses" className="hover:text-[#0f5d3b] transition-colors">Courses</Link>
            </div>
          )}

          {/* Desktop Navigation Links */}
          {!isLanding && (
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-full font-bold text-xs uppercase tracking-wide transition-all ${
                      isActive
                        ? "bg-[#0f5d3b] text-white shadow-[0_6px_16px_rgba(15,93,59,0.2)]"
                        : "text-[#173321] hover:bg-[#f2fff8] hover:text-[#0f5d3b]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              {/* Dropdown for More */}
              <div
                className="relative"
                onMouseLeave={() => setIsMoreOpen(false)}
              >
                <button
                  onClick={() => setIsMoreOpen(!isMoreOpen)}
                  className={`nav-dropdown-trigger flex items-center gap-1 px-3.5 py-2 rounded-full font-bold text-xs uppercase tracking-wide text-[#173321] hover:bg-[#f2fff8] hover:text-[#0f5d3b] focus:outline-none cursor-pointer ${
                    isMoreOpen ? "bg-[#f2fff8] text-[#0f5d3b]" : ""
                  }`}
                >
                  <span>More</span>
                  <span className="text-[10px]">▼</span>
                </button>

                <AnimatePresence>
                  {isMoreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.12, ease: "easeOut" }}
                      className="nav-dropdown-content absolute right-0 mt-2 w-48 bg-white border border-[#dbe5df] rounded-2xl shadow-[0_14px_32px_rgba(15,93,59,0.14)] p-2 z-50 flex flex-col gap-1 text-left"
                    >
                      {secondaryNavItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsMoreOpen(false)}
                          className="block px-3 py-2 rounded-xl font-bold text-xs text-[#173321] hover:bg-[#f2fff8] hover:text-[#0f5d3b] transition-colors"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Right Section: Gamification stats */}
          <div className="flex items-center gap-2 md:gap-3">
            {isLanding ? (
              <div className="flex items-center gap-3">
                <Link href="/auth?mode=login" className="font-bold text-[#014f8d] hover:text-[#0f5d3b] transition-colors text-xs uppercase tracking-wider">
                  Login
                </Link>
                <Link href="/auth?mode=signup" className="rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 shadow-sm transition-all">
                  Join Now
                </Link>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-1.5 md:gap-2">
                  {/* Level */}
                  <div className="hidden sm:flex items-center gap-1 text-[#014f8d] bg-[#e4f3ff] border border-[#014f8d]/20 py-1 px-2.5 rounded-full font-bold text-xs">
                    <span>Lvl {stats.level}</span>
                  </div>

                  {/* XP */}
                  <div className="flex items-center gap-1 text-[#0f5d3b] bg-[#d4f5e3] border border-[#0f5d3b]/20 py-1 px-2.5 rounded-full font-bold text-xs">
                    <span>⭐ {stats.xp}</span>
                  </div>

                  {/* Coins */}
                  <div className="flex items-center gap-1 text-[#f2780f] bg-[#fff7ed] border border-[#f2780f]/25 py-1 px-2.5 rounded-full font-bold text-xs">
                    <span>🪙 {stats.coins}</span>
                  </div>

                  {/* Streak */}
                  <div className="flex items-center gap-1 text-[#f2780f] bg-[#fff7ed] border border-[#f2780f]/25 py-1 px-2.5 rounded-full font-bold text-xs animate-bounce-slow">
                    <Flame className="w-3.5 h-3.5 fill-[#f2780f] text-[#f2780f]" />
                    <span>{stats.streak}d</span>
                  </div>
                </div>

                {/* Profile Menu Dropdown */}
                <div
                  className="relative"
                  onMouseLeave={() => setIsProfileOpen(false)}
                >
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="nav-dropdown-trigger flex items-center justify-center bg-[#0f5d3b] text-white rounded-full w-9 h-9 hover:bg-[#0a4229] transition-colors focus:outline-none cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.12, ease: "easeOut" }}
                        className="nav-dropdown-content absolute right-0 mt-2 w-48 bg-white border border-[#dbe5df] rounded-2xl shadow-[0_14px_32px_rgba(15,93,59,0.14)] p-2 z-50 text-left"
                      >
                        <div className="px-3 py-2 border-b border-[#dbe5df] mb-1">
                          <p className="font-bold text-[10px] text-[#5c6f61]">LOGGED IN AS</p>
                          <p className="font-extrabold text-xs text-[#173321] truncate">{stats.name}</p>
                        </div>
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 px-3 py-2 rounded-xl font-bold text-xs text-rose-600 hover:bg-rose-50 text-left transition-colors cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Log Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="lg:hidden p-2 rounded-xl border border-[#dbe5df] text-[#0f5d3b] hover:bg-[#f2fff8] focus:outline-none cursor-pointer"
                >
                  {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Drawer Slide-down */}
        <AnimatePresence>
          {isOpen && !isLanding && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="lg:hidden border-t border-[#dbe5df] mt-3 py-3 flex flex-col gap-2 overflow-hidden text-left"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-bold text-sm ${
                      isActive ? "bg-[#0f5d3b] text-white" : "text-[#173321] hover:bg-[#f2fff8]"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="border-t border-[#dbe5df] my-1"></div>
              {secondaryNavItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-2.5 rounded-xl font-bold text-sm text-[#5c6f61] hover:bg-[#f2fff8] hover:text-[#0f5d3b]"
                >
                  {item.name}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

function SparklesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
      <path d="m5 3 1 2.5L8.5 6 6 7 5 9.5 4 7 1.5 6 4 5Z" />
      <path d="m19 17 1 2.5 2.5.5-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" />
    </svg>
  );
}
