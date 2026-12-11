"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowLeft,
  MapPin,
  GraduationCap,
  BookOpen,
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  Search,
  ClipboardList,
  Layers,
  BookMarked,
  Loader2,
  AlertCircle,
} from "lucide-react";
import {
  STATES_CATALOG,
  StateCatalogEntry,
  StateMaterialsData,
  MaterialCategoryKey,
  BookItem,
  getTelanganaMaterials,
} from "@/data/studyMaterialsIndex";

type MaterialKind = "textbooks" | "workbooks";
type WizardStep = "state" | "board" | "class" | "books";

interface StudyMaterialModalProps {
  open: boolean;
  initialKind: MaterialKind;
  onClose: () => void;
}

const ITEMS_PER_PAGE = 40;
const stateMaterialsCache = new Map<string, StateMaterialsData>();

const MEDIUM_BADGE_COLORS = [
  "bg-[#e4f3ff] text-[#014f8d]",
  "bg-[#d4f5e3] text-[#0f5d3b]",
  "bg-[#fff7ed] text-[#f2780f]",
  "bg-[#f3e8ff] text-[#6b21a8]",
];

const MEDIUM_HEADER_COLORS = [
  "text-[#014f8d]",
  "text-[#0f5d3b]",
  "text-[#c25906]",
  "text-[#6b21a8]",
];

function shortMediumLabel(medium: string): string {
  return medium.replace(/\s+Medium$/i, "");
}

export default function StudyMaterialModal({ open, initialKind, onClose }: StudyMaterialModalProps) {
  return (
    <AnimatePresence>
      {open && <StudyMaterialModalContent key={initialKind} initialKind={initialKind} onClose={onClose} />}
    </AnimatePresence>
  );
}

