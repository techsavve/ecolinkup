import { EducationCards } from "@/components/educate/education-cards";
import { FaqAccordion } from "@/components/educate/faq-accordion";
import { Leaf, Recycle, Globe, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Learn About Recycling | Ecoshop by Ecolinkup",
    description: "Discover why recycling matters and how you can make a difference. Guides, tutorials, and impact statistics.",
};

const impactStats = [
    {
        icon: Recycle,
        value: "10,000+",
        label: "kg Waste Recycled",
        color: "bg-emerald-100 text-emerald-600",
    },
    {
        icon: Leaf,
        value: "5,000",
        label: "Trees Saved",
        color: "bg-green-100 text-green-600",
    },
    {
        icon: Globe,
        value: "8.5 Tons",
        label: "CO2 Prevented",
        color: "bg-blue-100 text-blue-600",
    },
    {
        icon: TrendingUp,
        value: "₦2M+",
        label: "Paid to Sellers",
        color: "bg-amber-100 text-amber-600",
    },
];

export default function EducatePage() {
    return (
        <main className="min-h-screen bg-[#F5F5F0]">
            {/* Hero Banner */}
            <section className="bg-primary py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4">
                        Why <span className="font-semibold">Recycling</span> Matters
                    </h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Learn how your everyday waste can become a source of income
                        while saving the planet for future generations.
                    </p>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="bg-white py-12 border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center mb-8">
                        Our Impact So Far
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {impactStats.map((stat) => (
                            <div key={stat.label} className="text-center p-6 bg-muted/30 rounded-xl">
                                <div className={`w-14 h-14 ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                                    <stat.icon className="w-7 h-7" />
                                </div>
                                <div className="text-3xl font-bold text-primary mb-1">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Educational Content */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                            Learn & Grow
                        </h2>
                        <p className="text-3xl font-light text-foreground">
                            Become a <span className="font-semibold text-primary">recycling pro</span>
                        </p>
                    </div>

                    <EducationCards />
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-10">
                        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                            Frequently Asked Questions
                        </h2>
                        <p className="text-3xl font-light text-foreground">
                            Got <span className="font-semibold text-primary">questions?</span>
                        </p>
                    </div>

                    <FaqAccordion />

                    <div className="mt-10 text-center">
                        <p className="text-muted-foreground mb-4">
                            Still have questions? We&apos;re here to help.
                        </p>
                        <Button asChild className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold">
                            <Link href="https://wa.me/2348012345678">
                                Chat with Us on WhatsApp
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-primary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-2xl sm:text-3xl font-light text-white mb-4">
                        Ready to start <span className="font-semibold">earning</span> from your waste?
                    </h2>
                    <p className="text-white/80 mb-8 max-w-lg mx-auto">
                        Join thousands of Nigerians already turning trash into cash.
                        It&apos;s free to start!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                            <Link href="/pickup">
                                Schedule Pickup
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 font-semibold">
                            <Link href="/shop">
                                Browse Recyclables
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </main>
    );
}
