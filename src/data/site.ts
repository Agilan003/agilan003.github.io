export interface SiteConfig {
  name: string;
  homeTitle: string;
  heroEyebrow: string;
  role: string;
  headline: string;
  heroParagraph: string;
  description: string;
  openToWork: boolean;
  openToWorkLine: string;
  closingPrompt: string;
  links: {
    linkedin: string;
    email: string;
    github: string;
    resume: string;
  };
  disclaimer: string;
}

export const site: SiteConfig = {
  name: 'Agilan S',
  homeTitle: 'Agilan S | Product Marketing, Medical Devices',
  heroEyebrow: 'Agilan S · Product marketing for medical devices',
  role: 'Business Development Manager, Marketing',
  headline: 'I make complex medical devices easier to understand, and easier to sell.',
  heroParagraph:
    "I'm a chemical engineer from NIT Trichy with an MBA from IIM Indore, and the first dedicated marketer at Dynamed Equipments in Chennai. I read the technical file, work out what matters to a surgeon or a hospital buyer, and turn it into something a sales team can use.",
  description:
    'Product marketer for medical devices. Chemical engineer (NIT Trichy), MBA (IIM Indore). Sales enablement, conferences, competitive intelligence and AI automation.',
  openToWork: true,
  openToWorkLine: 'Open to product marketing roles',
  closingPrompt:
    "Hiring for product marketing in medtech, healthcare or pharma? I'd be glad to talk.",
  links: {
    linkedin: 'https://www.linkedin.com/in/agilan-s-923321227/',
    email: 'agilansivanandam@gmail.com',
    github: 'https://github.com/Agilan003',
    resume: '',
  },
  disclaimer:
    'This is a personal portfolio. Product names, trademarks and images belong to their respective owners. Material is shown as samples of my work, not as medical or purchasing advice.',
};
