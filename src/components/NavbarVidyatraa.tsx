'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import { Button, Drawer, Dropdown, MenuProps } from 'antd';
import {
  Menu as MenuIcon,
  User as UserIcon,
  X,
  Search,
  Bookmark,
  Bell,
  LogOut,
  LayoutDashboard,
  Shield,
  ChevronDown,
  BookOpen,
  Briefcase,
  Award,
  Sparkles,
  Phone,
  Mail,
} from 'lucide-react';

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const [visible, setVisible] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);

  const isAdmin = profile?.role === 'admin' || profile?.role === 'super_admin';

  useEffect(() => {
    const onScroll = () => {
      setIsCompact(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const exploreDropdownItems = [
    { label: 'Eligibility Checker', href: '/eligibility', icon: <Bell size={15} /> },
    { label: 'AI Doubt Solver', href: '/doubt-solver', icon: <Sparkles size={15} /> },
    { label: 'Mock Tests', href: '/mock-tests', icon: <Award size={15} /> },
    { label: 'Study Resources', href: '/resources', icon: <BookOpen size={15} /> },
    { label: 'Career Roadmaps', href: '/careers', icon: <Briefcase size={15} /> },
  ];

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'dashboard',
      label: <Link href={isAdmin ? '/admin' : '/dashboard'}>Dashboard</Link>,
      icon: isAdmin ? <Shield size={16} className="text-[#0f5d3b]" /> : <LayoutDashboard size={16} />,
    },
    {
      key: 'profile',
      label: <Link href="/profile">Profile</Link>,
      icon: <UserIcon size={16} />,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Logout',
      icon: <LogOut size={16} />,
      danger: true,
      onClick: () => signOut(),
    },
  ];

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Top Emerald Utility Bar (Solid #0f5d3b matching pallaviinternationalschool.com) */}
      <div className="bg-[#0f5d3b] text-white shadow-[0_6px_20px_rgba(10,66,41,0.18)]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_minmax(320px,560px)_1fr] items-center gap-2 lg:gap-4 px-4 sm:px-7 py-2 text-xs font-semibold">
          {/* Left Utility Links */}
          <div className="hidden lg:flex items-center flex-wrap">
            <Link href="/eligibility" className="pr-3 text-white/95 hover:text-[#d4f5e3] transition-colors border-r border-white/30 leading-none">
              Eligibility
            </Link>
            <Link href="/search" className="px-3 text-white/95 hover:text-[#d4f5e3] transition-colors border-r border-white/30 leading-none">
              Scholarships
            </Link>
            <Link href="/internships" className="px-3 text-white/95 hover:text-[#d4f5e3] transition-colors border-r border-white/30 leading-none">
              Internships
            </Link>
            <Link href="/contact" className="pl-3 text-white/95 hover:text-[#d4f5e3] transition-colors leading-none">
              Help Desk
            </Link>
          </div>

          {/* Center Scrolling Announcement Ticker */}
          <div className="topbar-ticker overflow-hidden whitespace-nowrap lg:border-x lg:border-white/20 lg:px-4">
            <div className="topbar-ticker-track text-[12px] sm:text-[13px] font-semibold text-[#f2fff8]">
              <span>AI Scholarship Matcher Live • Verified Grants Across India</span>
              <span>Class 10 Board Prep &amp; Diagnostic Mock Tests 100% Free</span>
              <span>Student Micro-Internships Open • Build Skills &amp; Earn Stipends</span>
              <span>AI Scholarship Matcher Live • Verified Grants Across India</span>
              <span>Class 10 Board Prep &amp; Diagnostic Mock Tests 100% Free</span>
            </div>
          </div>

          {/* Right Contact & Quick Action Icons */}
          <div className="hidden lg:flex items-center justify-end gap-2">
            <a
              href="mailto:workwithsouravaxs@gmail.com"
              title="Email Vidyatraa"
              className="inline-flex items-center justify-center w-7 h-7 rounded border border-white/30 bg-white/10 hover:bg-white/25 text-white transition-all"
            >
              <Mail size={13} />
            </a>
            <Link
              href="/contact"
              title="Contact Support"
              className="inline-flex items-center justify-center w-7 h-7 rounded border border-white/30 bg-white/10 hover:bg-white/25 text-white transition-all"
            >
              <Phone size={13} />
            </Link>
            <Link
              href="/search"
              title="Search Scholarships"
              className="inline-flex items-center justify-center w-7 h-7 rounded border border-white/30 bg-white/10 hover:bg-white/25 text-white transition-all"
            >
              <Search size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Glassmorphic White Navbar (Compacts on Scroll) */}
      <nav
        aria-label="Main navigation"
        className={`w-full bg-white/95 backdrop-blur-md border-b border-[#dbe5df] transition-all duration-300 ${
          isCompact
            ? 'py-2.5 shadow-[0_10px_24px_rgba(15,93,59,0.12)]'
            : 'py-3.5 shadow-[0_6px_20px_rgba(15,58,33,0.06)]'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-7 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 select-none group shrink-0">
            <div
              className={`relative border-2 border-[#0f5d3b] rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition-all duration-300 bg-white ${
                isCompact ? 'w-9 h-9' : 'w-11 h-11'
              }`}
            >
              <Image
                src="/footer_logo.jpeg"
                alt="Vidyatraa Logo"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-extrabold font-poppins tracking-tight text-[#173321] transition-all duration-300 ${
                  isCompact ? 'text-xl' : 'text-2xl'
                }`}
              >
                Vidya<span className="text-[#0f5d3b]">traa</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#014f8d] hidden sm:block">
                Student Success Hub
              </span>
            </div>
          </Link>

          {/* Desktop Menu (Uppercase with animated center-expanding emerald underline) */}
          <div className="hidden lg:flex items-center gap-1 ml-auto">
            {[
              { label: 'Home', href: '/' },
              { label: 'Courses', href: '/courses' },
              { label: 'Scholarships', href: '/search' },
              { label: 'Internships', href: '/internships' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-3 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#173321] hover:text-[#0f5d3b] transition-colors group"
              >
                <span>{item.label}</span>
                <span className="absolute left-3 right-3 bottom-1.5 h-[2px] bg-[#0f5d3b] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
              </Link>
            ))}

            {/* Dropdown Item */}
            <div className="relative group">
              <button
                type="button"
                className="inline-flex items-center gap-1 px-3 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#173321] hover:text-[#0f5d3b] transition-colors cursor-pointer"
              >
                <span>Prep &amp; Tools</span>
                <ChevronDown
                  size={14}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>
              <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute top-full left-1/2 -translate-x-1/2 mt-1 w-60 bg-white border border-[#dbe5df] rounded-2xl shadow-[0_18px_40px_rgba(15,93,59,0.14)] py-2 z-50">
                {exploreDropdownItems.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-[#173321] hover:text-[#0f5d3b] hover:bg-[#f2fff8] transition-colors"
                  >
                    <span className="text-[#014f8d]">{sub.icon}</span>
                    <span>{sub.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {[
              { label: 'About Us', href: '/about' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-3 py-2.5 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#173321] hover:text-[#0f5d3b] transition-colors group"
              >
                <span>{item.label}</span>
                <span className="absolute left-3 right-3 bottom-1.5 h-[2px] bg-[#0f5d3b] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
              </Link>
            ))}

            {/* Auth / Pill CTA */}
            <div className="ml-3 flex items-center gap-2.5">
              {user ? (
                <>
                  <Link
                    href="/dashboard"
                    className="p-2 text-[#5c6f61] hover:text-[#0f5d3b] transition-colors"
                    title="Saved & Dashboard"
                  >
                    <Bookmark size={19} />
                  </Link>
                  <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-xs font-bold uppercase tracking-wider shadow-[0_8px_20px_rgba(15,93,59,0.22)] transition-all cursor-pointer"
                    >
                      <UserIcon size={15} />
                      <span>Account</span>
                    </button>
                  </Dropdown>
                </>
              ) : (
                <>
                  <Link
                    href="/auth?mode=login"
                    className="px-3.5 py-2 text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#014f8d] hover:text-[#0f5d3b] transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth?mode=signup"
                    className="px-5 py-2.5 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-[12.5px] font-bold uppercase tracking-[0.04em] shadow-[0_8px_20px_rgba(15,93,59,0.25)] transition-all"
                  >
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/search"
              className="px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0f5d3b] text-white text-[11px] font-bold uppercase tracking-wider whitespace-nowrap"
            >
              Scholarships
            </Link>
            <button
              onClick={() => setVisible(true)}
              aria-label="Open menu"
              className="p-2 rounded-lg border border-[#dbe5df] text-[#0f5d3b] hover:bg-[#f2fff8] transition-colors cursor-pointer"
            >
              <MenuIcon size={22} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <Drawer
        title={
          <span className="font-poppins font-bold text-[#173321]">
            Vidya<span className="text-[#0f5d3b]">traa</span> Menu
          </span>
        }
        placement="right"
        onClose={() => setVisible(false)}
        open={visible}
        closeIcon={<X size={20} />}
      >
        <div className="flex flex-col space-y-4">
          {[
            { label: 'Home', href: '/' },
            { label: 'Courses & Prep', href: '/courses' },
            { label: 'Find Scholarships', href: '/search' },
            { label: 'Internships', href: '/internships' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-base font-bold text-[#173321] hover:text-[#0f5d3b] py-1"
              onClick={() => setVisible(false)}
            >
              {item.label}
            </Link>
          ))}

          <div className="border-y border-[#dbe5df] py-2">
            <button
              type="button"
              onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
              className="w-full flex items-center justify-between text-base font-bold text-[#173321] py-1 cursor-pointer"
            >
              <span>Prep &amp; Tools</span>
              <ChevronDown
                size={18}
                className={`text-[#0f5d3b] transition-transform ${mobileExploreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {mobileExploreOpen && (
              <div className="mt-2 pl-3 flex flex-col space-y-2.5 border-l-2 border-[#0f5d3b]">
                {exploreDropdownItems.map((sub) => (
                  <Link
                    key={sub.href}
                    href={sub.href}
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#5c6f61] hover:text-[#0f5d3b]"
                    onClick={() => setVisible(false)}
                  >
                    <span className="text-[#014f8d]">{sub.icon}</span>
                    <span>{sub.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="text-base font-bold text-[#173321] hover:text-[#0f5d3b] py-1"
            onClick={() => setVisible(false)}
          >
            About Us
          </Link>
          <Link
            href="/contact"
            className="text-base font-bold text-[#173321] hover:text-[#0f5d3b] py-1"
            onClick={() => setVisible(false)}
          >
            Contact Us
          </Link>

          <hr className="border-[#dbe5df]" />
          {user ? (
            <div className="flex flex-col space-y-3">
              {isAdmin && (
                <Link
                  href="/admin"
                  className="text-base font-bold text-[#0f5d3b] flex items-center gap-2"
                  onClick={() => setVisible(false)}
                >
                  <Shield size={18} />
                  <span>Admin Panel</span>
                </Link>
              )}
              <Link
                href="/dashboard"
                className="text-base font-bold text-[#173321]"
                onClick={() => setVisible(false)}
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                className="text-base font-bold text-[#173321]"
                onClick={() => setVisible(false)}
              >
                Profile
              </Link>
              <Button
                danger
                block
                size="large"
                onClick={() => {
                  signOut();
                  setVisible(false);
                }}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex flex-col space-y-3 pt-2">
              <Link href="/auth?mode=login" className="w-full" onClick={() => setVisible(false)}>
                <Button block size="large" className="rounded-full font-bold cursor-pointer">
                  Login
                </Button>
              </Link>
              <Link href="/auth?mode=signup" className="w-full" onClick={() => setVisible(false)}>
                <Button
                  type="primary"
                  block
                  size="large"
                  className="bg-[#0f5d3b] hover:bg-[#0a4229] rounded-full font-bold cursor-pointer"
                >
                  Join Now
                </Button>
              </Link>
            </div>
          )}
        </div>
      </Drawer>
    </div>
  );
};

export default Navbar;
