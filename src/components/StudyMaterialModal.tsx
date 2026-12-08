"use client";

import React, { useState, useEffect } from "react";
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
} from "lucide-react";
import { TELANGANA_SSC_BOOKS, BookItem } from "@/data/telanganaBooks";

type MaterialKind = "textbooks" | "workbooks";
type WizardStep = "state" | "board" | "class" | "books";

interface StudyMaterialModalProps {
  open: boolean;
  initialKind: MaterialKind;
  onClose: () => void;
}

const STATES_LIST = [
  { name: "Telangana", available: true, note: "157 Official SCERT PDFs (Classes 1–10)" },
  { name: "Andhra Pradesh", available: false, note: "Coming Soon" },
  { name: "Maharashtra", available: false, note: "Coming Soon" },
  { name: "Karnataka", available: false, note: "Coming Soon" },
  { name: "Tamil Nadu", available: false, note: "Coming Soon" },
  { name: "Delhi", available: false, note: "Coming Soon" },
];

const BOARDS_BY_STATE: Record<string, { name: string; available: boolean; note: string }[]> = {
  Telangana: [
    { name: "Telangana SSC Board (SCERT)", available: true, note: "Classes 1–10 • Telugu & English Medium" },
    { name: "CBSE Board", available: false, note: "Coming Soon" },
    { name: "ICSE Board", available: false, note: "Coming Soon" },
  ],
};

