/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Price Ladder',

  description: 'Side-by-side price comparisons, value analysis and honest buying guides from Price Ladder.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://priceladder.co.uk',

  contactEmail: 'info@priceladder.co.uk',

  categories: [
    {
      id: 'category-1',
      name: 'Best Value Picks',
      slug: 'best-value-picks',
      description: 'Our top-rated appliances and gadgets by overall value',
    },
    {
      id: 'category-2',
      name: 'Head-to-Head Comparisons',
      slug: 'price-comparisons',
      description: 'Side-by-side product comparisons and value analysis',
    },
    {
      id: 'category-3',
      name: 'Buying Guides',
      slug: 'buying-guides',
      description: 'Practical buying guides and what-to-avoid advice',
    },
    {
      id: 'category-4',
      name: 'Appliance Comparisons',
      slug: 'appliance-comparisons',
      description: 'Kitchen and home appliance reviews and comparisons',
    },
    {
      id: 'category-5',
      name: 'Smart Shopping',
      slug: 'smart-shopping',
      description: 'Price per use, warranties and ownership cost breakdowns',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
