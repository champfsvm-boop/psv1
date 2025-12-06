import { Campaign } from '../types';

const mockCampaigns: Campaign[] = [
  {
    slug: 'summer-sale',
    title: 'Summer Sale Spectacular',
    description: "Don't miss out on hot deals for the summer! Get up to 30% off on select audio gear and instruments. It's the perfect time to upgrade your setup.",
    heroImageUrl: 'https://picsum.photos/seed/summersale/1200/400',
    productIds: ['2', '4', '6'],
  },
];

export const getCampaignBySlug = (slug: string): Promise<Campaign | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const campaign = mockCampaigns.find((c) => c.slug === slug);
      resolve(campaign);
    }, 500); // Simulate network delay
  });
};
