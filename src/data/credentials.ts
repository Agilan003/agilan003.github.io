export interface Credential {
  name: string;
  date: string;
  credentialId?: string;
  verificationLink?: string;
}

export const credentials: Credential[] = [
  {
    name: 'Google Digital Marketing & E-commerce',
    date: 'Aug 2025',
    credentialId: 'U693SEDIH21D',
  },
  {
    name: 'Google Project Management',
    date: 'Jul 2025',
    credentialId: 'WXZ3S70DQUXX',
  },
  {
    name: 'KPMG Lean Six Sigma Green Belt',
    date: 'Apr 2025',
    credentialId: 'GN042025097',
  },
];
