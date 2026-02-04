"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, Shield, Leaf, TrendingUp, Star } from "lucide-react";

const activities = [
    { name: "Tunde", action: "sold 10kg of PET", location: "Lagos" },
    { name: "Blessing", action: "earned ₦3,500 from cartons", location: "Abuja" },
    { name: "Emeka", action: "joined as a Pickup Agent", location: "Port Harcourt" },
    { name: "Amina", action: "sold 25kg of scrap metal", location: "Kano" },
    { name: "Grace", action: "earned ₦8,000 this week", location: "Ibadan" },
    { name: "Yusuf", action: "pooled waste with neighbors", location: "Lagos" },
];

const reviews = [
    {
        name: "Tunde Adeyemi",
        location: "Lagos",
        rating: 5,
        text: "Amazing platform! I've made over ₦50,000 from waste I used to throw away. The pickup service is very reliable.",
        avatar: "TA",
    },
    {
        name: "Blessing Okonkwo",
        location: "Abuja",
        rating: 5,
        text: "Finally, a marketplace that values what we consider trash. The WhatsApp support is excellent!",
        avatar: "BO",
    },
    {
        name: "Emeka Chukwu",
        location: "Port Harcourt",
        rating: 4,
        text: "Great initiative for the environment. I'm now a pickup agent and earning extra income daily.",
        avatar: "EC",
    },
];

const badges = [
    {
        icon: BadgeCheck,
        title: "Verified Recyclers",
        description: "All buyers are verified and trusted",
    },
    {
        icon: Shield,
        title: "Secure Wallet",
        description: "Your earnings are safe with us",
    },
    {
        icon: Leaf,
        title: "Eco-Friendly",
        description: "Help save the environment",
    },
];

export function SocialProof() {
    const [currentActivity, setCurrentActivity] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentActivity((prev) => (prev + 1) % activities.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section id="impact" className="py-20 bg-[#F5F5F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Live Activity */}
                <div className="mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="w-2.5 h-2.5 bg-secondary rounded-full animate-pulse" />
                        <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                            Live Activity
                        </span>
                    </div>

                    <div className="relative h-14 overflow-hidden">
                        {activities.map((activity, index) => (
                            <div
                                key={index}
                                className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${index === currentActivity
                                        ? "opacity-100 translate-y-0"
                                        : "opacity-0 translate-y-8"
                                    }`}
                            >
                                <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-sm border border-border">
                                    <TrendingUp className="w-4 h-4 text-secondary" />
                                    <span className="text-sm text-foreground">
                                        <strong className="text-primary">{activity.name}</strong> just{" "}
                                        {activity.action} in{" "}
                                        <span className="text-muted-foreground">{activity.location}</span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Customer Reviews - Scrapshala style */}
                <div className="mb-16">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center mb-3">
                        Customer Review
                    </h2>
                    <p className="text-2xl sm:text-3xl font-light text-foreground text-center mb-10">
                        What our <span className="font-semibold text-primary">sellers</span> say
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {reviews.map((review) => (
                            <div
                                key={review.name}
                                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
                            >
                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${i < review.rating ? "fill-[#FFB800] text-[#FFB800]" : "text-muted"
                                                }`}
                                        />
                                    ))}
                                </div>

                                {/* Review Text */}
                                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                                    &ldquo;{review.text}&rdquo;
                                </p>

                                {/* Reviewer */}
                                <div className="flex items-center gap-3 pt-4 border-t border-border">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-sm font-bold text-primary">
                                        {review.avatar}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-foreground text-sm">{review.name}</div>
                                        <div className="text-xs text-muted-foreground">{review.location}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Why Choose Us - Scrapshala style */}
                <div>
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center mb-10">
                        Why Choose Us
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {badges.map((badge) => (
                            <div
                                key={badge.title}
                                className="flex items-center gap-4 p-6 bg-white rounded-xl shadow-sm"
                            >
                                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                                    <badge.icon className="w-7 h-7 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-foreground">{badge.title}</h4>
                                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
