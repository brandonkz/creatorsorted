'use client';

import { useState } from 'react';
import Link from 'next/link';
import { calculateEarnings, formatZAR, getCreatorTier } from '@/lib/calculator';

export default function HomePage() {
  const [platform, setPlatform] = useState<'instagram' | 'tiktok' | 'youtube'>('instagram');
  const [followers, setFollowers] = useState(5000);
  const [engagement, setEngagement] = useState(5);
  const [posts, setPosts] = useState(8);

  const results = calculateEarnings({
    platform,
    followers,
    engagementRate: engagement,
    postsPerMonth: posts,
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#7c3aed] via-[#06b6d4] to-[#10b981] opacity-10"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
        
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-4 px-4 py-2 bg-[#1a1a24] border border-[#2a2a3d] rounded-full text-sm text-[#06b6d4] font-medium">
              🇿🇦 Built for South African Creators
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Know Your <span className="gradient-text">True Worth</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-[#c0c0d0] max-w-3xl mx-auto mb-8">
              The only earnings calculator built for SA micro-influencers. 
              Discover what you should charge, track what you're missing, and monetize smarter.
            </p>
          </div>

          {/* Mini Calculator Card */}
          <div className="max-w-2xl mx-auto glass-card p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center">Calculate Your Earning Potential</h3>
            
            <div className="space-y-6">
              {/* Platform Selection */}
              <div>
                <label className="block text-sm font-semibold mb-3 text-[#c0c0d0]">
                  Your Platform
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => setPlatform('instagram')}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                      platform === 'instagram'
                        ? 'bg-gradient-to-r from-[#E1306C] to-[#C13584] text-white'
                        : 'bg-[#1a1a24] border border-[#2a2a3d] text-[#c0c0d0] hover:border-[#E1306C]'
                    }`}
                  >
                    Instagram
                  </button>
                  <button
                    onClick={() => setPlatform('tiktok')}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                      platform === 'tiktok'
                        ? 'bg-gradient-to-r from-[#69C9D0] to-[#00F2EA] text-black'
                        : 'bg-[#1a1a24] border border-[#2a2a3d] text-[#c0c0d0] hover:border-[#69C9D0]'
                    }`}
                  >
                    TikTok
                  </button>
                  <button
                    onClick={() => setPlatform('youtube')}
                    className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                      platform === 'youtube'
                        ? 'bg-gradient-to-r from-[#FF0000] to-[#CC0000] text-white'
                        : 'bg-[#1a1a24] border border-[#2a2a3d] text-[#c0c0d0] hover:border-[#FF0000]'
                    }`}
                  >
                    YouTube
                  </button>
                </div>
              </div>

              {/* Followers */}
              <div>
                <label className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-[#c0c0d0]">Followers</span>
                  <span className="text-lg font-bold text-[#10b981]">{followers.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="1000"
                  value={followers}
                  onChange={(e) => setFollowers(Number(e.target.value))}
                  className="w-full h-2 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer accent-[#10b981]"
                />
                <div className="flex justify-between text-xs text-[#8888aa] mt-1">
                  <span>1K</span>
                  <span className="text-[#c0c0d0] font-semibold">{getCreatorTier(followers)}</span>
                  <span>100K</span>
                </div>
              </div>

              {/* Engagement */}
              <div>
                <label className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-[#c0c0d0]">Engagement Rate</span>
                  <span className="text-lg font-bold text-[#06b6d4]">{engagement}%</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={engagement}
                  onChange={(e) => setEngagement(Number(e.target.value))}
                  className="w-full h-2 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer accent-[#06b6d4]"
                />
                <div className="flex justify-between text-xs text-[#8888aa] mt-1">
                  <span>1%</span>
                  <span className="text-[#c0c0d0] font-semibold">
                    {engagement >= 10 ? '🔥 Great' : engagement >= 5 ? '👍 Good' : '📉 Low'}
                  </span>
                  <span>20%</span>
                </div>
              </div>

              {/* Posts per Month */}
              <div>
                <label className="flex justify-between items-center mb-3">
                  <span className="text-sm font-semibold text-[#c0c0d0]">Posts/Month</span>
                  <span className="text-lg font-bold text-[#7c3aed]">{posts}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={posts}
                  onChange={(e) => setPosts(Number(e.target.value))}
                  className="w-full h-2 bg-[#1a1a24] rounded-lg appearance-none cursor-pointer accent-[#7c3aed]"
                />
                <div className="flex justify-between text-xs text-[#8888aa] mt-1">
                  <span>1</span>
                  <span>30</span>
                </div>
              </div>

              {/* Results */}
              <div className="mt-8 pt-6 border-t-2 border-[#2a2a3d]">
                <div className="text-center mb-6">
                  <p className="text-sm font-semibold text-[#8888aa] mb-2">
                    YOUR EARNING POTENTIAL
                  </p>
                  <p className="text-5xl font-bold text-[#10b981] mb-2 tabular-nums">
                    {formatZAR(results.totalMonthly)}/mo
                  </p>
                  <p className="text-lg text-[#c0c0d0]">
                    {formatZAR(results.totalYearly)} per year
                  </p>
                </div>

                {results.missedAffiliate > 500 && (
                  <div className="bg-gradient-to-r from-[#f59e0b]/20 to-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xl p-4 mb-6">
                    <p className="text-sm font-semibold text-[#f59e0b] mb-1">
                      💸 You're leaving money on the table
                    </p>
                    <p className="text-[#c0c0d0]">
                      Without affiliate links, you're missing out on{' '}
                      <span className="font-bold text-[#10b981]">{formatZAR(results.missedAffiliate)}/month</span>
                    </p>
                  </div>
                )}
                
                <Link
                  href="/calculator"
                  className="block w-full bg-gradient-to-r from-[#7c3aed] to-[#06b6d4] text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-105 shadow-lg text-center"
                >
                  See Full Breakdown →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Built for <span className="text-[#10b981]">SA Creators</span>, by SA Creators
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Real ZAR Rates</h3>
              <p className="text-[#c0c0d0]">
                No more converting USD. Get accurate rates based on the actual SA market.
              </p>
            </div>

            <div className="glass-card p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-[#06b6d4] to-[#0891b2] rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Know Your Worth</h3>
              <p className="text-[#c0c0d0]">
                Stop undercharging. See what creators in your tier are actually earning.
              </p>
            </div>

            <div className="glass-card p-8">
              <div className="w-14 h-14 bg-gradient-to-br from-[#7c3aed] to-[#6d28d9] rounded-xl flex items-center justify-center mb-4">
                <span className="text-3xl">🎯</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Find Missing Income</h3>
              <p className="text-[#c0c0d0]">
                Discover affiliate programs you should be using but aren't.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center glass-card p-12">
          <h2 className="text-4xl font-bold mb-6">
            Ready to monetize smarter?
          </h2>
          <p className="text-xl text-[#c0c0d0] mb-8 max-w-2xl mx-auto">
            Join hundreds of SA creators who stopped guessing and started earning what they're worth.
          </p>
          <Link
            href="/calculator"
            className="inline-block bg-gradient-to-r from-[#10b981] to-[#059669] text-white font-bold py-4 px-10 rounded-xl transition-all transform hover:scale-105 shadow-lg text-lg"
          >
            Calculate Your Full Potential
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#2a2a3d] py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#8888aa] mb-4">
            <strong>CreatorSorted</strong> — Helping SA creators monetize smarter since 2026
          </p>
          <p className="text-xs text-[#8888aa]">
            Rates are estimates based on SA market data. Actual earnings vary.
          </p>
        </div>
      </footer>
    </div>
  );
}
