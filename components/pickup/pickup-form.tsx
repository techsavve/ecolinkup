"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Truck,
    Users,
    Building2,
    MapPin,
    Calendar,
    Clock,
    MessageCircle,
    ArrowRight,
    Loader2,
    CheckCircle2,
    Package
} from "lucide-react";

const serviceTypes = [
    {
        id: "individual",
        icon: Package,
        title: "Individual Pickup",
        description: "Perfect for home sellers with small quantities",
        minWeight: "5kg minimum",
        price: "Free pickup",
    },
    {
        id: "pool",
        icon: Users,
        title: "Pool Pickup",
        description: "Team up with neighbors for bulk collection",
        minWeight: "20kg combined",
        price: "Bonus rewards",
    },
    {
        id: "business",
        icon: Building2,
        title: "Business Pickup",
        description: "Scheduled pickups for offices and businesses",
        minWeight: "50kg+ weekly",
        price: "Priority service",
    },
];

const wasteTypes = [
    { id: "pet", label: "PET Bottles" },
    { id: "cartons", label: "Cartons & Paper" },
    { id: "electronics", label: "Electronics" },
    { id: "metal", label: "Scrap Metal" },
    { id: "nylon", label: "Nylon & Plastics" },
    { id: "glass", label: "Glass" },
    { id: "mixed", label: "Mixed Waste" },
];

export function PickupForm() {
    const [selectedService, setSelectedService] = useState<string>("individual");
    const [selectedWaste, setSelectedWaste] = useState<string[]>([]);
    const [address, setAddress] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const toggleWasteType = (id: string) => {
        setSelectedWaste((prev) =>
            prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="text-center py-12">
                <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                    Pickup Scheduled! 🚛
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                    Our agent will contact you via WhatsApp to confirm pickup details.
                    Make sure your waste is sorted and ready!
                </p>
                <Button className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Chat with Support
                </Button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Service Type Selection */}
            <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    Select Service Type
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {serviceTypes.map((service) => (
                        <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedService(service.id)}
                            className={`relative p-5 rounded-xl text-left transition-all ${selectedService === service.id
                                    ? "bg-primary text-white ring-2 ring-primary"
                                    : "bg-white hover:bg-muted/50 border border-border"
                                }`}
                        >
                            <service.icon className={`w-8 h-8 mb-3 ${selectedService === service.id ? "text-white" : "text-primary"
                                }`} />
                            <h4 className="font-semibold mb-1">{service.title}</h4>
                            <p className={`text-sm mb-3 ${selectedService === service.id ? "text-white/80" : "text-muted-foreground"
                                }`}>
                                {service.description}
                            </p>
                            <div className="flex items-center justify-between text-xs">
                                <span>{service.minWeight}</span>
                                <span className="font-semibold">{service.price}</span>
                            </div>
                            {selectedService === service.id && (
                                <div className="absolute top-3 right-3">
                                    <CheckCircle2 className="w-5 h-5 text-white" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Waste Type Selection */}
            <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                    What are you recycling?
                </h3>
                <div className="flex flex-wrap gap-3">
                    {wasteTypes.map((waste) => (
                        <button
                            key={waste.id}
                            type="button"
                            onClick={() => toggleWasteType(waste.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${selectedWaste.includes(waste.id)
                                    ? "bg-primary text-white"
                                    : "bg-white border border-border text-foreground hover:border-primary"
                                }`}
                        >
                            {waste.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Location & Schedule */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                        Pickup Address
                    </label>
                    <div className="relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                        <Input
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Enter your full address"
                            className="pl-12 py-6 bg-white border-2 border-transparent focus:border-primary"
                            required
                        />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                            Preferred Date
                        </label>
                        <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <Input
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                className="pl-12 py-6 bg-white border-2 border-transparent focus:border-primary"
                                required
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                            Time Slot
                        </label>
                        <div className="relative">
                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <select
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white border-2 border-transparent rounded-lg focus:outline-none focus:border-primary"
                                required
                            >
                                <option value="">Select time</option>
                                <option value="morning">Morning (8am - 12pm)</option>
                                <option value="afternoon">Afternoon (12pm - 4pm)</option>
                                <option value="evening">Evening (4pm - 7pm)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-4">
                <Button
                    type="submit"
                    disabled={isSubmitting || selectedWaste.length === 0}
                    className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold py-6 text-lg"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                            Scheduling...
                        </>
                    ) : (
                        <>
                            SCHEDULE PICKUP
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </>
                    )}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    className="border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white font-semibold py-6"
                >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Book via WhatsApp
                </Button>
            </div>
        </form>
    );
}
