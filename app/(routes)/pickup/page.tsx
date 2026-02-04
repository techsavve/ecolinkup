import { PickupForm } from "@/components/pickup/pickup-form";
import { Truck, Shield, Wallet, Clock } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Schedule Pickup | Ecoshop by Ecolinkup",
    description: "Book a free waste pickup from your home or office. Our verified agents collect recyclables from across Nigeria.",
};

const benefits = [
    {
        icon: Truck,
        title: "Free Pickup",
        description: "No collection fees for 5kg+",
    },
    {
        icon: Clock,
        title: "Same Day Available",
        description: "Book before 10am for same-day",
    },
    {
        icon: Shield,
        title: "Verified Agents",
        description: "Background-checked collectors",
    },
    {
        icon: Wallet,
        title: "Instant Payment",
        description: "Get paid on collection",
    },
];

export default function PickupPage() {
    return (
        <main className="min-h-screen bg-[#F5F5F0]">
            {/* Hero Banner */}
            <section className="bg-primary py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4">
                        Schedule a <span className="font-semibold">Pickup</span>
                    </h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        We&apos;ll come to you! Book a free pickup and turn your waste into cash
                        without leaving your home.
                    </p>
                </div>
            </section>

            {/* Benefits Bar */}
            <section className="bg-white border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {benefits.map((benefit) => (
                            <div key={benefit.title} className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <benefit.icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-foreground">{benefit.title}</h4>
                                    <p className="text-xs text-muted-foreground">{benefit.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Booking Form Section */}
            <section className="py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-[#F5F5F0] rounded-2xl p-6 sm:p-10">
                        <div className="text-center mb-8">
                            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                                Book Your Pickup
                            </h2>
                            <p className="text-2xl font-light text-foreground">
                                Fill in the details <span className="font-semibold text-primary">below</span>
                            </p>
                        </div>

                        <PickupForm />
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground text-center mb-10">
                        How Pickup Works
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { num: "01", title: "Book Online", desc: "Fill the form above or chat on WhatsApp" },
                            { num: "02", title: "Get Confirmed", desc: "Our agent contacts you to confirm" },
                            { num: "03", title: "We Collect", desc: "Sort your waste, we pick it up" },
                            { num: "04", title: "Get Paid", desc: "Instant payment to your wallet" },
                        ].map((step) => (
                            <div key={step.num} className="text-center">
                                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold">
                                    {step.num}
                                </div>
                                <h4 className="font-semibold text-foreground mb-2">{step.title}</h4>
                                <p className="text-sm text-muted-foreground">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
