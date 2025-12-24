import React from 'react';
import { Header, Footer } from './Layout';
import { RevealOnScroll, SmartSubmitButton } from './UI';

export const DonationPage: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle donation logic here
        alert("Thank you for your generous donation!");
    };

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <Header />
            <main className="flex-grow pt-40 pb-16">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        {/* Left Column: Impact & Information */}
                        <div className="space-y-8">
                            <RevealOnScroll>
                                <div className="inline-block px-3 py-1 bg-primary/10 text-primary font-bold rounded-full text-[10px] tracking-widest mb-4">
                                    SUPPORT OUR MISSION
                                </div>
                                <h1 className="font-display text-4xl md:text-6xl font-black text-text-light dark:text-text-dark leading-tight mb-6">
                                    Invest in <br />
                                    <span className="text-primary">Potential.</span>
                                </h1>
                                <p className="text-lg text-text-muted-light dark:text-text-muted-dark leading-relaxed">
                                    Your contribution directly funds the education and vocational training of underserved youth in India. We believe in complete transparency.
                                </p>
                            </RevealOnScroll>

                            <RevealOnScroll delay={200}>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    <div className="p-6 bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                                        <span className="material-icons text-primary text-3xl mb-3">school</span>
                                        <h3 className="font-bold text-lg mb-1">Educate</h3>
                                        <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Sponsor a child's yearly tuition and books.</p>
                                    </div>
                                    <div className="p-6 bg-surface-light dark:bg-surface-dark rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                                        <span className="material-icons text-accent-dark text-3xl mb-3">engineering</span>
                                        <h3 className="font-bold text-lg mb-1">Empower</h3>
                                        <p className="text-sm text-text-muted-light dark:text-text-muted-dark">Fund vocational training equipment.</p>
                                    </div>
                                </div>
                            </RevealOnScroll>

                            <RevealOnScroll delay={400}>
                                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
                                    <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                                        <span className="material-icons text-primary">verified</span>
                                        Tax Benefits
                                    </h3>
                                    <p className="text-sm text-text-muted-light dark:text-text-muted-dark mb-4">
                                        All donations to Heleenski Foundation are 50% tax exempt under Section 80G of the Income Tax Act. You will receive your tax exemption certificate instantly via email.
                                    </p>
                                    <div className="flex gap-4">
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" alt="Visa" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MasterCard_Logo.svg/2560px-MasterCard_Logo.svg.png" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" alt="Mastercard" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/1200px-American_Express_logo_%282018%29.svg.png" className="h-6 opacity-60 grayscale hover:grayscale-0 transition-all" alt="Amex" />
                                    </div>
                                </div>
                            </RevealOnScroll>
                        </div>

                        {/* Right Column: Donation Form */}
                        <div className="sticky top-24">
                            <RevealOnScroll direction="left" delay={200}>
                                <div className="bg-white dark:bg-surface-dark rounded-[2rem] shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                                    <div className="h-2 bg-gradient-to-r from-primary to-accent-light"></div>
                                    <div className="p-8 md:p-10">
                                        <h2 className="font-display text-2xl font-bold mb-6">Make a Donation</h2>

                                        <form className="space-y-5" onSubmit={handleSubmit}>
                                            {/* Amount Selection */}
                                            <div className="grid grid-cols-3 gap-3 mb-6">
                                                {['₹500', '₹1000', '₹5000'].map((amt) => (
                                                    <button type="button" key={amt} className="py-2 px-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-primary hover:bg-primary/5 font-bold text-sm transition-all focus:ring-2 focus:ring-primary focus:outline-none">
                                                        {amt}
                                                    </button>
                                                ))}
                                            </div>

                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-xs font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1.5" htmlFor="amount">Custom Amount (₹)</label>
                                                    <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3.5 focus:border-primary focus:ring-0 transition-colors font-medium" id="amount" type="number" placeholder="Enter amount" />
                                                </div>

                                                <div className="grid md:grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-xs font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1.5" htmlFor="firstName">First Name</label>
                                                        <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3.5 focus:border-primary focus:ring-0 transition-colors font-medium" id="firstName" type="text" placeholder="John" />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1.5" htmlFor="lastName">Last Name</label>
                                                        <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3.5 focus:border-primary focus:ring-0 transition-colors font-medium" id="lastName" type="text" placeholder="Doe" />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1.5" htmlFor="email">Email Address</label>
                                                    <input required className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3.5 focus:border-primary focus:ring-0 transition-colors font-medium" id="email" type="email" placeholder="john@example.com" />
                                                </div>

                                                <div>
                                                    <label className="block text-xs font-bold uppercase text-text-muted-light dark:text-text-muted-dark tracking-wider mb-1.5" htmlFor="pan">PAN Number (For Tax Exemption)</label>
                                                    <input className="w-full rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-transparent p-3.5 focus:border-primary focus:ring-0 transition-colors font-medium uppercase" id="pan" type="text" placeholder="ABCDE1234F" />
                                                </div>
                                            </div>

                                            <div className="pt-4">
                                                <SmartSubmitButton onClick={() => { }} className="w-full h-14 text-lg" />
                                            </div>

                                            <p className="text-[10px] text-center text-text-muted-light dark:text-text-muted-dark mt-4">
                                                By donating, you agree to our Terms of Service and Privacy Policy.
                                            </p>
                                        </form>
                                    </div>
                                </div>
                            </RevealOnScroll>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};
