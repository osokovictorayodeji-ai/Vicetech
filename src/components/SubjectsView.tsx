import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getTopicsForFilter, SUBJECTS } from '../data/curriculum';
import { TEACHER_GUIDE_PDFS } from '../data/libraryData';
import type { ClassLevel, CurriculumTopicItem, Term } from '../types';
import { EducationalDiagram, SubjectIcon } from './VisualAssets';
import { ReadAloudButton } from './VoiceControls';

export function SubjectsView() {
  const {
    profile,
    selectedSubjectId,
    setSelectedSubjectId,
    offlineTopics,
    toggleOfflineTopic,
    masteredTopicIds,
    toggleMasteredTopic,
    customAdminTopics,
    setActiveNav,
    setSelectedTopicPrompt,
  } = useApp();

  const [classFilter, setClassFilter] = useState<ClassLevel>(profile.classLevel);
  const [termFilter, setTermFilter] = useState<Term | 'All Terms'>('All Terms');
  const [search, setSearch] = useState('');
  const [openTopic, setOpenTopic] = useState<CurriculumTopicItem | null>(null);
  const [showOfflineOnly, setShowOfflineOnly] = useState(false);

  const selectedSubject = SUBJECTS.find((s) => s.id === selectedSubjectId) || null;

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SUBJECTS;
    return SUBJECTS.filter(
      (s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
    );
  }, [search]);

  const topics = useMemo(() => {
    if (showOfflineOnly) return offlineTopics;
    if (!selectedSubjectId) return [];
    return getTopicsForFilter(classFilter, selectedSubjectId, termFilter, customAdminTopics);
  }, [showOfflineOnly, offlineTopics, selectedSubjectId, classFilter, termFilter, customAdminTopics]);

  // Topic Lesson Reader
  if (openTopic) {
    const isOffline = offlineTopics.some((t) => t.id === openTopic.id);
    const isMastered = masteredTopicIds.includes(openTopic.id);
    const subjectMeta = SUBJECTS.find((s) => s.id === openTopic.subjectId);
    const readText = `${openTopic.title}. ${openTopic.summary}. ${openTopic.explanation}`;

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setOpenTopic(null)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3A73] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to {subjectMeta?.shortName || 'Topics'}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <ReadAloudButton text={readText} label="Listen to lesson" />
            <button
              onClick={() => toggleOfflineTopic(openTopic)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isOffline
                  ? 'bg-emerald-50 border-emerald-300 text-[#15803D]'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              {isOffline ? 'Saved Offline' : 'Save Offline'}
            </button>
            <button
              onClick={() => toggleMasteredTopic(openTopic.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#0F3A73] text-white hover:bg-[#0B2E5C]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isMastered ? 'Mastered' : 'Mark Mastered'}
            </button>
          </div>
        </div>

        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <header className="border-b border-slate-100 pb-5">
            <p className="text-xs font-semibold text-[#0284C7] mb-1.5">
              {openTopic.classLevel} · {openTopic.term} · {subjectMeta?.name || openTopic.subjectId}
              {openTopic.isCustomAdmin ? ' · School Update' : ''}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              {openTopic.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2">{openTopic.summary}</p>
          </header>

          {openTopic.objectives.length > 0 && (
            <section>
              <h2 className="text-sm font-bold text-[#0B2545] mb-2">Learning Objectives</h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                {openTopic.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-sm font-bold text-[#0B2545] mb-2">Lesson Explanation</h2>
            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed whitespace-pre-line">
              {openTopic.explanation}
            </p>
            {openTopic.diagram && <EducationalDiagram kind={openTopic.diagram} />}
          </section>

          {openTopic.definitions.length > 0 && (
            <section>
              <h2 className="text-sm font-bold text-[#0B2545] mb-2">Key Definitions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {openTopic.definitions.map((d, i) => (
                  <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-sm font-bold text-[#0F3A73]">{d.term}</p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">{d.meaning}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {openTopic.formulas && openTopic.formulas.length > 0 && (
            <section>
              <h2 className="text-sm font-bold text-[#0B2545] mb-2">Key Formulas</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {openTopic.formulas.map((f, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#EBF2FC] border border-sky-200">
                    <p className="text-xs font-semibold text-[#0F3A73]">{f.name}</p>
                    <p className="font-mono text-sm sm:text-base font-bold text-[#0B2545] mt-1">{f.expression}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {openTopic.workedExamples.length > 0 && (
            <section>
              <h2 className="text-sm font-bold text-[#0B2545] mb-2">Worked Examples</h2>
              <div className="space-y-4">
                {openTopic.workedExamples.map((ex, i) => (
                  <div key={i} className="p-5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                    <p className="text-sm font-bold text-[#0B2545]">Example {i + 1}: {ex.question}</p>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700">
                      {ex.steps.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ol>
                    <p className="text-sm font-bold text-[#15803D] pt-1">Answer: {ex.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-xs font-bold text-[#0F3A73] mb-2">Classwork</h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {openTopic.classwork.map((q, i) => <li key={i}>• {q}</li>)}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-xs font-bold text-[#EA580C] mb-2">Homework</h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {openTopic.homework.map((q, i) => <li key={i}>• {q}</li>)}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 className="text-xs font-bold text-[#15803D] mb-2">Revision Questions</h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                {openTopic.revisionQuestions.map((q, i) => <li key={i}>• {q}</li>)}
              </ul>
            </div>
          </section>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setSelectedTopicPrompt(`Please teach me "${openTopic.title}" for ${openTopic.classLevel} ${subjectMeta?.shortName || ''} using a simple example.`);
                setActiveNav('tutor');
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F3A73] text-white text-xs font-semibold hover:bg-[#0B2E5C] cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              Explain with AI Tutor
            </button>
            <button
              onClick={() => setActiveNav('notes')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Generate Revision Notes
            </button>
            <button
              onClick={() => setActiveNav('exams')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <GraduationCap className="w-4 h-4" />
              Practice Topic Quiz
            </button>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
            {showOfflineOnly ? 'Offline Saved Lessons' : selectedSubject ? selectedSubject.name : 'Complete Subject Library'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Nigerian Basic Education Curriculum · Strictly separated by class level ({classFilter}) and term.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {(['JSS 1', 'JSS 2', 'JSS 3'] as ClassLevel[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setClassFilter(lvl)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  classFilter === lvl ? 'bg-white text-[#0F3A73] shadow-sm' : 'text-slate-600 hover:text-[#0B2545]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setShowOfflineOnly((v) => !v);
              setSelectedSubjectId(null);
            }}
            className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
              showOfflineOnly
                ? 'bg-[#15803D] border-[#15803D] text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Offline ({offlineTopics.length})
          </button>
        </div>
      </div>

      {/* Topic List inside Selected Subject or Offline View */}
      {(selectedSubject || showOfflineOnly) ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setSelectedSubjectId(null);
                setShowOfflineOnly(false);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F3A73] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              All 17 Subjects
            </button>

            {!showOfflineOnly && (
              <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {(['All Terms', 'First Term', 'Second Term', 'Third Term'] as const).map((term) => (
                  <button
                    key={term}
                    onClick={() => setTermFilter(term)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      termFilter === term ? 'bg-white text-[#0F3A73] shadow-sm font-semibold' : 'text-slate-600'
                    }`}
                  >
                    {term === 'All Terms' ? 'All' : term.replace(' Term', '')}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!showOfflineOnly &&
            classFilter === 'JSS 1' &&
            selectedSubject &&
            (selectedSubject.id === 'mathematics' || selectedSubject.id === 'english') && (
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0F3A73]">
                  <FileText className="w-4 h-4 text-[#0284C7]" />
                  Reference Teacher’s Guides (PDF)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {TEACHER_GUIDE_PDFS.filter((tg) => tg.subject === selectedSubject.name).map((tg) => (
                    <div
                      key={tg.id}
                      className="bg-white border border-sky-100 rounded-xl p-3.5 flex flex-col justify-between gap-2.5"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#0B2545] leading-snug">{tg.title}</p>
                        {tg.fileLabel && (
                          <p className="text-xs text-slate-500 mt-0.5">{tg.fileLabel}</p>
                        )}
                      </div>
                      {tg.pdfUrl && (
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={tg.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[#0F3A73] text-white text-xs font-semibold hover:bg-[#0B2545] transition-colors"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Open PDF
                          </a>
                          <a
                            href={tg.pdfUrl}
                            download
                            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-slate-300 bg-white text-[#0B2545] text-xs font-semibold hover:bg-slate-50 transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            Download
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

          {topics.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
              <p className="text-sm font-semibold text-[#0B2545]">No lessons saved here yet.</p>
              <p className="text-xs text-slate-500 mt-1">
                {showOfflineOnly ? 'Open any lesson and tap Save Offline to read without internet.' : 'Try switching terms to browse topics.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((topic) => {
                const mastered = masteredTopicIds.includes(topic.id);
                const saved = offlineTopics.some((t) => t.id === topic.id);
                return (
                  <button
                    key={topic.id}
                    onClick={() => setOpenTopic(topic)}
                    className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-sky-300 transition-colors cursor-pointer space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {topic.classLevel} · {topic.term}
                        {saved ? ' · Offline' : ''}
                      </span>
                      {mastered && <span className="font-semibold text-[#15803D]">Mastered</span>}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0B2545]">{topic.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{topic.summary}</p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subjects (e.g., Mathematics, CRS, French)..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSubjects.map((sub) => {
              const count = getTopicsForFilter(classFilter, sub.id, 'All Terms', customAdminTopics).length;
              return (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubjectId(sub.id)}
                  className="text-left bg-white border border-slate-200 rounded-xl p-5 hover:border-sky-300 transition-colors flex flex-col gap-3 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: sub.bgTint, color: sub.color }}
                    >
                      <SubjectIcon name={sub.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-slate-500 tabular-nums">{count} lessons</span>
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#0B2545]">{sub.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {sub.category}
                      {sub.optionalNote ? ` · ${sub.optionalNote}` : ''}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">{sub.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
