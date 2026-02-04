"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
    MessageCircle,
    Mail,
    Phone,
    CheckCircle2,
    ArrowRight,
    Loader2,
    Gift
} from "lucide-react";

const wasteTypes = [
    { value: "pet", label: "PET Bottles" },
    { value: "cartons", label: "Cartons & Paper" },
    { value: "electronics", label: "Old Electronics" },
    { value: "metal", label: "Scrap Metal" },
    { value: "nylon", label: "Nylon & Plastics" },
    { value: "mixed", label: "Mixed Waste" },
];

export function WaitlistForm() {
    const [email, setEmail] = useState("");
    const [whatsapp, setWhatsapp] = useState("");
    const [wasteType, setWasteType] = useState("");
    const [isAgent, setIsAgent] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState<{
        email?: string;
        whatsapp?: string;
        wasteType?: string;
    }>({});

    const formatWhatsapp = (value: string) => {
        const digits = value.replace(/\D/g, "");
        if (digits.startsWith("234")) {
            return "+" + digits;
        } else if (digits.startsWith("0")) {
            return "+234" + digits.slice(1);
        } else if (digits.length > 0) {
            return "+234" + digits;
        }
        return "";
    };

    const validateForm = () => {
        const newErrors: typeof errors = {};
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email";
        }
        if (!whatsapp) {
            newErrors.whatsapp = "WhatsApp number is required";
        } else if (whatsapp.length < 13) {
            newErrors.whatsapp = "Please enter a valid Nigerian number";
        }
        if (!wasteType) {
            newErrors.wasteType = "Please select what you're selling";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    const handleWhatsappChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const formatted = formatWhatsapp(e.target.value);
        setWhatsapp(formatted);
    };

    if (isSubmitted) {
        return (
            <section id="waitlist" className="py-20 bg-white">
                <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="bg-[#F5F5F0] rounded-2xl p-10">
                        <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-semibold text-foreground mb-4">
                            You&apos;re on the list! 🎉
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            We&apos;ll reach out via WhatsApp when Ecoshop launches in your area.
                        </p>
                        <Button className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8">
                            <MessageCircle className="w-5 h-5 mr-2" />
                            Join Our WhatsApp Community
                        </Button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="waitlist" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Content */}
                    <div>
                        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                            JOIN THE MOVEMENT
                        </h2>
                        <p className="text-3xl sm:text-4xl font-light text-foreground mb-6">
                            Be the first to <span className="font-semibold text-primary">earn</span> from your waste
                        </p>
                        <p className="text-lg text-muted-foreground mb-8">
                            Early members get priority access and exclusive launch benefits.
                        </p>

                        <div className="space-y-4">
                            {[
                                { title: "Priority Access", desc: "First to sell when we launch in your area" },
                                { title: "₦500 Welcome Bonus", desc: "Credited to your wallet on first sale" },
                                { title: "3 Free Pickups", desc: "We'll collect your waste at no extra cost" },
                            ].map((benefit) => (
                                <div key={benefit.title} className="flex items-start gap-3">
                                    <div className="w-6 h-6 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Gift className="w-3.5 h-3.5 text-secondary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-foreground">{benefit.title}</h4>
                                        <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Form */}
                    <div className="bg-[#F5F5F0] rounded-2xl p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <Input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        className={`pl-12 py-6 bg-white border-2 ${errors.email ? "border-destructive" : "border-transparent"} focus:border-primary`}
                                    />
                                </div>
                                {errors.email && (
                                    <p className="text-sm text-destructive mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* WhatsApp */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    WhatsApp Number
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <Input
                                        type="tel"
                                        value={whatsapp}
                                        onChange={handleWhatsappChange}
                                        placeholder="+234 801 234 5678"
                                        className={`pl-12 py-6 bg-white border-2 ${errors.whatsapp ? "border-destructive" : "border-transparent"} focus:border-primary`}
                                    />
                                </div>
                                {errors.whatsapp && (
                                    <p className="text-sm text-destructive mt-1">{errors.whatsapp}</p>
                                )}
                            </div>

                            {/* Waste Type */}
                            <div>
                                <label className="block text-sm font-medium text-foreground mb-2">
                                    What are you selling?
                                </label>
                                <select
                                    value={wasteType}
                                    onChange={(e) => setWasteType(e.target.value)}
                                    className={`w-full px-4 py-4 bg-white border-2 rounded-lg text-foreground focus:outline-none focus:border-primary ${errors.wasteType ? "border-destructive" : "border-transparent"
                                        }`}
                                >
                                    <option value="">Select waste type</option>
                                    {wasteTypes.map((type) => (
                                        <option key={type.value} value={type.value}>
                                            {type.label}
                                        </option>
                                    ))}
                                </select>
                                {errors.wasteType && (
                                    <p className="text-sm text-destructive mt-1">{errors.wasteType}</p>
                                )}
                            </div>

                            {/* Pickup Agent Checkbox */}
                            <div className="flex items-start gap-3 p-4 bg-white rounded-xl">
                                <Checkbox
                                    id="agent"
                                    checked={isAgent}
                                    onCheckedChange={(checked) => setIsAgent(checked as boolean)}
                                    className="mt-0.5"
                                />
                                <label htmlFor="agent" className="text-sm cursor-pointer">
                                    <span className="font-medium text-foreground">
                                        I want to become a Pickup Agent
                                    </span>
                                    <p className="text-muted-foreground mt-1">
                                        Earn extra by collecting waste from sellers in your area
                                    </p>
                                </label>
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-6 text-lg"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Joining...
                                    </>
                                ) : (
                                    <>
                                        JOIN WAITLIST
                                        <ArrowRight className="w-5 h-5 ml-2" />
                                    </>
                                )}
                            </Button>

                            {/* WhatsApp Alternative */}
                            <div className="relative flex items-center justify-center">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-border" />
                                </div>
                                <span className="relative bg-[#F5F5F0] px-4 text-sm text-muted-foreground">or</span>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                className="w-full border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white font-semibold py-6"
                            >
                                <MessageCircle className="w-5 h-5 mr-2" />
                                Join via WhatsApp
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
