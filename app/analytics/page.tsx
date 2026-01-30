'use client';

import DashboardLayout from '@/components/layout/DashboardLayout';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

// Mock Data for Post Performance
const posts = [
    {
        id: 1,
        title: 'New features for our AI integration',
        tags: ['#ai', '#innovation', '#tech'],
        date: 'Oct 24, 2023',
        platform: 'facebook',
        impressions: '12,482',
        engagement: '5.8%',
        icon: 'emoji_events',
        iconColor: 'text-amber-400'
    },
    {
        id: 2,
        title: 'The ultimate guide to social fly...',
        tags: ['#marketing', '#tips'],
        date: 'Oct 22, 2023',
        platform: 'threads', // Using threads logo logic or alternate
        impressions: '8,103',
        engagement: '4.2%',
        icon: 'emoji_events',
        iconColor: 'text-amber-400'
    },
    {
        id: 3,
        title: 'Weekly team spotlight: Meet Sar...',
        tags: ['#culture', '#team'],
        date: 'Oct 20, 2023',
        platform: 'facebook',
        impressions: '4,520',
        engagement: '2.1%'
    },
    {
        id: 4,
        title: 'Office vibes today 🌿',
        tags: ['#startup', '#growth'],
        date: 'Oct 19, 2023',
        platform: 'facebook',
        impressions: '3,891',
        engagement: '1.8%'
    },
    {
        id: 5,
        title: 'Customer success story: How Br...',
        tags: ['#case-study', '#b2b'],
        date: 'Oct 18, 2023',
        platform: 'threads',
        impressions: '9,122',
        engagement: '3.9%'
    }
];

