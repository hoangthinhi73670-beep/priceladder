/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Price Ladder',

  description: 'Side-by-side price comparisons, value analysis and honest buying guides from Price Ladder.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://priceladder.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Price Comparisons',
      slug: 'price-comparisons',
      description: 'Price Comparisons articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Buying Guides',
      slug: 'buying-guides',
      description: 'Buying Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Deals & Price Tracking',
      slug: 'deal-alerts',
      description: 'Deals & Price Tracking articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Appliance Comparisons',
      slug: 'appliance-comparisons',
      description: 'Appliance Comparisons articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Buying Mistakes',
      slug: 'buying-mistakes',
      description: 'Buying Mistakes articles and buying advice',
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