function StudyMaterialModalContent({
  initialKind,
  onClose,
}: {
  initialKind: MaterialKind;
  onClose: () => void;
}) {
  const [step, setStep] = useState<WizardStep>("state");
  const [selectedState, setSelectedState] = useState<StateCatalogEntry | null>(null);
  const [selectedBoard, setSelectedBoard] = useState<string>("");
  const [selectedClassId, setSelectedClassId] = useState<string>("");
  const [materialKind, setMaterialKind] = useState<MaterialCategoryKey>(initialKind);
  const [selectedMedium, setSelectedMedium] = useState<string>("all");
  const [stateSearch, setStateSearch] = useState<string>("");
  const [bookSearch, setBookSearch] = useState<string>("");
  const [expandedMediums, setExpandedMediums] = useState<Record<string, number>>({});

  const [stateData, setStateData] = useState<StateMaterialsData | null>(null);
  const [loadingState, setLoadingState] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadStateMaterials = async (entry: StateCatalogEntry) => {
    if (entry.slug === "telangana") {
      const tg = stateMaterialsCache.get("telangana") ?? getTelanganaMaterials();
      stateMaterialsCache.set("telangana", tg);
      setStateData(tg);
      setLoadingState(false);
      setLoadError(null);
      return;
    }

    const cached = stateMaterialsCache.get(entry.slug);
    if (cached) {
      setStateData(cached);
      setLoadingState(false);
      setLoadError(null);
      return;
    }

    setStateData(null);
    setLoadingState(true);
    setLoadError(null);

    try {
      const res = await fetch(`/data/materials/${entry.slug}.json`);
      if (!res.ok) {
        throw new Error(`Failed to load materials (${res.status})`);
      }
      const data = (await res.json()) as StateMaterialsData;
      stateMaterialsCache.set(entry.slug, data);
      setStateData(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : "Could not load study materials.");
    } finally {
      setLoadingState(false);
    }
  };

  const handleSelectState = (entry: StateCatalogEntry) => {
    if (!entry.available) return;
    setSelectedState(entry);
    setSelectedBoard("");
    setSelectedClassId("");
    setStep("board");
    void loadStateMaterials(entry);
  };

  const filteredStates = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return STATES_CATALOG;
    return STATES_CATALOG.filter(
      (st) => st.name.toLowerCase().includes(q) || st.note.toLowerCase().includes(q)
    );
  }, [stateSearch]);

  const classData = useMemo(() => {
    if (!stateData || !selectedClassId) return null;
    return stateData.classes.find((c) => c.id === selectedClassId) ?? null;
  }, [stateData, selectedClassId]);

  const categoryTotals = useMemo(() => {
    const totals: Record<MaterialCategoryKey, number> = {
      textbooks: 0,
      workbooks: 0,
      practice: 0,
      resources: 0,
      handbooks: 0,
    };
    let hasWorkbookItems = false;
    let hasWorksheetItems = false;

    if (classData) {
      for (const med of classData.mediums) {
        for (const key of Object.keys(totals) as MaterialCategoryKey[]) {
          const list = med.categories[key] ?? [];
          totals[key] += list.length;
          if (key === "workbooks") {
            for (const item of list) {
              if (item.tag === "Worksheet") hasWorksheetItems = true;
              else hasWorkbookItems = true;
            }
          }
        }
      }
    }

    let workbooksLabel = "Workbooks";
    if (hasWorksheetItems && hasWorkbookItems) workbooksLabel = "Workbooks & Worksheets";
    else if (hasWorksheetItems && !hasWorkbookItems) workbooksLabel = "Worksheets";

    return { totals, workbooksLabel };
  }, [classData]);

  const availableTabs = useMemo(() => {
    const tabs: {
      key: MaterialCategoryKey;
      label: string;
      count: number;
      activeClass: string;
      hoverClass: string;
      icon: typeof BookOpen;
    }[] = [
      {
        key: "textbooks",
        label: "Textbooks",
        count: categoryTotals.totals.textbooks,
        activeClass: "bg-[#0f5d3b] text-white shadow-sm",
        hoverClass: "bg-[#f8fbf9] text-[#173321] hover:bg-[#d4f5e3]",
        icon: BookOpen,
      },
      {
        key: "workbooks",
        label: categoryTotals.workbooksLabel,
        count: categoryTotals.totals.workbooks,
        activeClass: "bg-[#f2780f] text-white shadow-sm",
        hoverClass: "bg-[#f8fbf9] text-[#173321] hover:bg-[#fff7ed]",
        icon: FileText,
      },
    ];

    if (categoryTotals.totals.practice > 0) {
      tabs.push({
        key: "practice",
        label: "Q-Banks & Papers",
        count: categoryTotals.totals.practice,
        activeClass: "bg-[#014f8d] text-white shadow-sm",
        hoverClass: "bg-[#f8fbf9] text-[#173321] hover:bg-[#e4f3ff]",
        icon: ClipboardList,
      });
    }
    if (categoryTotals.totals.resources > 0) {
      tabs.push({
        key: "resources",
        label: "Resources",
        count: categoryTotals.totals.resources,
        activeClass: "bg-[#0f5d3b] text-white shadow-sm",
        hoverClass: "bg-[#f8fbf9] text-[#173321] hover:bg-[#d4f5e3]",
        icon: Layers,
      });
    }
    if (categoryTotals.totals.handbooks > 0) {
      tabs.push({
        key: "handbooks",
        label: "Teacher Handbooks",
        count: categoryTotals.totals.handbooks,
        activeClass: "bg-[#475569] text-white shadow-sm",
        hoverClass: "bg-[#f8fbf9] text-[#173321] hover:bg-slate-200",
        icon: BookMarked,
      });
    }

    return tabs;
  }, [categoryTotals]);

  const activeCategoryMediums = useMemo(() => {
    if (!classData) return [];
    const nonEmpty = classData.mediums.filter(
      (m) => (m.categories[materialKind]?.length ?? 0) > 0
    );
    if (nonEmpty.length > 0) return nonEmpty;
    if (classData.mediums.length <= 2) return classData.mediums;
    return [];
  }, [classData, materialKind]);

  const displayedMediums = useMemo(() => {
    if (selectedMedium === "all") return activeCategoryMediums;
    return activeCategoryMediums.filter((m) => m.medium === selectedMedium);
  }, [activeCategoryMediums, selectedMedium]);

  const activeTotalCount = categoryTotals.totals[materialKind];

  const handleBack = () => {
    if (step === "books") setStep("class");
    else if (step === "class") setStep("board");
    else if (step === "board") setStep("state");
  };

  const activeHeaderKindLabel =
    availableTabs.find((t) => t.key === materialKind)?.label ??
    (materialKind === "workbooks" ? "Work Books" : "Text Books");

  const renderBookList = (items: BookItem[], mediumName: string, mediumColor: string) => {
    const q = bookSearch.trim().toLowerCase();
    const filtered = q
      ? items.filter(
          (b) =>
            b.title.toLowerCase().includes(q) ||
            b.meta.toLowerCase().includes(q) ||
            (b.tag && b.tag.toLowerCase().includes(q))
        )
      : items;

    if (filtered.length === 0) {
      return (
        <div className="p-4 rounded-2xl bg-[#f8fbf9] border border-dashed border-[#dbe5df] text-xs font-semibold text-[#5c6f61] italic">
          {q
            ? `No items matching "${bookSearch.trim()}" in ${mediumName}.`
            : `Not published by ${selectedBoard || selectedState?.name || "this board"} for this class.`}
        </div>
      );
    }

    const limit = q ? filtered.length : expandedMediums[mediumName] ?? ITEMS_PER_PAGE;
    const visible = filtered.slice(0, limit);
    const remaining = filtered.length - visible.length;

    return (
      <div className="space-y-2.5">
        {visible.map((book, idx) => (
          <div
            key={`${book.url}-${idx}`}
            className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-[#dbe5df] hover:border-[#0f5d3b] hover:shadow-sm transition-all"
          >
            <div className="min-w-0">
              <p
                className="text-sm font-extrabold font-poppins text-[#173321] truncate"
                title={book.title}
              >
                {book.title}
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                {book.meta && (
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${mediumColor}`}>
                    {book.meta}
                  </span>
                )}
                {book.tag && (
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                    {book.tag}
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0f5d3b] hover:bg-[#0a4229] text-white text-xs font-bold transition-colors"
                title={`Open ${book.title} PDF`}
              >
                <Download size={13} />
                <span>PDF</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>
        ))}
        {remaining > 0 && (
          <button
            type="button"
            onClick={() =>
              setExpandedMediums((prev) => ({
                ...prev,
                [mediumName]: limit + ITEMS_PER_PAGE,
              }))
            }
            className="w-full py-2.5 rounded-2xl bg-white border border-[#dbe5df] hover:border-[#0f5d3b] text-xs font-extrabold text-[#0f5d3b] transition-colors cursor-pointer"
          >
            Show {Math.min(ITEMS_PER_PAGE, remaining)} more ({remaining} remaining)
          </button>
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#173321]/65 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.94, y: 18, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.94, y: 18, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full bg-white border border-[#dbe5df] rounded-3xl shadow-2xl overflow-hidden text-left flex flex-col max-h-[88vh] ${
          step === "books"
            ? "max-w-4xl"
            : step === "state" || step === "class"
            ? "max-w-2xl"
            : "max-w-xl"
        }`}
      >
            {/* Header Bar */}
            <div className="bg-[#0f5d3b] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#d4f5e3] mb-1">
                  <span>{activeHeaderKindLabel}</span>
                  {selectedState && (
                    <>
                      <span>›</span>
                      <span>{selectedState.name}</span>
                    </>
                  )}
                  {selectedBoard && (
                    <>
                      <span>›</span>
                      <span>{selectedBoard}</span>
                    </>
                  )}
                  {classData && (
                    <>
                      <span>›</span>
                      <span>{classData.label}</span>
                    </>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-poppins">
                  {step === "state" && "Select Your State"}
                  {step === "board" && "Select Your Education Board"}
                  {step === "class" && "Select Your Class"}
                  {step === "books" && classData && `${classData.label} — ${activeHeaderKindLabel}`}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Modal"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0f5d3b] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Step Body */}
            <div className="p-6 overflow-y-auto space-y-5 bg-[#f8fbf9]">
              {/* Back button */}
              {step !== "state" && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#014f8d] hover:text-[#0f5d3b] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>
                    Back to {step === "board" ? "States" : step === "class" ? "Boards" : "Classes"}
                  </span>
                </button>
              )}

              {/* STEP 1: STATE POPUP */}
              {step === "state" && (
                <div className="space-y-4">
                  <div className="relative">
                    <Search
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5c6f61]"
                    />
                    <input
                      type="text"
                      value={stateSearch}
                      onChange={(e) => setStateSearch(e.target.value)}
                      placeholder="Search your state (e.g. Telangana, Andhra Pradesh, Maharashtra)..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#dbe5df] focus:border-[#0f5d3b] focus:outline-none text-sm font-semibold text-[#173321] placeholder:text-[#5c6f61]/70"
                    />
                  </div>

                  {filteredStates.length === 0 ? (
                    <div className="p-6 rounded-2xl bg-white border border-dashed border-[#dbe5df] text-center text-sm font-semibold text-[#5c6f61]">
                      No states found matching &ldquo;{stateSearch}&rdquo;.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {filteredStates.map((st) => (
                        <button
                          key={st.slug}
                          type="button"
                          disabled={!st.available}
                          onClick={() => handleSelectState(st)}
                          className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                            st.available
                              ? "bg-white border-[#0f5d3b]/30 hover:border-[#0f5d3b] hover:shadow-md cursor-pointer group"
                              : "bg-white/60 border-[#dbe5df] opacity-60 cursor-not-allowed"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                st.available
                                  ? "bg-[#d4f5e3] text-[#0f5d3b]"
                                  : "bg-slate-100 text-slate-400"
                              }`}
                            >
                              <MapPin size={18} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-extrabold font-poppins text-[#173321] truncate">
                                {st.name}
                              </p>
                              <p
                                className={`text-[11px] font-bold truncate ${
                                  st.available ? "text-[#0f5d3b]" : "text-[#5c6f61]"
                                }`}
                              >
                                {st.note}
                              </p>
                            </div>
                          </div>
                          {st.available && (
                            <ChevronRight
                              size={18}
                              className="text-[#0f5d3b] group-hover:translate-x-0.5 transition-transform shrink-0"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: BOARD POPUP */}
              {step === "board" && selectedState && (
                <div className="space-y-3">
                  {selectedState.boards.map((board) => (
                    <button
                      key={board.name}
                      type="button"
                      disabled={!board.available}
                      onClick={() => {
                        if (!board.available) return;
                        setSelectedBoard(board.name);
                        setStep("class");
                      }}
                      className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-4 ${
                        board.available
                          ? "bg-white border-[#014f8d]/30 hover:border-[#014f8d] hover:shadow-md cursor-pointer group"
                          : "bg-white/60 border-[#dbe5df] opacity-60 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                            board.available
                              ? "bg-[#e4f3ff] text-[#014f8d]"
                              : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          <GraduationCap size={20} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-base font-extrabold font-poppins text-[#173321]">
                            {board.name}
                          </p>
                          <p className="text-xs font-semibold text-[#5c6f61]">{board.note}</p>
                        </div>
                      </div>
                      {board.available ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#d4f5e3] text-[#0f5d3b] text-xs font-bold shrink-0">
                          <CheckCircle2 size={13} />
                          <span>Select</span>
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-[#5c6f61] text-[11px] font-bold shrink-0">
                          Coming Soon
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* STEP 3: CLASS POPUP */}
              {step === "class" && (
                <>
                  {loadingState ? (
                    <div className="py-12 flex flex-col items-center justify-center gap-3 text-center">
                      <Loader2 size={28} className="text-[#0f5d3b] animate-spin" />
                      <p className="text-sm font-bold text-[#173321]">
                        Loading {selectedState?.name} study materials...
                      </p>
                    </div>
                  ) : loadError ? (
                    <div className="p-6 rounded-2xl bg-white border border-rose-200 text-center space-y-3">
                      <AlertCircle size={24} className="text-rose-600 mx-auto" />
                      <p className="text-sm font-bold text-[#173321]">{loadError}</p>
                      <button
                        type="button"
                        onClick={() => selectedState && void loadStateMaterials(selectedState)}
                        className="px-4 py-2 rounded-full bg-[#0f5d3b] text-white text-xs font-bold cursor-pointer"
                      >
                        Retry
                      </button>
                    </div>
                  ) : stateData ? (
                    <div
                      className={`grid gap-3 ${
                        stateData.classes.length <= 10
                          ? "grid-cols-2 sm:grid-cols-5"
                          : "grid-cols-2 sm:grid-cols-4"
                      }`}
                    >
                      {stateData.classes.map((cls) => (
                        <button
                          key={cls.id}
                          type="button"
                          onClick={() => {
                            setSelectedClassId(cls.id);
                            setSelectedMedium("all");
                            setBookSearch("");
                            setExpandedMediums({});
                            // Keep initialKind ('textbooks' or 'workbooks'); if somehow on an optional tab
                            // that doesn't exist for this class, reset to 'textbooks'.
                            const hasCurrent = cls.mediums.some(
                              (m) => (m.categories[materialKind]?.length ?? 0) > 0
                            );
                            if (
                              materialKind !== "textbooks" &&
                              materialKind !== "workbooks" &&
                              !hasCurrent
                            ) {
                              setMaterialKind("textbooks");
                            }
                            setStep("books");
                          }}
                          className="p-4 rounded-2xl bg-white border border-[#dbe5df] hover:border-[#0f5d3b] hover:bg-[#f2fff8] hover:shadow-md transition-all text-center cursor-pointer group flex flex-col items-center justify-center"
                        >
                          <div className="w-10 h-10 rounded-full bg-[#0f5d3b] text-white font-extrabold font-poppins text-xs flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform">
                            {cls.badge}
                          </div>
                          <p className="text-xs sm:text-sm font-extrabold font-poppins text-[#173321] leading-snug">
                            {cls.label}
                          </p>
                          <p className="text-[10px] font-bold text-[#014f8d] mt-1">
                            {cls.totalCount.toLocaleString()} PDFs
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : null}
                </>
              )}

              {/* STEP 4: TEXTBOOKS, WORKBOOKS & RESOURCES VIEW */}
              {step === "books" && classData && stateData && (
                <div className="space-y-5">
                  {/* Switchers: Categories & Medium Filter */}
                  <div className="flex flex-col gap-3 bg-white p-3.5 rounded-2xl border border-[#dbe5df]">
                    <div className="flex flex-wrap items-center gap-2">
                      {availableTabs.map((tab) => {
                        const TabIcon = tab.icon;
                        const active = materialKind === tab.key;
                        return (
                          <button
                            key={tab.key}
                            type="button"
                            onClick={() => {
                              setMaterialKind(tab.key);
                              setSelectedMedium("all");
                              setBookSearch("");
                              setExpandedMediums({});
                            }}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                              active ? tab.activeClass : tab.hoverClass
                            }`}
                          >
                            <TabIcon size={14} />
                            <span>
                              {tab.label} ({tab.count.toLocaleString()})
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {activeCategoryMediums.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold pt-1 border-t border-[#dbe5df]/70">
                        <button
                          type="button"
                          onClick={() => setSelectedMedium("all")}
                          className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                            selectedMedium === "all"
                              ? "bg-[#014f8d] text-white"
                              : "bg-[#f8fbf9] text-[#5c6f61] hover:text-[#173321]"
                          }`}
                        >
                          All Media
                        </button>
                        {activeCategoryMediums.map((m) => (
                          <button
                            key={m.medium}
                            type="button"
                            onClick={() => setSelectedMedium(m.medium)}
                            className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                              selectedMedium === m.medium
                                ? "bg-[#014f8d] text-white"
                                : "bg-[#f8fbf9] text-[#5c6f61] hover:text-[#173321]"
                            }`}
                          >
                            {shortMediumLabel(m.medium)}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeTotalCount > 12 && (
                      <div className="relative pt-1">
                        <Search
                          size={15}
                          className="absolute left-3.5 top-[calc(50%+2px)] -translate-y-1/2 text-[#5c6f61]"
                        />
                        <input
                          type="text"
                          value={bookSearch}
                          onChange={(e) => setBookSearch(e.target.value)}
                          placeholder={`Filter ${activeTotalCount.toLocaleString()} ${activeHeaderKindLabel.toLowerCase()} by subject or title...`}
                          className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#f8fbf9] border border-[#dbe5df] focus:border-[#0f5d3b] focus:bg-white focus:outline-none text-xs font-semibold text-[#173321] placeholder:text-[#5c6f61]/70"
                        />
                      </div>
                    )}
                  </div>

                  {/* Books Columns */}
                  {displayedMediums.length === 0 ? (
                    <div className="p-6 rounded-2xl bg-white border border-dashed border-[#dbe5df] text-center text-xs font-semibold text-[#5c6f61] italic">
                      No {activeHeaderKindLabel.toLowerCase()} published by{" "}
                      {selectedBoard || selectedState?.name} for {classData.label}.
                    </div>
                  ) : (
                    <div
                      className={`grid gap-5 ${
                        displayedMediums.length > 1
                          ? "grid-cols-1 md:grid-cols-2"
                          : "grid-cols-1"
                      }`}
                    >
                      {displayedMediums.map((med, idx) => {
                        const items = med.categories[materialKind] ?? [];
                        const badgeColor = MEDIUM_BADGE_COLORS[idx % MEDIUM_BADGE_COLORS.length];
                        const headerColor = MEDIUM_HEADER_COLORS[idx % MEDIUM_HEADER_COLORS.length];

                        return (
                          <div key={med.medium} className="space-y-3">
                            <div className="flex items-center justify-between px-1">
                              <h4
                                className={`text-sm font-extrabold font-poppins uppercase tracking-wide ${headerColor}`}
                              >
                                {med.medium}
                              </h4>
                              <span className="text-xs font-bold text-[#5c6f61]">
                                {items.length.toLocaleString()} items
                              </span>
                            </div>
                            {renderBookList(items, med.medium, badgeColor)}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <p className="text-[11px] text-[#5c6f61] text-center pt-2">
                    {stateData.footerNote}
                  </p>
                </div>
              )}
            </div>
      </motion.div>
    </motion.div>
  );
}
