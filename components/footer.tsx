import { Recycle, MessageCircle, Instagram, Facebook, Twitter, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground">
            {/* Newsletter Section */}
            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Stay Updated</h3>
                            <p className="text-white/70">Get the latest updates on waste recycling and earn opportunities.</p>
                        </div>
                        <div className="flex gap-3">
                            <Input
                                type="email"
                                placeholder="Enter your email"
                                className="bg-white/10 border-white/20 text-white placeholder:text-white/50 flex-1"
                            />
                            <Button className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-6">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                                <Recycle className="w-6 h-6 text-white" />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-lg font-bold text-white">
                                    ECO<span className="text-secondary">SHOP</span>
                                </span>
                                <span className="text-[10px] text-white/50 uppercase tracking-widest">
                                    by Ecolinkup
                                </span>
                            </div>
                        </Link>
                        <p className="text-white/70 text-sm mb-4 max-w-xs">
                            Nigeria&apos;s first verified marketplace for recyclables.
                            Turn your waste into cash and help save the environment.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="https://wa.me/2348012345678" className="w-9 h-9 bg-[#25D366] rounded-full flex items-center justify-center hover:bg-[#20BD5A] transition-colors">
                                <MessageCircle className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
                        <ul className="space-y-3">
                            {["Browse Listings", "Join Waitlist", "Become an Agent", "How It Works", "About Ecolinkup"].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm text-white/70 hover:text-secondary transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">Categories</h4>
                        <ul className="space-y-3">
                            {["PET Bottles", "Cartons & Paper", "Electronics", "Scrap Metal", "Nylon & Plastics"].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-sm text-white/70 hover:text-secondary transition-colors">
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-white mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-white/70">
                                <Mail className="w-4 h-4" />
                                hello@ecolinkup.com
                            </li>
                            <li className="flex items-center gap-2 text-sm text-white/70">
                                <MessageCircle className="w-4 h-4" />
                                +234 801 234 5678
                            </li>
                        </ul>

                        <div className="mt-6">
                            <Button
                                className="bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold w-full"
                                asChild
                            >
                                <a href="https://wa.me/2348012345678">
                                    <MessageCircle className="w-4 h-4 mr-2" />
                                    Chat with us
                                </a>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-white/50">
                            © 2026 Ecoshop by Ecolinkup. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <Link href="#" className="text-sm text-white/50 hover:text-secondary transition-colors">
                                Privacy Policy
                            </Link>
                            <Link href="#" className="text-sm text-white/50 hover:text-secondary transition-colors">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
