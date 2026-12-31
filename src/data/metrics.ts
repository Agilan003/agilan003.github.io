export interface ProofStat {
  value: string;
  label: string;
}

export interface LinkedInMetricRow {
  metric: string;
  beforeLabel: string;
  afterLabel: string;
  beforeValue: number;
  afterValue: number;
}

export const webPagesLive = false;

export const proofStats: ProofStat[] = [
  { value: '80+', label: 'marketing assets created' },
  { value: '20+', label: 'national conferences coordinated' },
  { value: '16', label: 'product lines across 6 brands' },
  { value: '650+', label: 'pages in the master product brochure' },
];

export const linkedinBeforeAfter = {
  beforePeriod: 'March 2026',
  afterPeriod: 'Now',
  rows: [
    {
      metric: 'Followers',
      beforeLabel: '65',
      afterLabel: '400+',
      beforeValue: 65,
      afterValue: 400,
    },
    {
      metric: 'Impressions',
      beforeLabel: '2,000+',
      afterLabel: '50,000+',
      beforeValue: 2000,
      afterValue: 50000,
    },
    {
      metric: 'Posts',
      beforeLabel: '20',
      afterLabel: '50+',
      beforeValue: 20,
      afterValue: 50,
    },
  ] satisfies LinkedInMetricRow[],
};
