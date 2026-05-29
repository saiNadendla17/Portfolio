import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Share2,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  CircleDashed,
  CheckCircle2,
  Zap,
  Calendar,
  MapPin,
  Layers,
  TrendingUp,
  Activity,
} from 'lucide-react';
import * as Accordion from '@radix-ui/react-accordion';
import { portfolioData } from './data';
import type { PortfolioMonth } from './types';

const sectionLinks = [
  { id: 'hero', label: 'Overview' },
  { id: 'contributions', label: 'Highlights' },
  { id: 'growth', label: 'Growth' },
  { id: 'kpis', label: 'KPI Impact' },
  { id: 'constraints', label: 'Constraints' },
  { id: 'trajectory', label: 'Trajectory' },
];

const monthNav = ['February 2026', 'March 2026'];

function numericLabel(value: number) {
  return `${value}%`;
}

function App() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [mobileMenu, setMobileMenu] = useState(false);
  const activeMonth = portfolioData[activeIndex];

  const nextMonth = useMemo(
    () => (activeIndex < portfolioData.length - 1 ? portfolioData[activeIndex + 1] : null),
    [activeIndex],
  );
  const prevMonth = useMemo(
    () => (activeIndex > 0 ? portfolioData[activeIndex - 1] : null),
    [activeIndex],
  );

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenu(false);
    }
  };

  const exportProfile = () => {
    const blob = new Blob([JSON.stringify(activeMonth, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${activeMonth.id}-portfolio.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const shareProfile = async () => {
    const text = `DeepThought portfolio for ${activeMonth.name} — ${activeMonth.month}`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      alert('Portfolio summary copied to clipboard.');
    }
  };

  const printPortfolio = () => {
    window.print();
  };

  const renderStatus = (status: PortfolioMonth['kpis'][number]['status']) => {
    if (status === 'hit') return 'Success';
    if (status === 'partial') return 'Progressing';
    return 'Action needed';
  };

  return (
    <div className="min-h-screen px-4 pb-24 text-slate-100 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 pt-6">
        <header className="sticky top-0 z-40 rounded-3xl border border-white/10 bg-[#070d1c]/90 bg-clip-padding p-4 backdrop-blur-xl shadow-soft shadow-black/30 backdrop-filter">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-slate-500">DeepThought PDGMS</p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Leadership portfolio story
              </h1>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              {sectionLinks.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollTo(section.id)}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-300/30 hover:bg-white/10"
                >
                  {section.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMobileMenu(!mobileMenu)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 transition hover:bg-white/10 md:hidden"
              aria-label="Toggle section menu"
            >
              <Activity size={18} />
            </button>
          </div>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 grid gap-2 rounded-3xl border border-white/10 bg-[#050816]/95 p-4"
            >
              {sectionLinks.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollTo(section.id)}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left text-sm text-slate-200 transition hover:border-slate-300/30 hover:bg-white/10"
                >
                  {section.label}
                </button>
              ))}
            </motion.div>
          )}
        </header>

        <main className="grid gap-8">
          <motion.section
            id="hero"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel glow-border overflow-hidden rounded-[2rem] border border-white/10 p-6 shadow-soft"
          >
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 text-2xl font-black text-white shadow-[0_20px_50px_rgba(20,26,70,0.45)]">
                    RI
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{activeMonth.org}</p>
                    <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {activeMonth.name}
                    </h2>
                    <p className="mt-1 text-base text-slate-300">
                      {activeMonth.role} · {activeMonth.level}
                    </p>
                  </div>
                </div>
                <div className="space-y-4 rounded-[1.75rem] bg-[#0f172a]/80 p-6 shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-2">
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Monthly story</p>
                      <h3 className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
                        {activeMonth.headline}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-slate-900/90 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-slate-200 shadow-lg shadow-slate-900/40">
                      <Calendar className="h-4 w-4 text-glow" />
                      {activeMonth.month}
                    </span>
                  </div>
                  <p className="max-w-3xl text-base leading-7 text-slate-300">
                    {activeMonth.summary}
                  </p>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Momentum</p>
                      <div className="mt-3 flex items-end gap-3">
                        <span className="text-4xl font-semibold text-white">{activeMonth.momentum}</span>
                        <span className="text-sm text-slate-400">/100</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-400">Confidence in the month’s delivery and growth story.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Velocity</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{activeMonth.pace}</p>
                      <p className="mt-2 text-sm text-slate-400">A balanced pace that keeps the program moving forward.</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">UID</p>
                      <p className="mt-3 text-lg font-semibold text-white">{activeMonth.uid}</p>
                      <p className="mt-2 text-sm text-slate-400">Permanent portfolio identifier.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[2rem] border border-white/10 bg-[#0f172a]/80 p-6 text-slate-200 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Leadership highlights</p>
                      <p className="mt-2 text-2xl font-semibold text-white">Monthly signal</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500/20 to-transparent px-4 py-2 text-sm text-blue-200">
                      <Sparkles className="h-4 w-4" />
                      Premium story
                    </span>
                  </div>
                  <div className="mt-6 space-y-4">
                    {activeMonth.highlights.map((highlight) => (
                      <div key={highlight} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                        <div className="flex items-start gap-3">
                          <CircleDashed className="mt-1 h-5 w-5 text-glow" />
                          <div>
                            <p className="text-sm text-slate-300">{highlight}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-[2rem] border border-white/10 bg-[#0f172a]/80 p-6 shadow-soft"
                >
                  <div className="flex items-center gap-3 text-slate-300">
                    <Zap className="h-5 w-5 text-glow" />
                    <p className="text-sm font-semibold uppercase tracking-[0.24em]">Career tempo</p>
                  </div>
                  <div className="mt-5 grid gap-3">
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Next level focus</p>
                      <p className="mt-2 text-lg font-semibold text-white">{activeMonth.trajectory[0].title}</p>
                    </div>
                    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Story pulse</p>
                      <p className="mt-2 text-base text-slate-300">{activeMonth.trajectory[0].note}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                disabled={!prevMonth}
                onClick={() => prevMonth && setActiveIndex(activeIndex - 1)}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:border-slate-300/30 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft size={16} />
                {prevMonth ? `Previous month` : 'Start'}
              </button>
              <button
                disabled={!nextMonth}
                onClick={() => nextMonth ; setActiveIndex(activeIndex + 1)}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-gradient-to-r from-blue-500/60 to-violet-500/40 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/15 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {nextMonth ? `Next month` : 'Latest'}
                <ArrowRight size={16} />
              </button>
              <button
                onClick={exportProfile}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:bg-white/10"
              >
                <Download size={16} /> Export
              </button>
              <button
                onClick={shareProfile}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:bg-white/10"
              >
                <Share2 size={16} /> Share
              </button>
              <button
                onClick={printPortfolio}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100 transition hover:bg-white/10"
              >
                <ArrowUpRight size={16} /> Print
              </button>
            </div>
          </motion.section>

          <motion.section
            id="contributions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-soft"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Contribution highlights</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">What was delivered</h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  A curated narrative of verified work, original contribution, and quality-focused progress.
                </p>
              </div>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-3">
              {[
                {
                  title: activeMonth.stats.deliverables,
                  label: 'Verified work',
                  accent: 'bg-blue-500/10 text-blue-200',
                },
                {
                  title: activeMonth.stats.originalWork,
                  label: 'Original work',
                  accent: 'bg-violet-500/10 text-violet-200',
                },
                {
                  title: activeMonth.stats.inProgress,
                  label: 'Awaiting review',
                  accent: 'bg-slate-400/10 text-slate-200',
                },
              ].map((item) => (
                <div key={item.title} className="rounded-[1.75rem] border border-white/10 bg-[#0b1221]/80 p-6 shadow-[0_30px_60px_rgba(6,8,22,0.3)]">
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                  <p className={`mt-5 text-3xl font-semibold ${item.accent}`}>{item.title}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-4">
              {activeMonth.contributions.map((contribution) => (
                <motion.div
                  key={contribution.title}
                  whileHover={{ y: -4 }}
                  className="rounded-[2rem] border border-white/10 bg-[#0c1527]/80 p-6 shadow-soft"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{contribution.status === 'delivered' ? 'Delivered' : contribution.status === 'review' ? 'In review' : 'In planning'}</p>
                      <h3 className="mt-3 text-xl font-semibold text-white">{contribution.title}</h3>
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
                      <ShieldCheck className="h-4 w-4 text-glow" />
                      {contribution.status}
                    </div>
                  </div>
                  <p className="mt-4 text-slate-300">{contribution.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="growth"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-soft"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Capability growth</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Professional evolution</h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  Growth scores are presented as elegant progress markers to show evolving leadership capability.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-slate-100">
                  <TrendingUp className="h-4 w-4 text-glow" />
                  Capability momentum is strongest in engagement and frameworks.
                </div>
              </div>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {activeMonth.growth.map((item) => (
                <div key={item.label} className="rounded-[2rem] border border-white/10 bg-[#091122]/80 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{item.value}%</p>
                    </div>
                    <div className="h-16 w-16 rounded-full border border-white/10 bg-white/5 grid place-items-center text-sm text-slate-200">
                      <span>{numericLabel(item.value)}</span>
                    </div>
                  </div>
                  <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400" style={{ width: `${item.value};%` }} />
                  </div>
                  <p className="mt-4 text-sm text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="kpis"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-soft"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">KPI impact</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Targets and verification</h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  A concise comparison of goals, actuals, and the employee’s verified performance.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-slate-100">
                  <CheckCircle2 className="h-4 w-4 text-glow" />
                  Verification status is based on real outcomes, not just forecasted targets.
                </div>
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {activeMonth.kpis.map((kpi) => (
                <motion.div
                  key={kpi.title}
                  whileHover={{ y: -4 }}
                  className="rounded-[2rem] border border-white/10 bg-[#0c1320]/80 p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.22em] text-slate-500">{kpi.title}</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{kpi.actual} / {kpi.target}</p>
                    </div>
                    <span className="rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white"
                      style={{
                        background:
                          kpi.status === 'hit'
                            ? 'rgba(56, 189, 248, 0.18)'
                            : kpi.status === 'partial'
                            ? 'rgba(168, 85, 247, 0.18)'
                            : 'rgba(248, 113, 113, 0.18)',
                        color:
                          kpi.status === 'hit'
                            ? '#7dd3fc'
                            : kpi.status === 'partial'
                            ? '#c084fc'
                            : '#fecaca',
                      }}
                    >
                      {renderStatus(kpi.status)}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-400">{kpi.note}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="constraints"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-soft"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Constraint patterns</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Challenges and resolution</h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  Presented honestly with a mindset of solving constraints and maintaining confidence.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-slate-100">
                  <Layers className="h-4 w-4 text-glow" />
                  Problem-solving focus, not negative detail.
                </div>
              </div>
            </div>
            <Accordion.Root type="single" collapsible className="mt-8 space-y-4">
              {activeMonth.constraints.map((constraint, index) => (
                <Accordion.Item key={constraint.title} value={`${index}`} className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f172a]/85">
                  <Accordion.Header className="border-b border-white/10 px-6 py-4">
                    <Accordion.Trigger className="flex w-full items-center justify-between gap-4 text-left text-base font-semibold text-white transition hover:text-blue-200">
                      <span>{constraint.title}</span>
                      <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">{constraint.status === 'resolved' ? 'Resolved' : 'Open'}</span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="px-6 py-5 text-sm leading-7 text-slate-300">
                    {constraint.detail}
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </motion.section>

          <motion.section
            id="trajectory"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel glow-border rounded-[2rem] border border-white/10 p-6 shadow-soft"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Career trajectory</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Where this story is headed</h2>
                <p className="mt-4 max-w-2xl text-slate-300">
                  A premium runway view of the employee’s next professional milestones.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
                <div className="flex items-center gap-2 text-slate-100">
                  <MapPin className="h-4 w-4 text-glow" />
                  Forward momentum with clarity.
                </div>
              </div>
            </div>
            <div className="mt-10 grid gap-6">
              {activeMonth.trajectory.map((item, index) => (
                <div key={item.title} className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b1221]/90 p-6">
                  <div className="absolute left-6 top-6 h-6 w-6 rounded-full bg-glow/25 shadow-[0_0_0_1px_rgba(93,140,255,0.2)]" />
                  <div className="ml-12 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-2xl text-sm font-semibold ${item.active ? 'bg-gradient-to-br from-blue-500 to-violet-500 text-white' : 'bg-white/5 text-slate-200'}`}>
                        {index + 1}
                      </span>
                      <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                    </div>
                    <p className="text-sm text-slate-400">{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </main>
      </div>
    </div>
  );
}

export default App;
