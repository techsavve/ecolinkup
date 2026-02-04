"use client";

import { MessageCircle, ArrowRight, Leaf, Recycle, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-[#D4E4CC]">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px] lg:min-h-[600px]">
                    {/* Left Content */}
                    <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 lg:py-0 order-2 lg:order-1">
                        <div className="max-w-xl">
                            {/* Badge */}
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 rounded-full mb-6 shadow-sm">
                                <Recycle className="w-4 h-4 text-secondary" />
                                <span className="text-sm font-medium text-foreground">
                                    Nigeria&apos;s First Waste Marketplace
                                </span>
                            </div>

                            {/* Headline - Scrapshala style elegant */}
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-foreground mb-6 leading-tight">
                                Invest in{" "}
                                <span className="font-semibold text-primary">clean,</span>
                                <br />
                                <span className="font-semibold text-primary">sustainable</span>
                                <br />
                                recycling
                            </h1>

                            {/* Subheadline */}
                            <p className="text-lg text-muted-foreground mb-8 max-w-md">
                                Turn your plastic, nylon, and scrap into cash.
                                Join verified sellers earning from waste daily.
                            </p>

                            {/* CTA Buttons - Scrapshala style */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button
                                    size="lg"
                                    className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all group"
                                >
                                    SHOP NOW
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                                <Button
                                    size="lg"
                                    className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all"
                                >
                                    <MessageCircle className="w-5 h-5 mr-2" />
                                    Join via WhatsApp
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Right Image/Visual - Scrapshala style */}
                    <div className="relative order-1 lg:order-2 min-h-[300px] lg:min-h-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center">
                        {/* Decorative Elements */}
                        <div className="absolute inset-0 overflow-hidden">
                            <div className="absolute top-10 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />
                            <div className="absolute bottom-10 left-10 w-40 h-40 bg-primary/20 rounded-full blur-2xl" />
                        </div>

                        {/* Hero Visual */}
                        <div className="relative z-10 text-center px-8">
                            <div className="w-48 h-48 sm:w-64 sm:h-64 mx-auto bg-white/90 rounded-3xl shadow-2xl flex items-center justify-center mb-6 backdrop-blur-sm">
                                <div className="text-center">
                                    <Recycle className="w-20 h-20 sm:w-28 sm:h-28 text-primary mx-auto mb-2" />
                                    <p className="text-sm font-semibold text-primary">Waste to Wealth</p>
                                </div>
                            </div>

                            {/* Floating Stats Cards */}
                            <div className="flex flex-wrap justify-center gap-3">
                                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg">
                                    <Leaf className="w-4 h-4 text-secondary" />
                                    <span className="text-sm font-semibold">10k+ kg Recycled</span>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg">
                                    <Wallet className="w-4 h-4 text-primary" />
                                    <span className="text-sm font-semibold">₦2M+ Paid Out</span>
                                </div>
                            </div>
                        </div>

                        {/* Carousel Dots - Scrapshala style */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                            <div className="w-2.5 h-2.5 bg-primary rounded-full" />
                            <div className="w-2.5 h-2.5 bg-primary/30 rounded-full" />
                            <div className="w-2.5 h-2.5 bg-primary/30 rounded-full" />
                        </div>

                        {/* Navigation Arrows */}
                        <button className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors">
                            <ArrowRight className="w-5 h-5 text-foreground rotate-180" />
                        </button>
                        <button className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors">
                            <ArrowRight className="w-5 h-5 text-foreground" />
                        </button>
                    </div>
                </div>
            </div>

            {/* "Range by Material" Section - Scrapshala style */}
            <div className="bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-foreground mb-8">
                        RANGE BY MATERIAL
                    </h2>

                    <div className="flex justify-center gap-6 sm:gap-12 overflow-x-auto pb-4 scrollbar-hide">
                        {[
                            { name: "PET Bottles", emoji: "🍶" },
                            { name: "Cartons", emoji: "📦" },
                            { name: "Electronics", emoji: "📱" },
                            { name: "Metals", emoji: "🔩" },
                            { name: "Nylon", emoji: "🛍️" },
                            { name: "Glass", emoji: "🫙" },
                        ].map((category) => (
                            <button
                                key={category.name}
                                className="flex flex-col items-center gap-3 group flex-shrink-0"
                            >
                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-muted flex items-center justify-center text-3xl sm:text-4xl group-hover:bg-primary/10 transition-colors shadow-sm">
                                    {category.emoji}
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                    {category.name}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
