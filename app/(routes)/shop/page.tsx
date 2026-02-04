import { ShopCollections } from "@/components/shop/shop-collections";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Shop Recyclables | Ecoshop by Ecolinkup",
    description: "Browse and buy verified recyclables from sellers across Nigeria. PET bottles, cartons, electronics, scrap metal and more.",
};

export default function ShopPage() {
    return (
        <main className="min-h-screen bg-[#F5F5F0]">
            {/* Hero Banner */}
            <section className="bg-primary py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light text-white mb-4">
                        Browse <span className="font-semibold">Recyclables</span>
                    </h1>
                    <p className="text-lg text-white/80 max-w-2xl mx-auto">
                        Discover verified waste materials from sellers across Nigeria.
                        Buy in bulk and contribute to a cleaner environment.
                    </p>
                </div>
            </section>

            {/* Collections */}
            <ShopCollections />
        </main>
    );
}
