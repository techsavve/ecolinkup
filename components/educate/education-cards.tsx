"use client";

import Link from "next/link";
import { ArrowRight, Play, Clock, Eye } from "lucide-react";

const articles = [
    {
        id: 1,
        title: "How to Properly Sort Your Household Waste",
        excerpt: "Learn the basics of waste segregation to maximize your earnings and help the environment.",
        category: "Beginner's Guide",
        readTime: "5 min read",
        views: "2.3k",
        image: "🗑️",
    },
    {
        id: 2,
        title: "The Journey of a PET Bottle: From Trash to Treasure",
        excerpt: "Discover how your plastic bottles are transformed into new products through recycling.",
        category: "Behind the Scenes",
        readTime: "8 min read",
        views: "1.8k",
        image: "🍶",
    },
    {
        id: 3,
        title: "Pool Pickup: How to Organize Your Community",
        excerpt: "Tips for coordinating with neighbors to maximize earnings through bulk collections.",
        category: "Pro Tips",
        readTime: "6 min read",
        views: "980",
        image: "🤝",
    },
    {
        id: 4,
        title: "E-Waste: The Hidden Gold in Your Old Devices",
        excerpt: "Why your old phones and laptops are more valuable than you think.",
        category: "Special Materials",
        readTime: "7 min read",
        views: "3.1k",
        image: "📱",
    },
];

const videos = [
    {
        id: 1,
        title: "Getting Started with Ecoshop",
        duration: "3:45",
        thumbnail: "🎬",
    },
    {
        id: 2,
        title: "Sorting Waste Like a Pro",
        duration: "5:20",
        thumbnail: "📚",
    },
    {
        id: 3,
        title: "Meet Our Top Sellers",
        duration: "4:15",
        thumbnail: "🏆",
    },
];

export function EducationCards() {
    return (
        <div className="space-y-16">
            {/* Articles Section */}
            <section>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        Articles & Guides
                    </h2>
                    <Link href="#" className="text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                        View All
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {articles.map((article) => (
                        <Link key={article.id} href="#" className="group">
                            <div className="bg-white rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all">
                                {/* Thumbnail */}
                                <div className="bg-muted h-40 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform">
                                    {article.image}
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                                        <span className="px-2 py-1 bg-primary/10 text-primary rounded font-medium">
                                            {article.category}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {article.readTime}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Eye className="w-3 h-3" />
                                            {article.views}
                                        </span>
                                    </div>
                                    <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                                        {article.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                        {article.excerpt}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Videos Section */}
            <section>
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                        Video Tutorials
                    </h2>
                    <Link href="#" className="text-primary font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                        View All
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {videos.map((video) => (
                        <button key={video.id} className="group text-left">
                            <div className="relative bg-muted rounded-xl aspect-video flex items-center justify-center text-5xl mb-3 overflow-hidden">
                                {video.thumbnail}
                                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
                                        <Play className="w-6 h-6 text-primary ml-1" />
                                    </div>
                                </div>
                                <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                                    {video.duration}
                                </span>
                            </div>
                            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                {video.title}
                            </h3>
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}
