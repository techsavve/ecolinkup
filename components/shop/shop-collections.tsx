"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

const collections = [
    {
        id: "pet-bottles",
        title: "PET Bottles Collection",
        subtitle: "Clean plastic bottles ready for recycling",
        image: "🍶",
        productCount: 45,
        href: "/shop/pet-bottles",
        bgColor: "bg-emerald-50",
    },
    {
        id: "cartons",
        title: "Cartons & Paper",
        subtitle: "Cardboard boxes, office papers & packaging",
        image: "📦",
        productCount: 38,
        href: "/shop/cartons",
        bgColor: "bg-amber-50",
    },
    {
        id: "electronics",
        title: "E-Waste Collection",
        subtitle: "Old phones, laptops & electronic devices",
        image: "📱",
        productCount: 22,
        href: "/shop/electronics",
        bgColor: "bg-blue-50",
    },
    {
        id: "metal",
        title: "Scrap Metal",
        subtitle: "Aluminum, copper, iron & steel scraps",
        image: "🔩",
        productCount: 31,
        href: "/shop/metal",
        bgColor: "bg-slate-100",
    },
    {
        id: "nylon",
        title: "Nylon & Plastics",
        subtitle: "Pure water sachets, bags & plastic films",
        image: "🛍️",
        productCount: 56,
        href: "/shop/nylon",
        bgColor: "bg-purple-50",
    },
    {
        id: "glass",
        title: "Glass Collection",
        subtitle: "Bottles, jars & broken glass items",
        image: "🫙",
        productCount: 18,
        href: "/shop/glass",
        bgColor: "bg-teal-50",
    },
];

interface CollectionCardProps {
    title: string;
    subtitle: string;
    image: string;
    productCount: number;
    href: string;
    bgColor: string;
}

function CollectionCard({ title, subtitle, image, productCount, href, bgColor }: CollectionCardProps) {
    return (
        <Link href={href} className="group block">
            <div className={`relative overflow-hidden rounded-lg ${bgColor} aspect-[4/3] transition-all duration-300 group-hover:shadow-lg`}>
                {/* Emoji Placeholder as background */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-8xl opacity-30 group-hover:scale-110 transition-transform duration-300">
                        {image}
                    </span>
                </div>

                {/* Product count badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 rounded-full text-xs font-medium text-foreground shadow-sm">
                    {productCount} items
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-black/40 to-transparent">
                    <h3 className="text-lg font-semibold text-white mb-1 uppercase tracking-wide">
                        {title}
                    </h3>
                    <p className="text-sm text-white/80 mb-2 line-clamp-1">
                        {subtitle}
                    </p>
                    <div className="flex items-center gap-1 text-secondary font-semibold text-sm group-hover:gap-2 transition-all">
                        <span>Shop Collection</span>
                        <ArrowRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </Link>
    );
}

export function ShopCollections() {
    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                        Browse by Category
                    </h1>
                    <p className="text-3xl sm:text-4xl font-light text-foreground">
                        Our <span className="font-semibold text-primary">Collections</span>
                    </p>
                </div>

                {/* Collection Grid - Scrapshala 3-column style */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {collections.map((collection) => (
                        <CollectionCard
                            key={collection.id}
                            title={collection.title}
                            subtitle={collection.subtitle}
                            image={collection.image}
                            productCount={collection.productCount}
                            href={collection.href}
                            bgColor={collection.bgColor}
                        />
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-12 text-center">
                    <p className="text-muted-foreground mb-4">
                        Can&apos;t find what you&apos;re looking for?
                    </p>
                    <Link
                        href="#waitlist"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors"
                    >
                        Sell Your Waste
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