export default function AnalyticsPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3; // Setting to 3 so pagination is visible with 5 mock posts

    // Date Range state
    const [isDateModalOpen, setIsDateModalOpen] = useState(false);
    const [dateRange, setDateRange] = useState({
        startDate: new Date(2026, 0, 1),
        endDate: new Date(2026, 0, 31)
    });
    const [activePreset, setActivePreset] = useState('Last 30 Days');

    const totalPages = Math.ceil(posts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentPosts = posts.slice(startIndex, startIndex + itemsPerPage);

    const handleNext = () => {
        if (currentPage < totalPages) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }
    };
    return (
        <DashboardLayout title="Analytics">
            <div className="flex flex-col min-h-screen bg-slate-50">
                {/* Header Filters */}
                <div className="bg-white px-8 py-6 flex items-center justify-between sticky top-16 z-10">
                    <div className="flex items-center gap-6">
                        <FilterDropdown
                            label="All Platforms"
                            topLabel="Platform"
                            options={[
                                { label: 'All Platforms', icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPHJlY3QgeD0iOCIgeT0iMiIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPHJlY3QgeD0iMTQiIHk9IjIiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjIiIHk9IjgiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjgiIHk9IjgiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjE0IiB5PSI4IiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiByeD0iMSIgZmlsbD0iIzBiZTI3ZCIvPgo8cmVjdCB4PSIyIiB5PSIxNCIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPHJlY3QgeD0iOCIgeT0iMTQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjE0IiB5PSIxNCIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPC9zdmc+Cg==' },
                                { label: 'Instagram', icon: '/assets/applogos/instagram.svg' },
                                { label: 'Facebook', icon: '/assets/applogos/facebook.svg' },
                                { label: 'LinkedIn', icon: '/assets/applogos/linkedin.svg' },
                                { label: 'Twitter / X', icon: '/assets/applogos/x.svg' },
                                { label: 'Threads', icon: '/assets/Analytics icons/mingcute_threads-line.svg' },
                                { label: 'TikTok', icon: '/assets/applogos/tiktok.svg' }
                            ]}
                        />
                        <div className="flex flex-col gap-1.5">
                            <label className="text-[11px] font-bold text-slate-400/80 tracking-tight ml-0.5">Date Range</label>
                            <button
                                onClick={() => setIsDateModalOpen(true)}
                                className="w-[180px] h-[34px] bg-[#F8FAFC] hover:bg-slate-200 text-slate-700 rounded border border-[#D7D7D7] text-xs font-bold transition-colors px-4 flex items-center justify-between"
                            >
                                <span className="truncate">
                                    {dateRange.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {dateRange.endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                                <Image
                                    src="/assets/Teams/mynaui_chevron-up.svg"
                                    alt="Expand"
                                    width={16}
                                    height={16}
                                    className="rotate-180"
                                />
                            </button>
                        </div>
                        <FilterDropdown
                            label="All"
                            topLabel="Post Type"
                            options={[
                                { label: 'All Types', icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3QgeD0iMiIgeT0iMiIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPHJlY3QgeD0iOCIgeT0iMiIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPHJlY3QgeD0iMTQiIHk9IjIiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjIiIHk9IjgiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjgiIHk9IjgiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjE0IiB5PSI4IiB3aWR0aD0iNCIgaGVpZ2h0PSI0IiByeD0iMSIgZmlsbD0iIzBiZTI3ZCIvPgo8cmVjdCB4PSIyIiB5PSIxNCIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPHJlY3QgeD0iOCIgeT0iMTQiIHdpZHRoPSI0IiBoZWlnaHQ9IjQiIHJ4PSIxIiBmaWxsPSIjMGJlMjdkIi8+CjxyZWN0IHg9IjE0IiB5PSIxNCIgd2lkdGg9IjQiIGhlaWdodD0iNCIgcng9IjEiIGZpbGw9IiMwYmUyN2QiLz4KPC9zdmc+Cg==' },
                                { label: 'Static Posts', icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB4PSIzIiB5PSIzIiB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHJ4PSIyIiByeT0iMiIvPgo8Y2lyY2xlIGN4PSI4LjUiIGN5PSI4LjUiIHI9IjEuNSIvPgo8cG9seWxpbmUgcG9pbnRzPSIyMSAxNSAxNiAxMCA1IDIxIi8+Cjwvc3ZnPg==' },
                                { label: 'Video / Reels', icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB4PSIyIiB5PSIyIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHJ4PSIyLjEiIHJ5PSIyLjEiLz4KPHBhdGggZD0iTTE2IDJ2MjBNOCAyVjIybTE0LTdoLTRtNC00aC00bTQtNGgtNG0tMTItNGgtNG00IDRoLTRtNCA0aC00Ii8+Cjwvc3ZnPg==' },
                                { label: 'Carousels', icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cmVjdCB4PSIyIiB5PSI3IiB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHJ4PSIyIiByeT0iMiIvPgo8cGF0aCBkPSJNOSAySDE1QzE2Ljg2OTEgMiAxOC4zNjgxIDIuNjkxNzIgMTkuNDAyNiAzLjgyNjIxQzIwLjUzNyA0Ljk2MDY5IDIxLjIyODggNi40NTk3OCAyMS4yMjg4IDguMzI4OTRWMTQuMzI4OSIvPgo8L3N2Zz4=' },
                                { label: 'Stories', icon: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPgo8cG9seWxpbmUgcG9pbnRzPSIxMiA2IDEyIDEyIDE2IDE0Ii8+Cjwvc3ZnPg==' }
                            ]}
                            minWidth="140px"
                        />
                        <FilterDropdown
                            label="All Labels"
                            topLabel="Labels"
                            options={['All Labels', 'Campaign: Summer 24', 'Product Launch', 'Ad Creative', 'User Feedback', 'Promotional', 'Tutorials']}
                            variant="checkbox"
                            showSearch={true}
                        />
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                        Export PDF Report
                    </button>
                </div>

                <DateRangeModal
                    isOpen={isDateModalOpen}
                    onClose={() => setIsDateModalOpen(false)}
                    dateRange={dateRange}
                    onApply={(range) => setDateRange(range)}
                    activePreset={activePreset}
                    setActivePreset={setActivePreset}
                />

                <div className="flex-1 w-full p-8 flex flex-col xl:flex-row gap-8 items-start">

                    {/* LEFT COLUMN - MAIN CONTENT */}
                    <div className="flex-1 w-full space-y-6">

                        {/* Quick Goal Card */}
                        <div className="bg-[#0be27d] rounded-2xl p-6 text-white relative overflow-hidden">
                            <div className="absolute top-6 right-6">
                                <Image
                                    src="/assets/Analytics icons/material-symbols_trending-up.svg"
                                    alt="Trending Up"
                                    width={24}
                                    height={24}
                                />
                            </div>

                            <h3 className="text-xs font-bold uppercase tracking-wider text-white/80 mb-2">Quick Goal</h3>
                            <div className="text-5xl font-bold mb-1">42,000</div>
                            <p className="text-sm text-white/90 mb-6">Impressions needed to reach Monthly Goal</p>

                            <div className="flex items-end justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                                <span>65% Achieved</span>
                                <span>8 Days Left</span>
                            </div>
                            <div className="w-full h-2 bg-black/20 rounded-full overflow-hidden">
                                <div className="h-full bg-white rounded-full" style={{ width: '65%' }}></div>
                            </div>
                        </div>

                        {/* Post Performance Table */}
                        <div className="bg-white rounded-2xl overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                                <h2 className="font-bold text-slate-900">Post Performance</h2>
                                <button className="flex items-center gap-1 text-xs font-bold text-slate-600">
                                    Sorting by: <span className="text-[#0be27d]">Engagement Rate</span>
                                    <Image
                                        src="/assets/Analytics icons/tabler_arrow-down.svg"
                                        alt="Sort"
                                        width={16}
                                        height={16}
                                    />
                                </button>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-slate-50 text-left">
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider w-1/3">Post Preview</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Platform</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Impressions</th>
                                            <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Engagement</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {currentPosts.map((post) => (
                                            <tr key={post.id} className="hover:bg-slate-50/50 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-start gap-3">
                                                        {post.icon ? (
                                                            post.icon === 'emoji_events' ? (
                                                                <Image
                                                                    src="/assets/Analytics icons/div.absolute.svg"
                                                                    alt="Trophy"
                                                                    width={19}
                                                                    height={19}
                                                                    className="mt-0.5"
                                                                />
                                                            ) : (
                                                                <span className={`material-icons text-sm ${post.iconColor} mt-0.5`}>{post.icon}</span>
                                                            )
                                                        ) : null}
                                                        <div>
                                                            <p className="font-bold text-slate-800 text-sm line-clamp-1">{post.title}</p>
                                                            <div className="flex flex-wrap gap-1 mt-1">
                                                                {post.tags.map(tag => (
                                                                    <span key={tag} className="text-[10px] text-slate-400">{tag}</span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-xs font-medium text-slate-500">{post.date}</td>
                                                <td className="px-6 py-4">
                                                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center">
                                                        {post.platform === 'facebook' && <img src="/assets/applogos/facebook.svg" className="w-3.5 h-3.5" alt="Facebook" />}
                                                        {post.platform === 'threads' && (
                                                            <Image
                                                                src="/assets/Analytics icons/mail.svg"
                                                                alt="Threads"
                                                                width={14}
                                                                height={14}
                                                            />
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-bold text-slate-700 text-right">{post.impressions}</td>
                                                <td className="px-6 py-4 text-sm font-bold text-[#0be27d] text-right">{post.engagement}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs text-slate-400 font-medium">
                                    Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, posts.length)} of {posts.length} posts
                                </span>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handlePrevious}
                                        disabled={currentPage === 1}
                                        className="px-3 py-1 text-xs font-bold text-slate-400 hover:text-slate-600 disabled:opacity-50 transition-colors"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        disabled={currentPage === totalPages}
                                        className="px-3 py-1 text-xs font-bold text-slate-800 hover:text-slate-900 disabled:opacity-50 transition-colors"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN - SIDEBAR */}
                    <div className="w-full xl:w-96 space-y-6">

                        <div className="bg-white rounded-2xl p-6 relative overflow-hidden">
                            {/* Decorative Background Blob */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full translate-x-1/3 -translate-y-1/3 blur-2xl"></div>

                            <div className="flex items-center gap-2 mb-6">
                                <Image
                                    src="/assets/Analytics icons/div.w-8.svg"
                                    alt="AI Insights"
                                    width={32}
                                    height={32}
                                />
                                <h3 className="font-bold text-slate-900">AI Insights & Actions</h3>
                            </div>

                            {/* Repeat Themes */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Repeat Themes</span>
                                    <span className="px-1.5 py-0.5 bg-emerald-100 text-[#0be27d] text-[10px] font-bold rounded">Trending High</span>
                                </div>
                                <div className="space-y-3">
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                        <p className="text-xs font-bold text-slate-800 mb-1">Interactive Polls</p>
                                        <p className="text-[10px] text-slate-500 leading-relaxed">Engagement is +24% higher on posts featuring interactive elements.</p>
                                    </div>
                                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                        <p className="text-xs font-bold text-slate-800 mb-1">Behind the Scenes</p>
                                        <p className="text-[10px] text-slate-500 leading-relaxed">Video content showing team culture reaches 2x more new followers.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Avoid Formats */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avoid Formats</span>
                                    <span className="px-1.5 py-0.5 bg-red-100 text-red-500 text-[10px] font-bold rounded">Declining</span>
                                </div>
                                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                    <p className="text-xs font-bold text-slate-800 mb-1">Long-form Static Text</p>
                                    <p className="text-[10px] text-slate-500 leading-relaxed">"Your audience's attention span has dropped. Consider converting text-heavy posts into 3-slide carousels for better retention."</p>
                                </div>
                            </div>

                            {/* Schedule Suggestions */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-3">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Schedule Suggestions</span>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between bg-emerald-50/50 p-2 rounded-lg border border-emerald-100">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-[#0be27d] text-white px-2 py-1 rounded text-[10px] font-bold text-center leading-tight">
                                                TUE<br /><span className="text-sm">26</span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Tuesday at 9:15 AM</p>
                                                <p className="text-[10px] text-slate-500">Optimal for LinkedIn Reach</p>
                                            </div>
                                        </div>
                                        <button className="flex items-center justify-center transition-opacity hover:opacity-80">
                                            <Image
                                                src="/assets/Analytics icons/button.ml-auto.svg"
                                                alt="Add"
                                                width={28}
                                                height={32}
                                            />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-slate-200 text-slate-500 px-2 py-1 rounded text-[10px] font-bold text-center leading-tight">
                                                FRI<br /><span className="text-sm">29</span>
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-slate-800">Friday at 6:00 PM</p>
                                                <p className="text-[10px] text-slate-500">Optimal for Instagram Reels</p>
                                            </div>
                                        </div>
                                        <button className="flex items-center justify-center transition-opacity hover:opacity-80">
                                            <Image
                                                src="/assets/Analytics icons/button.ml-auto.svg"
                                                alt="Add"
                                                width={28}
                                                height={32}
                                                className="grayscale opacity-60"
                                            />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full py-3 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg">
                                View Detailed AI Forecast
                            </button>

                        </div>
                    </div>

                </div>
            </div >
        </DashboardLayout >
    );
}

interface FilterOption {
    label: string;
    icon?: string;
}

interface FilterDropdownProps {
    label: string;
    topLabel?: string;
    options?: (string | FilterOption)[];
    variant?: 'list' | 'checkbox';
    heading?: string;
    minWidth?: string;
    showSearch?: boolean;
}

function FilterDropdown({ label, topLabel, options, variant = 'list', heading, minWidth = '140px', showSearch }: FilterDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState(() => {
        if (!options) return label;
        const first = options[0];
        return typeof first === 'string' ? first : first.label;
    });
    const [checkedItems, setCheckedItems] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleCheckbox = (option: string) => {
        if (checkedItems.includes(option)) {
            setCheckedItems(checkedItems.filter(item => item !== option));
        } else {
            setCheckedItems([...checkedItems, option]);
        }
    };

    return (
        <div className="flex flex-col gap-1.5" ref={dropdownRef}>
            {topLabel && (
                <label className="text-[11px] font-bold text-slate-400/80 tracking-tight ml-0.5">
                    {topLabel}
                </label>
            )}
            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ minWidth: minWidth }}
                    className="flex items-center gap-2 px-4 h-[34px] bg-[#F8FAFC] hover:bg-slate-200 text-slate-700 rounded border border-[#D7D7D7] text-xs font-bold transition-colors w-full justify-between"
                >
                    <span className="truncate">
                        {variant === 'checkbox' ? label : (options && selected === (typeof options[0] === 'string' ? options[0] : options[0].label) ? label : selected)}
                    </span>
                    <Image
                        src="/assets/Teams/mynaui_chevron-up.svg"
                        alt="Expand"
                        width={16}
                        height={16}
                        className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                </button>

                {isOpen && options && options.length > 0 && (
                    <div className="absolute top-full left-0 mt-2 w-full min-w-[220px] bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 py-2 z-20 flex flex-col max-h-[400px]">
                        {showSearch && (
                            <div className="px-3 py-1.5 border-b border-slate-50 mb-1">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search labels..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[11px] font-bold placeholder:text-slate-300 focus:outline-none focus:border-[#0be27d] transition-all"
                                    />
                                </div>
                            </div>
                        )}

                        {heading && (
                            <div className="px-4 mb-3">
                                <h4 className="text-[10px] font-bold text-black uppercase tracking-wider">{heading}</h4>
                            </div>
                        )}

                        <div className="overflow-y-auto flex-1">
                            {options
                                .filter(option => {
                                    const label = typeof option === 'string' ? option : option.label;
                                    return label.toLowerCase().includes(searchQuery.toLowerCase());
                                })
                                .map((option, index) => {
                                    const optionLabel = typeof option === 'string' ? option : option.label;
                                    const optionIcon = typeof option === 'string' ? undefined : option.icon;

                                    if (variant === 'checkbox') {
                                        const isChecked = checkedItems.includes(optionLabel);
                                        return (
                                            <button
                                                key={index}
                                                onClick={() => toggleCheckbox(optionLabel)}
                                                className="px-4 py-1.5 flex items-center justify-between group hover:bg-slate-50 transition-colors"
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-4 h-4 rounded-full flex items-center justify-center border transition-all
                                                ${isChecked ? 'bg-[#0be27d] border-[#0be27d]' : 'border-slate-200 bg-slate-50 group-hover:border-[#0be27d]'}\r\n                                            `}>
                                                        {isChecked && (
                                                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        )}
                                                    </div>
                                                    <span className={`text-[12px] font-bold ${isChecked ? 'text-slate-900' : 'text-slate-500 hover:text-slate-900 transition-colors'}`}>{optionLabel}</span>
                                                </div>
                                            </button>
                                        );
                                    } else {
                                        const isSelected = selected === optionLabel;
                                        return (
                                            <button
                                                key={index}
                                                onClick={() => {
                                                    setSelected(optionLabel);
                                                    setIsOpen(false);
                                                }}
                                                className={`px-4 py-2.5 text-left text-xs font-bold transition-colors flex items-center justify-between
                                            ${isSelected ? 'bg-slate-50/50' : 'hover:bg-slate-50'}
                                        `}
                                            >
                                                <div className="flex items-center gap-3">
                                                    {optionIcon && (
                                                        <div className="w-5 h-5 flex items-center justify-center">
                                                            <Image src={optionIcon} alt={optionLabel} width={20} height={20} />
                                                        </div>
                                                    )}
                                                    <span className={isSelected ? 'text-[#0be27d]' : 'text-slate-600 hover:text-slate-900'}>
                                                        {optionLabel}
                                                    </span>
                                                </div>
                                                {isSelected && (
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M11.6666 3.5L5.24992 9.91667L2.33325 7" stroke="#0be27d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </button>
                                        );
                                    }
                                })}
                        </div>

                        {variant === 'checkbox' ? (
                            <div className="px-4 py-3 border-t border-slate-50 mt-1 flex items-center justify-between">
                                <button
                                    onClick={() => setCheckedItems([])}
                                    className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider"
                                >
                                    Clear All
                                </button>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="bg-[#0be27d] text-white px-3.5 py-1.5 rounded-md text-[10px] font-bold hover:bg-[#09c46d] transition-all shadow-lg shadow-emerald-100"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="my-1 border-t border-slate-50"></div>
                                <button
                                    onClick={() => {
                                        const firstOption = options[0];
                                        setSelected(typeof firstOption === 'string' ? firstOption : firstOption.label);
                                        setIsOpen(false);
                                    }}
                                    className="px-4 py-2.5 text-left text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider"
                                >
                                    Reset Filters
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function DateRangeModal({ isOpen, onClose, dateRange, onApply, activePreset, setActivePreset }: {
    isOpen: boolean;
    onClose: () => void;
    dateRange: { startDate: Date; endDate: Date };
    onApply: (range: { startDate: Date; endDate: Date }) => void;
    activePreset: string;
    setActivePreset: (preset: string) => void;
}) {
    const [tempRange, setTempRange] = useState(dateRange);
    const [viewDate, setViewDate] = useState(new Date(2026, 0, 1)); // Viewing January 2026
    const presets = ['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'This Month', 'Last Month'];

    const getPresetRange = (preset: string) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        let start = new Date(today);
        let end = new Date(today);

        switch (preset) {
            case 'Today':
                break;
            case 'Yesterday':
                start.setDate(today.getDate() - 1);
                end.setDate(today.getDate() - 1);
                break;
            case 'Last 7 Days':
                start.setDate(today.getDate() - 7);
                break;
            case 'Last 30 Days':
                start.setDate(today.getDate() - 30);
                break;
            case 'This Month':
                start = new Date(today.getFullYear(), today.getMonth(), 1);
                break;
            case 'Last Month':
                start = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                end = new Date(today.getFullYear(), today.getMonth(), 0);
                break;
        }
        return { startDate: start, endDate: end };
    };

    const handlePresetClick = (preset: string) => {
        setActivePreset(preset);
        const range = getPresetRange(preset);
        setTempRange(range);
    };

    const handleDateClick = (day: number) => {
        const clickedDate = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
        clickedDate.setHours(0, 0, 0, 0);

        if (tempRange.startDate.getTime() !== tempRange.endDate.getTime()) {
            // Already have a range, start a new one
            setTempRange({ startDate: clickedDate, endDate: clickedDate });
            setActivePreset('');
        } else {
            // Only have one date, complete the range
            if (clickedDate < tempRange.startDate) {
                setTempRange({ startDate: clickedDate, endDate: tempRange.startDate });
            } else {
                setTempRange({ ...tempRange, endDate: clickedDate });
            }
        }
    };

    const isDateInRange = (day: number) => {
        const current = new Date(viewDate.getFullYear(), viewDate.getMonth(), day).getTime();
        return current >= tempRange.startDate.getTime() && current <= tempRange.endDate.getTime();
    };

    const isStart = (day: number) => {
        return new Date(viewDate.getFullYear(), viewDate.getMonth(), day).getTime() === tempRange.startDate.getTime();
    };

    const isEnd = (day: number) => {
        return new Date(viewDate.getFullYear(), viewDate.getMonth(), day).getTime() === tempRange.endDate.getTime();
    };

    // Calendar generation logic
    const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
    const prevMonthLastDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 0).getDate();

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-[620px] overflow-hidden flex flex-col"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-1 min-h-[400px]">
                    {/* Presets Sidebar */}
                    <div className="w-44 border-r border-slate-100/60 p-6 flex flex-col">
                        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mb-6">Presets</span>
                        <div className="flex-1 space-y-1">
                            {presets.map(preset => (
                                <button
                                    key={preset}
                                    onClick={() => handlePresetClick(preset)}
                                    className={`w-full text-left px-5 py-3 rounded-lg text-[13px] font-bold transition-all
                                        ${activePreset === preset ? 'bg-[#DDF8E9] text-[#0BE27D]' : 'text-slate-600 hover:bg-slate-50'}
                                    `}
                                >
                                    {preset}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Calendar Area */}
                    <div className="flex-1 p-8 flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <button
                                onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
                                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <Image
                                    src="/assets/Analytics icons/material-symbols_chevron-right.svg"
                                    alt="Previous Month"
                                    width={20}
                                    height={20}
                                />
                            </button>
                            <h3 className="font-extrabold text-slate-900 text-sm">
                                {viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </h3>
                            <button
                                onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
                                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <Image
                                    src="/assets/Analytics icons/material-symbols_chevron-right (1).svg"
                                    alt="Next Month"
                                    width={20}
                                    height={20}
                                />
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-y-4 text-center mb-4">
                            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                                <span key={day} className="text-[10px] font-bold text-slate-300 tracking-wider">{day}</span>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 mt-2 border-l border-t border-slate-100">
                            {/* Previous Month Days */}
                            {Array.from({ length: firstDayOfMonth }).map((_, i) => {
                                const day = prevMonthLastDay - firstDayOfMonth + i + 1;
                                return (
                                    <div key={`prev-${i}`} className="h-11 flex items-center justify-center border-r border-b border-slate-100 bg-white">
                                        <span className="text-sm font-bold text-slate-200">{day}</span>
                                    </div>
                                );
                            })}

                            {/* Current Month Days */}
                            {Array.from({ length: daysInMonth }).map((_, i) => {
                                const day = i + 1;
                                const active = isDateInRange(day);
                                const start = isStart(day);
                                const end = isEnd(day);
                                return (
                                    <div
                                        key={day}
                                        className={`h-11 flex items-center justify-center border-r border-b border-slate-100 transition-colors
                                            ${active ? 'bg-[#DDF8E9]' : 'bg-white'}
                                        `}
                                    >
                                        <button
                                            onClick={() => handleDateClick(day)}
                                            className={`w-full h-full text-[13px] flex items-center justify-center transition-all
                                            ${(start || end) ? 'text-[#0BE27D] font-extrabold' : active ? 'text-slate-400 font-bold' : 'text-slate-800 font-bold hover:bg-slate-50'}
                                        `}>
                                            {day}
                                        </button>
                                    </div>
                                );
                            })}

                            {/* Next Month Days */}
                            {Array.from({ length: 42 - daysInMonth - firstDayOfMonth }).map((_, i) => {
                                const day = i + 1;
                                return (
                                    <div key={`next-${i}`} className="h-11 flex items-center justify-center border-r border-b border-slate-100 bg-white">
                                        <span className="text-sm font-bold text-slate-200">{day}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-8 py-5 bg-white border-t border-slate-100/60 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">SELECTED:</span>
                        <span className="text-[13px] font-bold text-slate-900 tracking-tight">
                            {tempRange.startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            {tempRange.endDate && tempRange.endDate.getTime() !== tempRange.startDate.getTime() && (
                                ` - ${tempRange.endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
                            )}
                        </span>
                    </div>
                    <div className="flex items-center gap-6">
                        <button onClick={onClose} className="text-[11px] font-bold text-slate-600 hover:text-slate-900 transition-colors">Cancel</button>
                        <button
                            onClick={() => {
                                onApply(tempRange);
                                onClose();
                            }}
                            className="bg-[#0be27d] text-white px-8 py-3 rounded-lg text-[11px] font-bold hover:bg-[#09c46d] transition-all shadow-xl shadow-emerald-100/50"
                        >
                            Apply Range
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
