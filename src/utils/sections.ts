import { HomepageSection } from '../types/industrial';

export const fallbackSectionOrder: HomepageSection[] = [
  'header',
  'hero',
  'trustStrip',
  'productCategories',
  'customSolutions',
  'brands',
  'industries',
  'whyChooseUs',
  'howItWorks',
  'location',
  'whatsappCta',
  'footer',
].map((id, index) => ({ id, enabled: true, sortOrder: index + 1 }));

const supportedSections = new Set(fallbackSectionOrder.map((section) => section.id));

export function sortHomepageSections(sections: HomepageSection[]): HomepageSection[] {
  return [...sections].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getEnabledHomepageSections(sections?: HomepageSection[]): HomepageSection[] {
  const source = sections?.length ? sections : fallbackSectionOrder;
  return sortHomepageSections(source).filter((section) => section.enabled && supportedSections.has(section.id));
}

export function getSectionConfiguration(sections: HomepageSection[], id: string): HomepageSection | undefined {
  return sections.find((section) => section.id === id);
}
