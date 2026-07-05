import { collection, doc, getDoc, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  Brand,
  Category,
  Company,
  Homepage,
  HowItWorksItem,
  IndustrialWebsiteData,
  Industry,
  TrustBadge,
  WhyChooseUsItem,
} from '../types/industrial';

async function loadDocument<T>(path: string, label: string): Promise<T> {
  const snapshot = await getDoc(doc(db, path));
  if (!snapshot.exists()) throw new Error(`${label} content is unavailable.`);
  return { id: snapshot.id, ...snapshot.data() } as T;
}

async function loadActiveCollection<T>(name: string): Promise<T[]> {
  const snapshot = await getDocs(query(collection(db, name), orderBy('sortOrder', 'asc')));
  return snapshot.docs
    .map((item) => ({ id: item.id, ...item.data() }) as unknown as T & { active?: boolean })
    .filter((item) => item.active === true) as T[];
}

export async function loadIndustrialWebsiteData(
  companyId = 'mukramin',
  homepageId = 'main',
): Promise<IndustrialWebsiteData> {
  const [company, homepage, categories, brands, industries, trustBadges, whyChooseUs, howItWorks] =
    await Promise.all([
      loadDocument<Company>(`companies/${companyId}`, 'Company'),
      loadDocument<Homepage>(`homepage/${homepageId}`, 'Homepage'),
      loadActiveCollection<Category>('categories'),
      loadActiveCollection<Brand>('brands'),
      loadActiveCollection<Industry>('industries'),
      loadActiveCollection<TrustBadge>('trustBadges'),
      loadActiveCollection<WhyChooseUsItem>('whyChooseUs'),
      loadActiveCollection<HowItWorksItem>('howItWorks'),
    ]);

  if (!company.active || !homepage.active) throw new Error('Website content is currently unavailable.');
  return { company, homepage, categories, brands, industries, trustBadges, whyChooseUs, howItWorks };
}
