"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
    {
        question: "What types of waste can I sell on Ecoshop?",
        answer: "You can sell PET bottles, cartons, paper, old electronics, scrap metal (aluminum, copper, iron), nylon, plastics, and glass. All materials must be sorted and reasonably clean.",
    },
    {
        question: "How do I get paid for my recyclables?",
        answer: "Once our pickup agent collects and weighs your materials, payment is instantly credited to your Ecoshop Wallet. You can withdraw to your bank account anytime.",
    },
    {
        question: "Is there a minimum quantity for pickup?",
        answer: "Yes, we require a minimum of 5kg for individual pickups. For pool pickups (with neighbors), the combined minimum is 20kg. Business pickups require 50kg+ weekly.",
    },
    {
        question: "How do I become a Pickup Agent?",
        answer: "Join our waitlist and select 'I want to become a Pickup Agent'. We'll review your application and contact you for onboarding. Agents earn commission on every collection.",
    },
    {
        question: "What areas do you currently serve?",
        answer: "We're currently operating in Lagos, Abuja, Port Harcourt, and Ibadan. Join our waitlist to be notified when we launch in your city.",
    },
    {
        question: "How is the price determined for my waste?",
        answer: "Prices are based on current market rates for each material type. PET bottles currently pay ₦100-150/kg, aluminum ₦400-500/kg, and cartons ₦50-80/kg. Prices update weekly.",
    },
];

export function FaqAccordion() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="space-y-3">
            {faqs.map((faq, index) => (
                <div
                    key={index}
                    className="bg-white rounded-xl overflow-hidden border border-border"
                >
                    <button
                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
                    >
                        <span className="font-semibold text-foreground pr-4">{faq.question}</span>
                        {openIndex === index ? (
                            <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                        )}
                    </button>
                    {openIndex === index && (
                        <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
                            {faq.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
