import type { PortfolioMonth } from './types';

export const portfolioData: PortfolioMonth[] = [
  {
    id: '2026-03',
    month: 'March 2026',
    uid: 'PTF-2026-03-0417',
    name: 'Rajan Iyer',
    role: 'V2 Production Planning Lead',
    level: 'V2',
    org: 'Pharma Operations',
    headline: 'Strong execution month with consistent operational leadership growth.',
    summary:
      'Delivered a focused monthly story that blends verified execution, original process work, and leadership momentum. This version of the portfolio reads like a career artifact rather than a KPI panel.',
    momentum: 78,
    pace: 'On track',
    highlights: [
      'Delivered the new production readiness plan with QA signoff.',
      'Built a cross-team planning framework that reduced handoff friction.',
      'Kept leadership aligned while protecting delivery velocity.',
    ],
    stats: {
      deliverables: '14 verified deliverables',
      originalWork: '6 original contributions',
      inProgress: '5 in-progress priorities',
    },
    contributions: [
      {
        title: 'Production readiness plan',
        detail: 'Delivered a clear launch blueprint with operational checkpoints.',
        status: 'delivered',
      },
      {
        title: 'Cross-team coordination playbook',
        detail: 'Created a reusable communication guide for program alignment.',
        status: 'review',
      },
      {
        title: 'Leadership review dashboard',
        detail: 'Built the monthly status report used by stakeholders.',
        status: 'delivered',
      },
      {
        title: 'Operational risk register',
        detail: 'Updated risks and mitigations during the sprint cycle.',
        status: 'delivered',
      },
    ],
    growth: [
      { label: 'Delivery', value: 78, description: 'Reliable delivery cadence with verification.' },
      { label: 'Frameworks', value: 82, description: 'Improved process alignment and tooling.' },
      { label: 'Processes', value: 70, description: 'Stronger handoffs and execution discipline.' },
      { label: 'Engagement', value: 88, description: 'High stakeholder engagement and collaboration.' },
      { label: 'Original Work', value: 65, description: 'Meaningful contributions to program IP.' },
    ],
    kpis: [
      { title: 'Verified targets', actual: 5, target: 5, status: 'hit', note: 'All priority targets were validated by leadership.' },
      { title: 'KPI commitments', actual: 8, target: 8, status: 'hit', note: 'Planned commitments were completed and verified.' },
      { title: 'Quality checks', actual: 4, target: 4, status: 'hit', note: 'QA approval covered all major deliverables.' },
    ],
    constraints: [
      {
        title: 'Approval backlog',
        detail: 'A delayed signoff extended one deliverable by four days.',
        status: 'resolved',
      },
      {
        title: 'Team capacity pressure',
        detail: 'Concurrent remediation work reduced bandwidth on new work.',
        status: 'open',
      },
      {
        title: 'External alignment',
        detail: 'Stakeholder feedback required one additional review cycle.',
        status: 'resolved',
      },
    ],
    trajectory: [
      { title: 'V2 to V3 readiness', note: 'Increase process ownership and strategic visibility.', active: true },
      { title: 'Program IP growth', note: 'Drive two more original assets toward broader adoption.' },
      { title: 'Delivery velocity', note: 'Remove review friction and accelerate handoff execution.' },
    ],
  },
  {
    id: '2026-02',
    month: 'February 2026',
    uid: 'PTF-2026-02-0401',
    name: 'Rajan Iyer',
    role: 'V2 Production Planning Lead',
    level: 'V2',
    org: 'Pharma Operations',
    headline: 'A foundation month focused on alignment and process readiness.',
    summary:
      'February centered on creating the structure needed for a high-confidence launch. The story highlights strong alignment, stable delivery, and learning that sets up March.',
    momentum: 72,
    pace: 'Steady',
    highlights: [
      'Validated the launch-ready operating rhythm with QA partners.',
      'Built the supplier risk response workflow and stakeholder cadence.',
      'Captured lessons learned that sharpen the next cycle.',
    ],
    stats: {
      deliverables: '11 verified deliverables',
      originalWork: '5 original contributions',
      inProgress: '7 in-progress priorities',
    },
    contributions: [
      {
        title: 'Batch sequence optimization',
        detail: 'Formalized planning logic for the new production line.',
        status: 'delivered',
      },
      {
        title: 'Stakeholder communication guide',
        detail: 'Created a concise launch readiness narrative for leadership.',
        status: 'delivered',
      },
      {
        title: 'Support checklist validation',
        detail: 'Aligned QA leads on production support readiness.',
        status: 'delivered',
      },
      {
        title: 'Lessons learned summary',
        detail: 'Captured operational improvements from the prior release.',
        status: 'review',
      },
    ],
    growth: [
      { label: 'Delivery', value: 72, description: 'Firm delivery foundation with fewer disruptions.' },
      { label: 'Frameworks', value: 80, description: 'Stronger planning and alignment constructs.' },
      { label: 'Processes', value: 68, description: 'Process continuity continues to improve.' },
      { label: 'Engagement', value: 85, description: 'Consistent collaboration with cross-functional partners.' },
      { label: 'Original Work', value: 60, description: 'Early IP contributions anchored the month.' },
    ],
    kpis: [
      { title: 'Verified targets', actual: 4, target: 5, status: 'partial', note: 'Most targets were met; one was extended into March.' },
      { title: 'KPI commitments', actual: 6, target: 8, status: 'partial', note: 'Completed the majority of committed outcomes.' },
      { title: 'Quality checks', actual: 3, target: 4, status: 'partial', note: 'QA signoff is pending on one delivery item.' },
    ],
    constraints: [
      {
        title: 'Integration timing',
        detail: 'System alignment delays required a revised launch window.',
        status: 'open',
      },
      {
        title: 'Review workload',
        detail: 'Higher review capacity was needed for process validation.',
        status: 'resolved',
      },
      {
        title: 'Resource coverage',
        detail: 'A temporary gap pushed some deliveries into the next sprint.',
        status: 'resolved',
      },
    ],
    trajectory: [
      { title: 'Launch readiness', note: 'Complete the remaining review actions before deployment.', active: true },
      { title: 'Site expansion', note: 'Scale the process to the new operating team.' },
      { title: 'IP momentum', note: 'Capture the next wave of operational assets.' },
    ],
  },
];
