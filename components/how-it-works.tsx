"use client";

import { Camera, Truck, Wallet, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
    {
        number: "01",
        icon: Camera,
        title: "Snap & List",
        description: "Take a photo of your waste items and list them in seconds. Just like posting on Jiji!",
    },
    {
        number: "02",
        icon: Truck,
        title: "Pickup or Pool",
        description: "Book a pickup or pool with neighbors for bulk cash. More waste = More earnings!",
    },
    {
        number: "03",
        icon: Wallet,
        title: "Get Paid",
        description: "Receive instant payment into your Ecoshop Wallet. Withdraw anytime to your bank!",
    },
];

export function HowItWorks() {
    return (
        <section id="how-it-works" className="py-20 bg-[#F5F5F0]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header - Scrapshala style */}
                <div className="text-center mb-16">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                        WHY WE STARTED THIS?
                    </h2>
                    <p className="text-3xl sm:text-4xl font-light text-foreground max-w-2xl mx-auto">
                        Turning waste into <span className="font-semibold text-primary">wealth</span> for everyone
                    </p>
                </div>

                {/* Steps Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {steps.map((step, index) => (
                        <div
                            key={step.title}
                            className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow group"
                        >
                            {/* Step Number */}
                            <div className="absolute -top-4 left-8 px-4 py-1 bg-primary text-white text-sm font-bold rounded">
                                {step.number}
                            </div>

                            {/* Icon */}
                            <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                <step.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-semibold text-foreground mb-3">
                                {step.title}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {step.description}
                            </p>

                            {/* Arrow connector */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-6 lg:-right-8 transform -translate-y-1/2">
                                    <ArrowRight className="w-6 h-6 text-primary/30" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Impact Stats - Scrapshala style */}
                <div className="mt-20">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center mb-10">
                        IMPACT CREATED
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { value: "10,000+", label: "kg Waste Recycled" },
                            { value: "500+", label: "Active Sellers" },
                            { value: "₦2M+", label: "Paid to Sellers" },
                            { value: "50+", label: "Pickup Agents" },
                        ].map((stat) => (
                            <div key={stat.label} className="text-center p-6 bg-white rounded-xl shadow-sm">
                                <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="mt-16 text-center">
                    <Button
                        size="lg"
                        className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-8 py-6 rounded-lg shadow-lg"
                    >
                        START SELLING TODAY
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                </div>
            </div>
        </section>
    );
}