export default function StudyMaterialModal({ open, initialKind, onClose }: StudyMaterialModalProps) {
  const [step, setStep] = useState<WizardStep>("state");
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedBoard, setSelectedBoard] = useState<string>("");
  const [selectedClass, setSelectedClass] = useState<number | null>(null);
  const [materialKind, setMaterialKind] = useState<MaterialKind>(initialKind);
  const [selectedMedium, setSelectedMedium] = useState<"english" | "telugu" | "both">("both");

  useEffect(() => {
    if (open) {
      setStep("state");
      setSelectedState("");
      setSelectedBoard("");
      setSelectedClass(null);
      setMaterialKind(initialKind);
      setSelectedMedium("both");
    }
  }, [open, initialKind]);

  const classData = selectedClass
    ? TELANGANA_SSC_BOOKS.find((c) => c.classNum === selectedClass) || null
    : null;

  const handleBack = () => {
    if (step === "books") setStep("class");
    else if (step === "class") setStep("board");
    else if (step === "board") setStep("state");
  };

  const renderBookList = (items: BookItem[], mediumColor: string) => {
    if (items.length === 0) {
      return (
        <div className="p-4 rounded-2xl bg-[#f8fbf9] border border-dashed border-[#dbe5df] text-xs font-semibold text-[#5c6f61] italic">
          Not published by SCERT Telangana for this class.
        </div>
      );
    }

    return (
      <div className="space-y-2.5">
        {items.map((book) => (
          <div
            key={`${book.title}-${book.url}`}
            className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-[#dbe5df] hover:border-[#0f5d3b] hover:shadow-sm transition-all"
          >
            <div className="min-w-0">
              <p className="text-sm font-extrabold font-poppins text-[#173321] truncate">
                {book.title}
              </p>
              <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${mediumColor}`}>
                {book.meta}
              </span>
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
      </div>
    );
  };

  return (
    <AnimatePresence>
      {open && (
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
              step === "books" ? "max-w-4xl" : "max-w-xl"
            }`}
          >
            {/* Header Bar */}
            <div className="bg-[#0f5d3b] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-[#d4f5e3] mb-1">
                  <span>{materialKind === "textbooks" ? "Text Books" : "Work Books"}</span>
                  {selectedState && (
                    <>
                      <span>›</span>
                      <span>{selectedState}</span>
                    </>
                  )}
                  {selectedBoard && (
                    <>
                      <span>›</span>
                      <span>{selectedBoard}</span>
                    </>
                  )}
                  {selectedClass && (
                    <>
                      <span>›</span>
                      <span>Class {selectedClass}</span>
                    </>
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold font-poppins">
                  {step === "state" && "Select Your State"}
                  {step === "board" && "Select Your Education Board"}
                  {step === "class" && "Select Your Class"}
                  {step === "books" && `Class ${selectedClass} — ${materialKind === "textbooks" ? "Textbooks" : "Workbooks"}`}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {STATES_LIST.map((st) => (
                    <button
                      key={st.name}
                      type="button"
                      disabled={!st.available}
                      onClick={() => {
                        if (!st.available) return;
                        setSelectedState(st.name);
                        setStep("board");
                      }}
                      className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between gap-3 ${
                        st.available
                          ? "bg-white border-[#0f5d3b]/30 hover:border-[#0f5d3b] hover:shadow-md cursor-pointer group"
                          : "bg-white/60 border-[#dbe5df] opacity-60 cursor-not-allowed"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            st.available ? "bg-[#d4f5e3] text-[#0f5d3b]" : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          <MapPin size={18} />
                        </div>
                        <div>
                          <p className="text-sm font-extrabold font-poppins text-[#173321]">
                            {st.name}
                          </p>
                          <p
                            className={`text-[11px] font-bold ${
                              st.available ? "text-[#0f5d3b]" : "text-[#5c6f61]"
                            }`}
                          >
                            {st.note}
                          </p>
                        </div>
                      </div>
                      {st.available && (
                        <ChevronRight size={18} className="text-[#0f5d3b] group-hover:translate-x-0.5 transition-transform shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {/* STEP 2: BOARD POPUP */}
              {step === "board" && (
                <div className="space-y-3">
                  {(BOARDS_BY_STATE[selectedState] || []).map((board) => (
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
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                            board.available ? "bg-[#e4f3ff] text-[#014f8d]" : "bg-slate-100 text-slate-400"
                          }`}
                        >
                          <GraduationCap size={20} />
                        </div>
                        <div>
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
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {TELANGANA_SSC_BOOKS.map((cls) => {
                    const totalBooks =
                      cls.englishMedium.textbooks.length +
                      cls.teluguMedium.textbooks.length +
                      cls.englishMedium.workbooks.length +
                      cls.teluguMedium.workbooks.length;
                    return (
                      <button
                        key={cls.classNum}
                        type="button"
                        onClick={() => {
                          setSelectedClass(cls.classNum);
                          setStep("books");
                        }}
                        className="p-4 rounded-2xl bg-white border border-[#dbe5df] hover:border-[#0f5d3b] hover:bg-[#f2fff8] hover:shadow-md transition-all text-center cursor-pointer group"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#0f5d3b] text-white font-extrabold font-poppins text-sm flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform">
                          {cls.classNum}
                        </div>
                        <p className="text-sm font-extrabold font-poppins text-[#173321]">
                          {cls.label}
                        </p>
                        <p className="text-[10px] font-bold text-[#014f8d] mt-0.5">
                          {totalBooks} PDFs
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 4: TEXTBOOKS & WORKBOOKS VIEW */}
              {step === "books" && classData && (
                <div className="space-y-5">
                  {/* Switchers: Textbooks vs Workbooks & Medium Filter */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#dbe5df]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setMaterialKind("textbooks")}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          materialKind === "textbooks"
                            ? "bg-[#0f5d3b] text-white shadow-sm"
                            : "bg-[#f8fbf9] text-[#173321] hover:bg-[#d4f5e3]"
                        }`}
                      >
                        <BookOpen size={14} />
                        <span>
                          Textbooks (
                          {classData.englishMedium.textbooks.length +
                            classData.teluguMedium.textbooks.length}
                          )
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMaterialKind("workbooks")}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                          materialKind === "workbooks"
                            ? "bg-[#f2780f] text-white shadow-sm"
                            : "bg-[#f8fbf9] text-[#173321] hover:bg-[#fff7ed]"
                        }`}
                      >
                        <FileText size={14} />
                        <span>
                          Workbooks (
                          {classData.englishMedium.workbooks.length +
                            classData.teluguMedium.workbooks.length}
                          )
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      {[
                        { id: "both", label: "All Media" },
                        { id: "english", label: "English" },
                        { id: "telugu", label: "Telugu" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedMedium(m.id as "both" | "english" | "telugu")}
                          className={`px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                            selectedMedium === m.id
                              ? "bg-[#014f8d] text-white"
                              : "bg-[#f8fbf9] text-[#5c6f61] hover:text-[#173321]"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Books Columns */}
                  <div
                    className={`grid gap-5 ${
                      selectedMedium === "both" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
                    }`}
                  >
                    {(selectedMedium === "both" || selectedMedium === "english") && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between px-1">
                          <h4 className="text-sm font-extrabold font-poppins text-[#014f8d] uppercase tracking-wide">
                            English Medium
                          </h4>
                          <span className="text-xs font-bold text-[#5c6f61]">
                            {classData.englishMedium[materialKind].length} items
                          </span>
                        </div>
                        {renderBookList(
                          classData.englishMedium[materialKind],
                          "bg-[#e4f3ff] text-[#014f8d]"
                        )}
                      </div>
                    )}

                    {(selectedMedium === "both" || selectedMedium === "telugu") && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between px-1">
                          <h4 className="text-sm font-extrabold font-poppins text-[#0f5d3b] uppercase tracking-wide">
                            Telugu Medium
                          </h4>
                          <span className="text-xs font-bold text-[#5c6f61]">
                            {classData.teluguMedium[materialKind].length} items
                          </span>
                        </div>
                        {renderBookList(
                          classData.teluguMedium[materialKind],
                          "bg-[#d4f5e3] text-[#0f5d3b]"
                        )}
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] text-[#5c6f61] text-center pt-2">
                    Official SCERT Telangana PDFs hosted via DIKSHA (Govt. of India). Click PDF to open or download directly.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
