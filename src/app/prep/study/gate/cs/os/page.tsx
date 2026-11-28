"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Link2, BookOpen, Youtube, FileText, CheckCircle2, ExternalLink } from "lucide-react";

interface Topic {
  name: string;
  weightage: "High" | "Medium" | "Low";
  subtopics: string[];
  pyqLink: string;
}

export default function OperatingSystemsPage() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"syllabus" | "resources" | "pyqs">("syllabus");

  const syllabusChapters: Topic[] = [
    {
      name: "1. System Calls, Processes & Threads",
      weightage: "High",
      subtopics: ["System calls (fork, exec, wait)", "Process states & PCB", "User vs Kernel threads", "Context switching"],
      pyqLink: "https://gateoverflow.in/tag/process-management",
    },
    {
      name: "2. CPU Scheduling",
      weightage: "High",
      subtopics: ["FCFS, SJF, SRTF, Round Robin", "Priority & Multilevel Queue", "Turnaround, Waiting & Response time"],
      pyqLink: "https://gateoverflow.in/tag/cpu-scheduling",
    },
    {
      name: "3. Process Synchronization",
      weightage: "High",
      subtopics: ["Critical Section Problem", "Peterson's & Test-and-Set", "Semaphores & Mutex", "Classic problems (Producer-Consumer, Dining Philosophers)"],
      pyqLink: "https://gateoverflow.in/tag/process-synchronization",
    },
    {
      name: "4. Deadlocks",
      weightage: "Medium",
      subtopics: ["Necessary conditions", "Resource Allocation Graph (RAG)", "Banker's Algorithm", "Prevention, Avoidance & Recovery"],
      pyqLink: "https://gateoverflow.in/tag/deadlock",
    },
    {
      name: "5. Memory Management & Virtual Memory",
      weightage: "High",
      subtopics: ["Contiguous allocation & Fragmentation", "Paging, Multi-level Paging & TLB", "Segmentation", "Page Replacement (FIFO, Optimal, LRU)", "Thrashing & Working Set"],
      pyqLink: "https://gateoverflow.in/tag/virtual-memory",
    },
    {
      name: "6. File Systems & I/O Scheduling",
      weightage: "Medium",
      subtopics: ["File allocation methods (Contiguous, Linked, Indexed)", "Inode structure calculations", "Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK)"],
      pyqLink: "https://gateoverflow.in/tag/file-system",
    },
  ];

  const [completedChapters, setCompletedChapters] = useState<boolean[]>(
    Array(syllabusChapters.length).fill(false)
  );
  const [expandedChapter, setExpandedChapter] = useState<number | null>(0);

  const toggleChapterComplete = (index: number) => {
    setCompletedChapters((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  const completedCount = completedChapters.filter(Boolean).length;
  const progressPercentage = Math.round((completedCount / syllabusChapters.length) * 100);

  const curatedResources = {
    officialAndPyqs: [
      {
        title: "GATE Official Website (Syllabus & Papers)",
        desc: "Official CS/IT syllabus PDF, mock test links, and past question papers.",
        url: "https://gate2026.iitg.ac.in/",
        tag: "Official",
      },
      {
        title: "GateOverflow — Operating Systems PYQs",
        desc: "Topic-wise solved GATE CS previous year questions (1991–Present) with community explanations.",
        url: "https://gateoverflow.in/tag/operating-system",
        tag: "Must Do",
      },
      {
        title: "GO Classes — OS Standard Notes & Quizzes",
        desc: "In-depth conceptual notes and proof-oriented GATE-level practice sets.",
        url: "https://www.goclasses.in/",
        tag: "Notes",
      },
    ],
    youtubePlaylists: [
      {
        title: "Operating System — Neso Academy",
        channel: "Neso Academy",
        desc: "Structured, beginner-friendly visual explanations covering complete GATE concepts.",
        url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS",
      },
      {
        title: "Operating Systems — Gate Smashers",
        channel: "Gate Smashers",
        desc: "Fast-paced numerical solving and exam-oriented shortcuts for CPU & Disk scheduling.",
        url: "https://www.youtube.com/playlist?list=PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p",
      },
      {
        title: "OS Complete Course — Ravindrababu Ravula / Knowledge Gate",
        channel: "Knowledge Gate",
        desc: "Focused on synchronization, semaphores, and tricky GATE numericals.",
        url: "https://www.youtube.com/playlist?list=PLmXKhU9FNesSFvj6gASuWmQd23Ul5omtD",
      },
    ],
    standardBooks: [
      {
        title: "Operating System Concepts (Galvin)",
        author: "Silberschatz, Galvin, Gagne",
        focus: "The standard GATE reference book. Focus on chapters 3–9 and 11–13.",
      },
      {
        title: "Operating Systems: Three Easy Pieces (OSTEP)",
        author: "Remzi & Andrea Arpaci-Dusseau",
        focus: "Free online book; unmatched clarity for Virtualization and Concurrency.",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-black font-[family-name:var(--font-geist-sans)] px-4 sm:px-6 py-8">
      {/* Top Bar */}
      <header className="flex justify-between items-center border-b border-black pb-4 mb-8 relative">
        <button
          onClick={() => router.push("/dashboard")}
          className="absolute left-0 top-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          ← Back
        </button>
        <div className="mx-auto text-center">
          <h1 className="text-2xl font-bold">Operating Systems</h1>
          <p className="text-xs uppercase tracking-widest text-gray-500 mt-0.5">GATE CS / IT Subject Hub</p>
        </div>
        <div className="sm:hidden absolute right-0 top-1/2 -translate-y-1/2">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-black text-xl focus:outline-none">
            ☰
          </button>
        </div>
        <nav className="hidden sm:flex gap-6 text-sm font-medium absolute right-0 top-1/2 -translate-y-1/2">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          <Link href="/syllabus" className="hover:underline">Syllabus</Link>
        </nav>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="sm:hidden mb-6 space-y-2 text-sm font-medium border-b border-black pb-4">
          <Link href="/" className="block underline">Home</Link>
          <Link href="/dashboard" className="block underline">Dashboard</Link>
          <Link href="/syllabus" className="block underline">Syllabus</Link>
        </div>
      )}

      {/* Subject Overview & Quick Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-black text-white p-4 rounded-lg">
          <h4 className="text-xs uppercase tracking-wide text-gray-300 mb-1">Avg. GATE Weightage</h4>
          <p className="text-xl font-bold">8 – 10 Marks</p>
        </div>
        <div className="border border-black p-4 rounded-lg">
          <h4 className="text-xs uppercase tracking-wide text-gray-500 mb-1">High-Yield Areas</h4>
          <p className="text-sm font-semibold">Synchronization, Paging, CPU Scheduling</p>
        </div>
        <div className="border border-black p-4 rounded-lg">
          <h4 className="text-xs uppercase tracking-wide text-gray-500 mb-1">Units Completed</h4>
          <p className="text-xl font-bold">{completedCount} / {syllabusChapters.length}</p>
        </div>
        <div className="border border-black p-4 rounded-lg flex flex-col justify-between">
          <div className="flex justify-between items-center mb-1">
            <h4 className="text-xs uppercase tracking-wide text-gray-500">Subject Progress</h4>
            <span className="text-xs font-bold">{progressPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden">
            <div className="bg-black h-full transition-all duration-300" style={{ width: `${progressPercentage}%` }} />
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="grid grid-cols-3 gap-3 mb-8">
        <button
          onClick={() => setActiveTab("syllabus")}
          className={`border border-black rounded-lg py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === "syllabus" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"
          }`}
        >
          Syllabus & Tracker
        </button>
        <button
          onClick={() => setActiveTab("resources")}
          className={`border border-black rounded-lg py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === "resources" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"
          }`}
        >
          Lectures & Books
        </button>
        <button
          onClick={() => setActiveTab("pyqs")}
          className={`border border-black rounded-lg py-3 px-4 text-sm font-medium transition-colors ${
            activeTab === "pyqs" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-100"
          }`}
        >
          GateOverflow & PYQs
        </button>
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Dynamic Tab Content */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === "syllabus" && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">GATE OS Syllabus Checklist</h2>
                <span className="text-xs text-gray-500">Click unit to inspect subtopics</span>
              </div>
              <div className="space-y-3">
                {syllabusChapters.map((chapter, index) => (
                  <div key={chapter.name} className="border border-black rounded-lg overflow-hidden">
                    <div className="px-4 py-3 flex items-center justify-between bg-white">
                      <button
                        onClick={() => setExpandedChapter(expandedChapter === index ? null : index)}
                        className="flex-1 text-left font-semibold flex items-center gap-3"
                      >
                        <span>{chapter.name}</span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full border border-black ${
                            chapter.weightage === "High" ? "bg-black text-white" : "bg-white text-black"
                          }`}
                        >
                          {chapter.weightage} Yield
                        </span>
                      </button>
                      <div className="flex items-center gap-4">
                        <input
                          type="checkbox"
                          checked={completedChapters[index]}
                          onChange={() => toggleChapterComplete(index)}
                          aria-label={`Mark ${chapter.name} complete`}
                          className="h-5 w-5 accent-black cursor-pointer"
                        />
                        <button
                          onClick={() => setExpandedChapter(expandedChapter === index ? null : index)}
                          className="text-gray-500 text-sm"
                        >
                          {expandedChapter === index ? "▲" : "▼"}
                        </button>
                      </div>
                    </div>

                    {expandedChapter === index && (
                      <div className="px-4 pb-4 pt-2 border-t border-gray-200 bg-gray-50">
                        <ul className="list-disc list-inside text-sm text-gray-800 space-y-1 mb-3">
                          {chapter.subtopics.map((sub, i) => (
                            <li key={i}>{sub}</li>
                          ))}
                        </ul>
                        <a
                          href={chapter.pyqLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold underline hover:text-gray-700"
                        >
                          <ExternalLink className="w-3.5 h-3.5" /> Practice {chapter.name.split(". ")[1]} PYQs on GateOverflow
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "resources" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Youtube className="w-5 h-5" /> Recommended YouTube Playlists
                </h2>
                <div className="space-y-3">
                  {curatedResources.youtubePlaylists.map((pl, idx) => (
                    <a
                      key={idx}
                      href={pl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-black rounded-lg p-4 hover:bg-black hover:text-white transition-colors group"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-base">{pl.title}</h3>
                          <p className="text-xs uppercase tracking-wider opacity-70 mt-0.5">{pl.channel}</p>
                        </div>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </div>
                      <p className="text-sm mt-2 opacity-85">{pl.desc}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" /> Standard Reference Textbooks
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {curatedResources.standardBooks.map((book, idx) => (
                    <div key={idx} className="border border-black rounded-lg p-4">
                      <h3 className="font-semibold text-base">{book.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5">{book.author}</p>
                      <p className="text-sm text-gray-800 mt-2">{book.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "pyqs" && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <FileText className="w-5 h-5" /> Topic-Wise GateOverflow PYQ Vault
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Solve previous 30+ years of GATE questions directly on GateOverflow with peer-reviewed proofs and edge-case discussions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {syllabusChapters.map((chap, idx) => (
                  <a
                    key={idx}
                    href={chap.pyqLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-black rounded-lg p-4 flex flex-col justify-between hover:bg-black hover:text-white transition-colors"
                  >
                    <div>
                      <span className="text-xs uppercase tracking-wider opacity-70">GateOverflow Tag</span>
                      <h3 className="font-semibold text-base mt-1">{chap.name}</h3>
                    </div>
                    <span className="text-xs font-medium underline mt-4 inline-flex items-center gap-1">
                      Open Question Bank <ExternalLink className="w-3.5 h-3.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Official Portals & Strategy Card */}
        <div className="space-y-6">
          <div className="border border-black rounded-lg p-5">
            <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">Official & Top Portals</h3>
            <ul className="space-y-4">
              {curatedResources.officialAndPyqs.map((item, idx) => (
                <li key={idx} className="border-b border-gray-200 last:border-none pb-3 last:pb-0">
                  <div className="flex items-center justify-between mb-1">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold underline hover:text-gray-700 flex items-center gap-1"
                    >
                      <Link2 className="w-4 h-4 shrink-0" /> {item.title}
                    </a>
                    <span className="text-[10px] uppercase font-bold border border-black px-1.5 py-0.5 rounded">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-black text-white rounded-lg p-5 space-y-3">
            <h3 className="text-sm uppercase tracking-wider font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> GATE OS Prep Strategy
            </h3>
            <ul className="text-xs text-gray-300 space-y-2 leading-relaxed">
              <li>• <strong>Numericals First:</strong> 70% of OS questions in GATE are numerical (NAT/MCQ) from Virtual Memory, Scheduling, and Disk/Inode math.</li>
              <li>• <strong>Master Fork & Semaphores:</strong> Trace process trees ($2^n - 1$ child processes) and semaphore deadlocks carefully on paper.</li>
              <li>• <strong>GateOverflow PDF:</strong> Download the free GateOverflow OS PYQ volume and mark tricky conceptual traps for revision.</li>
            </ul>
            <button
              onClick={() => router.push("/mock-test")}
              className="w-full mt-2 py-2.5 rounded-md bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-gray-200 transition-colors"
            >
              Take OS Topic Mock Test
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}