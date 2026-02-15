'use client';

import { useState } from 'react';
import Link from 'next/link';
import { calculateEarnings, formatZAR, getCreatorTier } from '@/lib/calculator';

export default function CalculatorPage() {
  const [platform, setPlatform] = useState<'instagram' | 'tiktok' | 'youtube'>('instagram');
  const [followers, setFollowers] = useState(8000);
  const [engagement, setEngagement] = useState(6);
  const [posts, setPosts] = useState(12);

  const results = calculateEarnings({
    platform,
    followers,
    engagementRate: engagement,
    postsPerMonth: posts,
  });

  const potentialWithAffiliate = results.totalMonthly + results.missedAffiliate;

  return (
    <div className="min-h-screen py-8 px-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <Link href="/" className="inline-flex items-center text-[#06b6d4] hover:text-[#0891b2] font-semibold mb-4">
          ← Back to Home
        </Link>
        <h1 className="text-5xl font-bold mb-4">
          <span className="gradient-text">Creator Earnings Calculator</span>
        </h1>
        <p className="text-xl text-[#c0c0d0]">
          See your full earning potential, per-post rates, and what you're leaving on the table.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
        {/* Left: Inputs */}
        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold mb-6">Your Details</h2>
          
          <div className="space-y-6">
            {/* Platform */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-[#c0c0d0]">
                Platform
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setPlatform('instagram')}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    platform === 'instagram'
                      ? 'bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white'
                      : 'bg-[#1a1a24] border border-[#2a2a3d] text-[#c0c0d0]'
                  }`}
                >
                  Instagram
                </button>
                <button
                  onClick={() => setPlatform('tiktok')}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    platform === 'tiktok'
                      ? 'bg-gradient-to-r from-[#69C9D0] to-[#00F2EA] text-black'
                      : 'bg-[#1a1a24] border border-[#2a2a3d] text-[#c0c0d0]'
                  }`}
                >
                  TikTok
                </button>
                <button
                  onClick={() => setPlatform('youtube')}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    platform === 'youtube'
                      ? 'bg-gradient-to-r from-[#FF0000] to-[#CC0000] text-white'
                      : 'bg-[#1a1a24] border border-[#2a2a3d] text-[#c0c0d0]'
                  }`}
                >
                  YouTube
                </button>
              </div>
            </div>

            {/* Followers */}
            <div>
              <label className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-[#c0c0d0]">
                  {platform === 'youtube' ? 'Subscribers' : 'Followers'}
                </span>
                <span className="text-xl font-bold text-[#10b981]">{followers.toLocaleString()}</span>
              </label>
              <input
                type="range"
                min="1000"
                max="200000"
                step="1000"
                value={followers}
                onChange={(e) => setFollowers(Number(e.target.value))}
                className="w-full h-3 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer accent-[#10b981]"
              />
              <div className="flex justify-between text-xs text-[#8888aa] mt-2">
                <span>1K</span>
                <span className="text-[#c0c0d0] font-semibold px-3 py-1 bg-[#1a1a24] rounded-full">
                  {getCreatorTier(followers)} Tier
                </span>
                <span>200K</span>
              </div>
            </div>

            {/* Engagement */}
            <div>
              <label className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-[#c0c0d0]">Engagement Rate</span>
                <span className="text-xl font-bold text-[#06b6d4]">{engagement}%</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="20"
                step="0.5"
                value={engagement}
                onChange={(e) => setEngagement(Number(e.target.value))}
                className="w-full h-3 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer accent-[#06b6d4]"
              />
              <div className="flex justify-between text-xs text-[#8888aa] mt-2">
                <span>0.5%</span>
                <span className="text-[#c0c0d0] font-semibold">
                  {engagement >= 10 ? '🔥 Great' : engagement >= 5 ? '👍 Good' : engagement >= 3 ? '😐 Average' : '📉 Low'}
                </span>
                <span>20%</span>
              </div>
            </div>

            {/* Posts per Month */}
            <div>
              <label className="flex justify-between items-center mb-3">
                <span className="text-sm font-semibold text-[#c0c0d0]">Posts per Month</span>
                <span className="text-xl font-bold text-[#7c3aed]">{posts}</span>
              </label>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={posts}
                onChange={(e) => setPosts(Number(e.target.value))}
                className="w-full h-3 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer accent-[#7c3aed]"
              />
              <div className="flex justify-between text-xs text-[#8888aa] mt-2">
                <span>1/month</span>
                <span>30/month</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="space-y-6">
          {/* Main Earnings Card */}
          <div className="glass-card p-8 bg-gradient-to-br from-[#10b981]/10 to-[#059669]/5 border-2 border-[#10b981]/30">
            <p className="text-sm font-semibold text-[#8888aa] mb-2">YOUR CURRENT EARNING POTENTIAL</p>
            <p className="text-6xl font-bold text-[#10b981] mb-3 tabular-nums">
              {formatZAR(results.totalMonthly)}
            </p>
            <p className="text-xl text-[#c0c0d0] mb-6">
              per month · {formatZAR(results.totalYearly)} per year
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0f0f14] rounded-xl p-4">
                <p className="text-xs text-[#8888aa] mb-1">Per Post</p>
                <p className="text-2xl font-bold text-[#10b981] tabular-nums">{formatZAR(results.perPost)}</p>
              </div>
              <div className="bg-[#0f0f14] rounded-xl p-4">
                <p className="text-xs text-[#8888aa] mb-1">Brand Deals</p>
                <p className="text-2xl font-bold text-[#10b981] tabular-nums">{formatZAR(results.brandDealsMonthly)}</p>
              </div>
            </div>
          </div>

          {/* Missing Money Alert */}
          {results.missedAffiliate > 500 && (
            <div className="glass-card p-8 bg-gradient-to-br from-[#f59e0b]/10 to-[#f59e0b]/5 border-2 border-[#f59e0b]/30">
              <div className="flex items-start gap-4 mb-4">
                <span className="text-4xl">💸</span>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-[#f59e0b]">
                    You're Leaving Money on the Table
                  </h3>
                  <p className="text-[#c0c0d0] mb-4">
                    Without proper affiliate monetization, you're missing out on:
                  </p>
                  <p className="text-5xl font-bold text-[#10b981] mb-2 tabular-nums">
                    {formatZAR(results.missedAffiliate)}
                  </p>
                  <p className="text-lg text-[#c0c0d0]">
                    per month · {formatZAR(results.missedAffiliate * 12)} per year
                  </p>
                </div>
              </div>
              
              <div className="bg-[#0f0f14] rounded-xl p-4 mt-4">
                <p className="text-sm text-[#8888aa] mb-2">With affiliate links, you could earn:</p>
                <p className="text-3xl font-bold text-[#10b981] tabular-nums">
                  {formatZAR(potentialWithAffiliate)}/month
                </p>
              </div>
            </div>
          )}

          {/* Breakdown */}
          <div className="glass-card p-8">
            <h3 className="text-xl font-bold mb-6">Income Breakdown</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-[#2a2a3d]">
                <span className="text-[#c0c0d0]">Brand Deals ({posts} posts)</span>
                <span className="text-xl font-bold text-[#10b981] tabular-nums">
                  {formatZAR(results.brandDealsMonthly)}
                </span>
              </div>
              
              <div className="flex justify-between items-center pb-4 border-b border-[#2a2a3d]">
                <span className="text-[#c0c0d0]">Current Affiliate Income</span>
                <span className="text-xl font-bold text-[#10b981] tabular-nums">
                  {formatZAR(results.affiliateMonthly * 0.3)}
                </span>
              </div>
              
              <div className="flex justify-between items-center pb-4 border-b border-[#2a2a3d]">
                <span className="text-[#f59e0b]">Missed Affiliate (What You're Leaving)</span>
                <span className="text-xl font-bold text-[#f59e0b] tabular-nums">
                  -{formatZAR(results.missedAffiliate)}
                </span>
              </div>
              
              <div className="flex justify-between items-center pt-4">
                <span className="font-bold text-[#f0f0f5]">Total Monthly</span>
                <span className="text-3xl font-bold text-[#10b981] tabular-nums">
                  {formatZAR(results.totalMonthly)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
