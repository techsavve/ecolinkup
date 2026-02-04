"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    MessageCircle,
    MapPin,
    BadgeCheck,
    Heart,
    ChevronRight,
    Eye
} from "lucide-react";

const listings = [
    {
        id: 1,
        title: "50kg Clean PET Bottles",
        subtitle: "Sorted & Washed | Ready for Pickup",
        category: "pet",
        price: 150,
        unit: "per kg",
        location: "Lagos, Ikeja",
        seller: "Tunde A.",
        verified: true,
        image: "🍶",
        featured: true,
    },
    {
        id: 2,
        title: "Mixed Carton Boxes (100kg)",
        subtitle: "Office Paper & Cardboard | Bulk Deal",
        category: "cartons",
        price: 80,
        unit: "per kg",
        location: "Lagos, Lekki",
        seller: "Blessing O.",
        verified: true,
        image: "📦",
        featured: false,
    },
    {
        id: 3,
        title: "Old Laptop & Phones Bundle",
        subtitle: "Working & Non-working | E-Waste",
        category: "electronics",
        price: 25000,
        unit: "total",
        location: "Abuja, Garki",
        seller: "Emeka C.",
        verified: true,
        image: "📱",
        featured: true,
    },
    {
        id: 4,
        title: "Aluminum Cans (30kg)",
        subtitle: "Crushed & Clean | Premium Quality",
        category: "metal",
        price: 450,
        unit: "per kg",
        location: "Port Harcourt",
        seller: "Grace N.",
        verified: false,
        image: "🥫",
        featured: false,
    },
    {
        id: 5,
        title: "Pure Water Sachet Nylon (200kg)",
        subtitle: "Dried & Sorted | High Volume",
        category: "nylon",
        price: 120,
        unit: "per kg",
        location: "Lagos, Oshodi",
        seller: "Yusuf M.",
        verified: true,
        image: "🛍️",
        featured: true,
    },
    {
        id: 6,
        title: "Copper Wire Scraps (10kg)",
        subtitle: "Stripped Wires | High Value",
        category: "metal",
        price: 2500,
        unit: "per kg",
        location: "Ibadan",
        seller: "Kunle B.",
        verified: true,
        image: "🔩",
        featured: false,
    },
];

export function ProductListings() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    const formatPrice = (price: number, unit: string) => {
        return `₦${price.toLocaleString()}${unit === "per kg" ? "/kg" : ""}`;
    };

    return (
        <section id="listings" className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header - Scrapshala style */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                            Best Seller
                        </h2>
                        <p className="text-2xl sm:text-3xl font-light text-foreground">
                            Featured <span className="font-semibold text-primary">Listings</span>
                        </p>
                    </div>
                    <Button variant="ghost" className="text-primary font-semibold group">
                        ALL COLLECTION
                        <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </div>

                {/* Product Grid - Scrapshala style minimal cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 sm:gap-6">
                    {listings.map((listing) => (
                        <div
                            key={listing.id}
                            className="group cursor-pointer"
                            onMouseEnter={() => setHoveredId(listing.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Image Container */}
                            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden mb-3">
                                {/* Emoji Placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl">
                                    {listing.image}
                                </div>

                                {/* Verified Badge - like Sale badge */}
                                {listing.verified && (
                                    <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 bg-secondary text-white text-[10px] font-bold uppercase rounded">
                                        <BadgeCheck className="w-3 h-3" />
                                        Verified
                                    </div>
                                )}

                                {/* Wishlist Heart */}
                                <button className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition-colors">
                                    <Heart className="w-4 h-4 text-muted-foreground hover:text-red-500" />
                                </button>

                                {/* Quick View on Hover */}
                                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-200 ${hoveredId === listing.id ? "opacity-100" : "opacity-0"
                                    }`}>
                                    <Button size="sm" className="bg-white text-foreground hover:bg-white/90 font-semibold">
                                        <Eye className="w-4 h-4 mr-1" />
                                        Quick View
                                    </Button>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="space-y-1">
                                <h3 className="font-medium text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                                    {listing.title}
                                </h3>
                                <p className="text-xs text-muted-foreground line-clamp-1">
                                    {listing.subtitle}
                                </p>
                                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <MapPin className="w-3 h-3" />
                                    {listing.location}
                                </div>
                                <div className="flex items-center justify-between pt-1">
                                    <span className="font-bold text-primary">
                                        {formatPrice(listing.price, listing.unit)}
                                    </span>
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="h-7 px-2 text-[#25D366] hover:text-[#25D366] hover:bg-[#25D366]/10"
                                    >
                                        <MessageCircle className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* View All Button */}
                <div className="mt-10 text-center">
                    <Button
                        variant="outline"
                        size="lg"
                        className="font-semibold border-2 border-primary text-primary hover:bg-primary hover:text-white px-8"
                    >
                        VIEW ALL LISTINGS
                    </Button>
                </div>
            </div>
        </section>
    );
}
