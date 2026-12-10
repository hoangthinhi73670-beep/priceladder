/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["price","comparison"],
    guides: ["buying","guide","deal"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Compare Before You Buy',
    heroFallbackDescription: 'Products ranked by value, not hype.',
    heroCtaText: 'See The Comparison',

    featuredEyebrow: 'Value',
    featuredTitle: 'Best Value Picks',

    destinationsEyebrow: 'Ranked',
    destinationsTitle: 'Price Comparisons',
    destinationsSubtitle: 'Products ranked by value, not hype',

    guidesEyebrow: 'Decide',
    guidesTitle: 'Buying Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Comparisons',

    emptyStateTitle: 'Checking The Price Tag',
    emptyStateDescription: 'New comparisons are climbing the ladder.',

    newsletterTitle: 'Buy Right, Not Twice',
    newsletterDescription: 'Value picks and price alerts, weekly',
  },
};
