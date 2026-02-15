// SA Creator Earnings Calculator

export interface CreatorInputs {
  platform: 'instagram' | 'tiktok' | 'youtube';
  followers: number;
  engagementRate: number; // percentage
  postsPerMonth: number;
}

export interface EarningsBreakdown {
  brandDealsMonthly: number;
  affiliateMonthly: number;
  totalMonthly: number;
  totalYearly: number;
  perPost: number;
  missedAffiliate: number; // what they're leaving on the table
}

// SA market rates (ZAR) based on followers + engagement
function getBrandDealRate(platform: string, followers: number, engagement: number): number {
  // Base rate per 1K followers in ZAR
  let baseRate = 0;
  
  if (platform === 'instagram') {
    if (followers < 5000) baseRate = 150;
    else if (followers < 10000) baseRate = 200;
    else if (followers < 50000) baseRate = 250;
    else if (followers < 100000) baseRate = 300;
    else baseRate = 400;
  } else if (platform === 'tiktok') {
    if (followers < 10000) baseRate = 100;
    else if (followers < 50000) baseRate = 150;
    else if (followers < 100000) baseRate = 200;
    else baseRate = 300;
  } else if (platform === 'youtube') {
    if (followers < 1000) baseRate = 200;
    else if (followers < 10000) baseRate = 400;
    else if (followers < 50000) baseRate = 600;
    else baseRate = 800;
  }
  
  // Engagement multiplier (good engagement = 3-10%, great = 10%+)
  const engagementMultiplier = engagement >= 10 ? 1.5 : engagement >= 5 ? 1.2 : 1.0;
  
  return (followers / 1000) * baseRate * engagementMultiplier;
}

// Estimate affiliate income potential (conservative)
function getAffiliateIncome(followers: number, postsPerMonth: number): number {
  // Assume 2-5% of followers click affiliate links per month
  // Avg commission per click: R15-50
  const clickRate = Math.min(0.03, (followers / 100000) * 0.05); // scales down for larger audiences
  const avgCommission = 30;
  const monthlyClicks = followers * clickRate * (postsPerMonth / 10); // more posts = more opportunities
  
  return monthlyClicks * avgCommission;
}

export function calculateEarnings(inputs: CreatorInputs): EarningsBreakdown {
  const perPost = getBrandDealRate(inputs.platform, inputs.followers, inputs.engagementRate);
  const brandDealsMonthly = perPost * inputs.postsPerMonth;
  
  // Most SA micro-influencers don't monetize affiliate properly
  const affiliateMonthly = getAffiliateIncome(inputs.followers, inputs.postsPerMonth);
  const missedAffiliate = affiliateMonthly * 0.7; // assume they're only capturing 30% of potential
  
  const totalMonthly = brandDealsMonthly + (affiliateMonthly * 0.3); // current reality
  const totalYearly = totalMonthly * 12;
  
  return {
    brandDealsMonthly,
    affiliateMonthly,
    totalMonthly,
    totalYearly,
    perPost,
    missedAffiliate,
  };
}

// Format ZAR currency
export function formatZAR(amount: number, abbreviated = false): string {
  if (abbreviated) {
    if (amount >= 1_000_000) {
      return `R${(amount / 1_000_000).toFixed(1)}M`;
    } else if (amount >= 1_000) {
      return `R${Math.round(amount / 1_000)}K`;
    }
  }
  
  return `R${Math.round(amount).toLocaleString('en-ZA')}`;
}

// Tier labels
export function getCreatorTier(followers: number): string {
  if (followers < 5000) return 'Nano';
  if (followers < 10000) return 'Micro';
  if (followers < 50000) return 'Mid-Tier';
  if (followers < 100000) return 'Macro';
  return 'Mega';
}
