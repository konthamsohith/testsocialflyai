'use client';

import DashboardLayout from '../../components/layout/DashboardLayout';
import { useState } from 'react';
import Image from 'next/image';

// Mock Data for Feed
const feedItems = [
    {
        id: 1,
        platform: 'tiktok',
        author: {
            name: 'growth_hacker',
            handle: '@growth_hacker',
            avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop', // Team working
        tags: ['TIKTOK', 'VIRAL'],
        title: '5 AI Tools that will save you 20+ hours a week in 2024',
        description: 'A breakdown of the newest productivity tools that are actually worth your time...',
        stats: {
            likes: '42.5k',
            comments: '812',
            shares: '12k'
        }
    },
    {
        id: 2,
        platform: 'instagram',
        author: {
            name: 'data_viz_master',
            handle: '@data_viz_master',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', // Analytics graph
        tags: ['INSTAGRAM'],
        title: 'Why your marketing dashboard is lying to you',
        description: 'The vanity metrics you should stop tracking and what matters instead for ROI.',
        stats: {
            likes: '12.1k',
            comments: '45',
            shares: '850'
        }
    },
    {
        id: 3,
        platform: 'twitter',
        author: {
            name: 'startup_logic',
            handle: '@startup_logic',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&h=600&fit=crop', // Woman laptop
        tags: ['X / TWITTER', 'THREAD'],
        title: 'How we scaled to $10k MRR in 3 months with 0 ads',
        description: 'A thread on organic growth strategies and building a community from scratch.',
        stats: {
            likes: '8,402',
            comments: '1,210',
            shares: '2.4k'
        }
    }
];

export default function InspirationPage() {
    const [activeTab, setActiveTab] = useState('Preferences');

    return (
        <DashboardLayout title="Inspiration">
            <div className="flex flex-col min-h-screen bg-slate-50">

                {/* Top Sub-Navigation */}
                <div className="sticky top-16 z-10 bg-white px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-8">
                        {['Preferences', 'Competitors', 'Hashtags'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`flex items-center gap-2 text-sm font-bold transition-colors ${activeTab === tab
                                    ? 'text-[#0be27d]'
                                    : 'text-slate-400 hover:text-slate-600'
                                    }`}
                            >
                                {tab === 'Preferences' && (
                                    <Image
                                        src="/assets/insipiration-icons/preferences.svg"
                                        alt="tune"
                                        width={18}
                                        height={18}
                                        className={activeTab === tab ? '[filter:brightness(0)_invert(52%)_sepia(90%)_saturate(1352%)_hue-rotate(114deg)_brightness(101%)_contrast(101%)]' : 'opacity-70 grayscale'}
                                    />
                                )}
                                {tab === 'Competitors' && (
                                    <Image
                                        src="/assets/insipiration-icons/competitors.svg"
                                        alt="people"
                                        width={18}
                                        height={18}
                                        className={activeTab === tab ? '[filter:brightness(0)_invert(52%)_sepia(90%)_saturate(1352%)_hue-rotate(114deg)_brightness(101%)_contrast(101%)]' : 'opacity-70 grayscale'}
                                    />
                                )}
                                {tab === 'Hashtags' && (
                                    <Image
                                        src="/assets/insipiration-icons/hashtags.svg"
                                        alt="Hashtags"
                                        width={18}
                                        height={18}
                                        className={activeTab === tab ? '[filter:brightness(0)_invert(52%)_sepia(90%)_saturate(1352%)_hue-rotate(114deg)_brightness(101%)_contrast(101%)]' : 'opacity-70 grayscale'}
                                    />
                                )}
                                {tab}
                            </button>
                        ))}
                    </div>

                    <button className="flex items-center gap-2 px-4 py-2 bg-[#0be27d] hover:bg-[#09c46d] text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-emerald-200">
                        <Image
                            src="/assets/insipiration-icons/bookmark.svg"
                            alt="bookmark"
                            width={18}
                            height={18}
                            className="brightness-0 invert"
                        />
                        Save Idea
                    </button>
                </div>

                <div className="flex-1 w-full flex items-start">

                    {/* LEFT SIDEBAR - FILTERS */}
                    <div className="w-72 flex-shrink-0">
                        <div className="bg-white p-6 space-y-8">
                            {/* Content Tone */}
                            <section>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Content Tone</h3>
                                <div className="relative">
                                    <select className="w-full appearance-none bg-slate-100 border-none rounded-lg py-2.5 px-4 text-sm font-medium text-slate-700 cursor-pointer hover:bg-slate-200 transition-colors focus:ring-2 focus:ring-[#0be27d]/20 outline-none">
                                        <option>Corporate & Professional</option>
                                        <option>Casual & Friendly</option>
                                        <option>Humorous & Witty</option>
                                    </select>
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <Image
                                            src="/assets/inappicons/dropdown.svg"
                                            alt="more"
                                            width={18}
                                            height={18}
                                            className="opacity-40"
                                        />
                                    </div>
                                </div>
                                <p className="mt-2 text-[10px] text-slate-400">This affects the AI-generated remix style.</p>
                            </section>

                            {/* Focus Topics */}
                            <section>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Focus Topics</h3>
                                <div className="flex flex-wrap gap-2">
                                    {['AI Technology', 'SaaS Growth', 'Productivity', 'Marketing Tips', 'Remote Work'].map((topic) => (
                                        <span key={topic} className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-colors ${topic === 'AI Technology' || topic === 'Productivity'
                                            ? 'bg-emerald-50 text-[#0be27d]'
                                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                            }`}>
                                            {topic}
                                        </span>
                                    ))}
                                    <button className="px-3 py-1.5 rounded-full border border-dashed border-slate-300 text-slate-400 text-xs font-bold hover:border-[#0be27d] hover:text-[#0be27d] transition-colors flex items-center gap-1 group/add">
                                        + Add Topic
                                    </button>
                                </div>
                            </section>

                            {/* Visual Themes */}
                            <section>
                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Visual Themes</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Minimalist - Active State */}
                                    <div className="aspect-square rounded-2xl relative overflow-hidden cursor-pointer border-2 border-[#09c46d] shadow-lg shadow-emerald-100 group">
                                        <Image
                                            src="/assets/insipiration-icons/minimalist.png"
                                            alt="Minimalist"
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                        <span className="absolute bottom-3 left-4 text-[13px] font-black text-white uppercase tracking-wider">Minimalist</span>
                                    </div>

                                    {/* Cyberpunk */}
                                    <div className="aspect-square rounded-2xl relative overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#09c46d] transition-all group">
                                        <Image
                                            src="/assets/insipiration-icons/cyberpunk.png"
                                            alt="Cyberpunk"
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                        <span className="absolute bottom-3 left-4 text-[13px] font-black text-white uppercase tracking-wider">Cyberpunk</span>
                                    </div>

                                    {/* Vibrant */}
                                    <div className="aspect-square rounded-2xl relative overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#09c46d] transition-all group">
                                        <Image
                                            src="/assets/insipiration-icons/vibrant.png"
                                            alt="Vibrant"
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                        <span className="absolute bottom-3 left-4 text-[13px] font-black text-white uppercase tracking-wider">Vibrant</span>
                                    </div>

                                    {/* Gradients */}
                                    <div className="aspect-square rounded-2xl relative overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#09c46d] transition-all group">
                                        <Image
                                            src="/assets/insipiration-icons/gradient.png"
                                            alt="Gradients"
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                        <span className="absolute bottom-3 left-4 text-[13px] font-black text-white uppercase tracking-wider">Gradients</span>
                                    </div>
                                </div>
                            </section>

                            <button className="w-full px-6 py-3 bg-black text-white text-sm font-bold rounded-xl hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 mt-4">
                                <Image
                                    src="/assets/insipiration-icons/reload.svg"
                                    alt="refresh"
                                    width={20}
                                    height={20}
                                    className="brightness-0 invert animate-spin-slow"
                                />
                                Update Feed
                            </button>
                        </div>
                    </div>

                    {/* MAIN CONTENT */}
                    <div className="flex-1 space-y-8 p-8">

                        {/* Header & Tabs */}
                        <div className="flex items-end justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900">Daily Inspiration</h1>
                                <p className="text-sm text-slate-500 mt-1">Trending content tailored to your brand preferences</p>
                            </div>

                            <div className="flex bg-slate-100 p-1 rounded-lg">
                                {['Trending', 'Newest', 'Most Shared'].map((filter, idx) => (
                                    <button
                                        key={filter}
                                        className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${idx === 0
                                            ? 'bg-white text-slate-900 shadow-sm'
                                            : 'text-slate-500 hover:text-slate-700'
                                            }`}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Feed Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                            {feedItems.map((item) => (
                                <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group">

                                    {/* Image Container */}
                                    <div className="aspect-[4/3] rounded-xl overflow-hidden relative bg-slate-100 mb-4">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />

                                        {/* Tags */}
                                        <div className="absolute top-3 left-3 flex gap-2">
                                            {item.tags.map(tag => (
                                                <span key={tag} className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide
                                                    ${tag === 'TIKTOK' ? 'bg-black text-white' : ''}
                                                    ${tag === 'INSTAGRAM' ? 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white' : ''}
                                                    ${tag.includes('TWITTER') ? 'bg-slate-900 text-white' : ''}
                                                    ${tag === 'VIRAL' ? 'bg-[#0be27d] text-white' : ''}
                                                    ${tag === 'THREAD' ? 'bg-blue-500 text-white' : ''}
                                                `}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Content Info */}
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-2">
                                            <img src={item.author.avatar} alt={item.author.name} className="w-6 h-6 rounded-full object-cover" />
                                            <span className="text-xs font-bold text-slate-600">{item.author.handle}</span>
                                        </div>

                                        <div>
                                            <h3 className="font-bold text-slate-900 leading-tight mb-1 line-clamp-2">{item.title}</h3>
                                            <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                                        </div>

                                        {/* Stats */}
                                        <div className="flex items-center gap-4 py-2 border-t border-b border-slate-50">
                                            <div className="flex items-center gap-1.5 text-slate-400">
                                                <Image
                                                    src="/assets/insipiration-icons/gray_likes.svg"
                                                    alt="likes"
                                                    width={14}
                                                    height={14}
                                                    className="opacity-40"
                                                />
                                                <span className="text-xs font-bold text-slate-600">{item.stats.likes}</span>
                                            </div>
                                            {item.stats.comments && (
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    <Image
                                                        src="/assets/insipiration-icons/gray_comments.svg"
                                                        alt="comments"
                                                        width={14}
                                                        height={14}
                                                        className="opacity-40"
                                                    />
                                                    <span className="text-xs font-bold text-slate-600">{item.stats.comments}</span>
                                                </div>
                                            )}
                                            {item.stats.shares && (
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    <Image
                                                        src="/assets/insipiration-icons/gray_share.svg"
                                                        alt="shares"
                                                        width={14}
                                                        height={14}
                                                        className="opacity-40"
                                                    />
                                                    <span className="text-xs font-bold text-slate-600">{item.stats.shares}</span>
                                                </div>
                                            )}
                                            {item.tags.includes('TWITTER') && (
                                                <div className="flex items-center gap-1.5 text-slate-400">
                                                    <span className="material-icons text-sm">repeat</span>
                                                    <span className="text-xs font-bold text-slate-600">1,210</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="grid grid-cols-3 gap-2">
                                            <button className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-black text-xs font-bold">
                                                <Image
                                                    src="/assets/insipiration-icons/remix.svg"
                                                    alt="remix"
                                                    width={14}
                                                    height={14}
                                                    className="brightness-0"
                                                />
                                                Remix
                                            </button>
                                            <button className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-black text-xs font-bold">
                                                <Image
                                                    src="/assets/insipiration-icons/gen.svg"
                                                    alt="gen"
                                                    width={14}
                                                    height={14}
                                                    className="brightness-0"
                                                />
                                                Gen
                                            </button>
                                            <button className="flex items-center justify-center gap-1.5 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors text-black text-xs font-bold">
                                                <Image
                                                    src="/assets/insipiration-icons/plan.svg"
                                                    alt="plan"
                                                    width={14}
                                                    height={14}
                                                    className="brightness-0"
                                                />
                                                Plan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination / Load More */}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}