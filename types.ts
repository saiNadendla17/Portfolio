export interface PortfolioKpi {
  title: string;
  actual: number;
  target: number;
  status: 'hit' | 'partial' | 'miss';
  note: string;
}

export interface PortfolioConstraint {
  title: string;
  detail: string;
  status: 'resolved' | 'open';
}

export interface PortfolioTrajectory {
  title: string;
  note: string;
  active?: boolean;
}

export interface PortfolioContribution {
  title: string;
  detail: string;
  status: 'delivered' | 'review' | 'planning';
}

export interface PortfolioMonth {
  id: string;
  month: string;
  uid: string;
  name: string;
  role: string;
  level: string;
  org: string;
  headline: string;
  summary: string;
  momentum: number;
  pace: string;
  highlights: string[];
  stats: {
    deliverables: string;
    originalWork: string;
    inProgress: string;
  };
  contributions: PortfolioContribution[];
  growth: {
    label: string;
    value: number;
    description: string;
  }[];
  kpis: PortfolioKpi[];
  constraints: PortfolioConstraint[];
  trajectory: PortfolioTrajectory[];
}
